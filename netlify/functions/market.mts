import { SET50_META, getBangkokParts, getSetMarketStatus } from "../../lib/set50";
import { buildTradePlan } from "../../lib/tradePlan";
import { USER_AGENT } from "../../lib/news";

const COLUMNS = [
  "name", "description", "close", "change", "change_abs", "open", "high", "low",
  "volume", "Value.Traded", "Perf.W", "Perf.1M", "Perf.3M", "Perf.YTD",
  "RSI", "EMA20", "EMA50", "MACD.macd", "MACD.signal",
  "Recommend.All", "Recommend.MA", "Recommend.Other", "market_cap_basic", "sector",
  "EMA200", "ATR", "BB.upper", "BB.lower",
  "Pivot.M.Classic.S1", "Pivot.M.Classic.R1", "Pivot.M.Classic.R2",
  "High.1M", "Low.1M", "High.3M", "Low.3M",
  "price_52_week_high", "price_52_week_low", "price_earnings_ttm", "price_book_fq",
];

export default async (req: Request) => {
  try {
    const url = new URL(req.url);
    const extraRaw = url.searchParams.get("extra") || "";
    const extraSet = new Set<string>();
    for (const raw of extraRaw.split(",")) {
      const u = raw.replace(/[^A-Za-z0-9\-]/g, "").toUpperCase();
      if (u && !SET50_META[u] && u !== "SET" && u !== "SET50") {
        extraSet.add(u);
      }
      if (extraSet.size >= 20) break;
    }

    const tickers = [
      "SET:SET",
      "SET:SET50",
      ...Object.keys(SET50_META).map((s) => `SET:${s}`),
      ...Array.from(extraSet).map((s) => `SET:${s}`),
    ];

    const tvResp = await fetch("https://scanner.tradingview.com/thailand/scan", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "User-Agent": USER_AGENT,
      },
      body: JSON.stringify({
        symbols: { tickers },
        columns: COLUMNS,
      }),
    });

    if (!tvResp.ok) {
      throw new Error(`TradingView HTTP ${tvResp.status}`);
    }

    const tv = (await tvResp.json()) as { data?: Array<{ d: Array<number | string | null> }> };
    const indices: Record<string, unknown> = {};
    const stocks: Array<Record<string, unknown>> = [];

    for (const row of tv.data || []) {
      const d = row.d;
      const sym = String(d[0] || "");
      const meta = SET50_META[sym];
      const plan = buildTradePlan(
        sym,
        d[2] as number | null,
        d[25] as number | null,
        d[15] as number | null,
        d[16] as number | null,
        d[24] as number | null,
        d[26] as number | null,
        d[27] as number | null,
        d[28] as number | null,
        d[29] as number | null,
        d[30] as number | null,
        d[31] as number | null,
        d[32] as number | null,
        d[33] as number | null,
        d[34] as number | null,
        d[35] as number | null,
        d[36] as number | null
      );

      const item = {
        symbol: sym,
        nameEn: String(d[1] || ""),
        nameTh: meta ? meta.th : String(d[1] || ""),
        groupTh: meta ? meta.group : String(d[23] || ""),
        isSet50: Boolean(meta),
        price: d[2],
        changePct: d[3],
        changeAbs: d[4],
        open: d[5],
        high: d[6],
        low: d[7],
        volume: d[8],
        valueTraded: d[9],
        perfW: d[10],
        perf1M: d[11],
        perf3M: d[12],
        perfYTD: d[13],
        rsi: d[14],
        ema20: d[15],
        ema50: d[16],
        macd: d[17],
        macdSignal: d[18],
        recAll: d[19],
        recMA: d[20],
        recOther: d[21],
        marketCap: d[22],
        sector: String(d[23] || ""),
        ema200: d[24],
        atr: d[25],
        bbUpper: d[26],
        bbLower: d[27],
        pivotS1: d[28],
        pivotR1: d[29],
        pivotR2: d[30],
        high1M: d[31],
        low1M: d[32],
        high3M: d[33],
        low3M: d[34],
        high52W: d[35],
        low52W: d[36],
        pe: d[37],
        pbv: d[38],
        tradePlan: plan,
      };

      if (sym === "SET" || sym === "SET50") {
        indices[sym] = item;
      } else {
        stocks.push(item);
      }
    }

    return Response.json(
      {
        ok: true,
        fetchedAt: getBangkokParts().fullIso,
        marketStatus: getSetMarketStatus(),
        indices,
        stocks,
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
  path: "/api/market",
};
