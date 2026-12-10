import { getBangkokParts } from "../../lib/set50";
import { USER_AGENT } from "../../lib/news";

const VALID_RANGES: Record<string, string> = {
  "1d": "5m",
  "5d": "15m",
  "1mo": "1h",
  "3mo": "1d",
  "6mo": "1d",
};

interface YahooChartResult {
  meta?: {
    regularMarketPrice?: number;
    chartPreviousClose?: number;
    regularMarketDayHigh?: number;
    regularMarketDayLow?: number;
    regularMarketTime?: number;
  };
  timestamp?: number[];
  indicators?: {
    quote?: Array<{
      open?: Array<number | null>;
      high?: Array<number | null>;
      low?: Array<number | null>;
      close?: Array<number | null>;
      volume?: Array<number | null>;
    }>;
  };
}

async function fetchYahooChart(yahooSym: string, range: string, interval: string) {
  const url = `https://query2.finance.yahoo.com/v8/finance/chart/${yahooSym}?interval=${encodeURIComponent(interval)}&range=${encodeURIComponent(range)}`;
  const resp = await fetch(url, { headers: { "User-Agent": USER_AGENT } });
  if (!resp.ok) {
    throw new Error(`Yahoo HTTP ${resp.status}`);
  }
  const json = (await resp.json()) as { chart?: { result?: YahooChartResult[] } };
  const res = json.chart?.result?.[0];
  if (!res) return null;

  const timestamps = res.timestamp || [];
  const quote = res.indicators?.quote?.[0] || {};
  const points: Array<Record<string, unknown>> = [];

  for (let i = 0; i < timestamps.length; i++) {
    const c = quote.close?.[i];
    if (c === null || c === undefined) continue;
    const ts = Number(timestamps[i]);
    const p = getBangkokParts(new Date(ts * 1000));
    const label = range === "1d" ? p.hhmmStr : range === "5d" ? `${p.dateDayMonth} ${p.hhmmStr}` : p.dateShort;
    points.push({
      t: ts,
      label,
      o: quote.open?.[i] ?? null,
      h: quote.high?.[i] ?? null,
      l: quote.low?.[i] ?? null,
      c,
      v: quote.volume?.[i] ?? null,
    });
  }

  return { meta: res.meta || {}, points, interval };
}

export default async (req: Request) => {
  try {
    const url = new URL(req.url);
    const symClean = (url.searchParams.get("symbol") || "").replace(/[^A-Za-z0-9\-\^]/g, "").toUpperCase();
    if (!symClean) {
      return Response.json({ ok: false, error: "Missing symbol" }, { status: 400 });
    }

    const reqRange = url.searchParams.get("range") || "1d";
    const range = VALID_RANGES[reqRange] ? reqRange : "1d";
    const interval = url.searchParams.get("interval") || VALID_RANGES[range];

    const yahooSym =
      symClean === "SET" ? "%5ESET.BK" : symClean === "SET50" ? "%5ESET50.BK" : `${symClean}.BK`;

    let fetched = await fetchYahooChart(yahooSym, range, interval);
    if ((!fetched || fetched.points.length < 2) && interval === "1d") {
      try {
        const fallback = await fetchYahooChart(yahooSym, range, "1h");
        if (fallback && fallback.points.length >= 2) {
          fetched = fallback;
        }
      } catch {
        // keep initial fetched result if fallback fails
      }
    }

    if (!fetched) {
      throw new Error(`No chart data for ${symClean}`);
    }

    const meta = fetched.meta;
    const lastTrade = meta.regularMarketTime
      ? (() => {
          const p = getBangkokParts(new Date(Number(meta.regularMarketTime) * 1000));
          return `${p.dateSlash} ${p.hhmmStr}`;
        })()
      : "";

    return Response.json(
      {
        ok: true,
        symbol: symClean,
        range,
        interval: fetched.interval,
        price: meta.regularMarketPrice ?? null,
        prevClose: meta.chartPreviousClose ?? null,
        dayHigh: meta.regularMarketDayHigh ?? null,
        dayLow: meta.regularMarketDayLow ?? null,
        lastTrade,
        points: fetched.points,
      },
      { headers: { "cache-control": "no-store" } }
    );
  } catch (err) {
    return Response.json(
      { ok: false, error: err instanceof Error ? err.message : String(err) },
      { status: 500, headers: { "cache-control": "no-store" } }
    );
  }
};

export const config = {
  path: "/api/chart",
};
