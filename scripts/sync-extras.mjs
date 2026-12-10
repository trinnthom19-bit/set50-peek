import fs from "node:fs";
import path from "node:path";
import { SET50_META, getBangkokParts } from "../lib/set50.ts";
import { fetchStockNews } from "../lib/news.ts";

const USER_AGENT =
  "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36";

const RANGES = [
  ["1d", "5m"],
  ["5d", "15m"],
  ["1mo", "1h"],
  ["3mo", "1d"],
];

async function fetchChartCompact(sym, range, interval) {
  const yahooSym = sym === "SET" ? "%5ESET.BK" : sym === "SET50" ? "%5ESET50.BK" : `${sym}.BK`;
  const runFetch = async (itv) => {
    const url = `https://query2.finance.yahoo.com/v8/finance/chart/${yahooSym}?interval=${itv}&range=${range}`;
    const r = await fetch(url, { headers: { "User-Agent": USER_AGENT } });
    if (!r.ok) return null;
    const j = await r.json();
    const res = j.chart?.result?.[0];
    if (!res) return null;
    const ts = res.timestamp || [];
    const closes = res.indicators?.quote?.[0]?.close || [];
    const vols = res.indicators?.quote?.[0]?.volume || [];
    const pts = [];
    for (let i = 0; i < ts.length; i++) {
      const c = closes[i];
      if (c === null || c === undefined) continue;
      const p = getBangkokParts(new Date(ts[i] * 1000));
      const label = range === "1d" ? p.hhmmStr : range === "5d" ? `${p.dateDayMonth} ${p.hhmmStr}` : p.dateShort;
      pts.push([label, Math.round(c * 100) / 100, vols[i] || 0]);
    }
    return { prev: res.meta?.chartPreviousClose ?? null, pts };
  };

  let out = await runFetch(interval);
  if ((!out || out.pts.length < 2) && interval === "1d") {
    const fb = await runFetch("1h");
    if (fb && fb.pts.length >= 2) out = fb;
  }
  return out;
}

async function runPool(items, limit, worker) {
  let idx = 0;
  const runners = Array.from({ length: limit }, async () => {
    while (idx < items.length) {
      const cur = items[idx++];
      await worker(cur);
    }
  });
  await Promise.all(runners);
}

async function main() {
  const syms = ["SET", "SET50", ...Object.keys(SET50_META)];
  const charts = {};
  const news = {};

  await runPool(syms, 6, async (sym) => {
    charts[sym] = {};
    for (const [rng, itv] of RANGES) {
      try {
        const data = await fetchChartCompact(sym, rng, itv);
        if (data && data.pts.length >= 2) charts[sym][rng] = data;
      } catch {}
    }
    try {
      const n = await fetchStockNews(sym);
      n.items = n.items.slice(0, 5);
      news[sym] = n;
    } catch {}
  });

  const outDir = path.join(process.cwd(), "data");
  fs.mkdirSync(outDir, { recursive: true });
  const payload = {
    syncedAt: getBangkokParts().fullSlash,
    charts,
    news,
  };
  fs.writeFileSync(path.join(outDir, "extras.json"), JSON.stringify(payload), "utf8");
  console.log(`Synced ${syms.length} symbols at ${payload.syncedAt}`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
