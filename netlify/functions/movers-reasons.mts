import { fetchStockNews, type NewsSummary } from "../../lib/news";

export default async (req: Request) => {
  try {
    const url = new URL(req.url);
    const symsRaw = url.searchParams.get("symbols") || "";
    const unique: string[] = [];
    for (const raw of symsRaw.split(",")) {
      const u = raw.replace(/[^A-Za-z0-9\-]/g, "").toUpperCase();
      if (u && !unique.includes(u)) unique.push(u);
      if (unique.length >= 8) break;
    }

    const entries = await Promise.all(
      unique.map(async (sym): Promise<[string, NewsSummary | { ok: false; symbol: string; items: []; topTags: [] }]> => {
        try {
          const data = await fetchStockNews(sym);
          return [sym, data];
        } catch {
          return [sym, { ok: false, symbol: sym, items: [], topTags: [] }];
        }
      })
    );

    const reasons: Record<string, unknown> = {};
    for (const [sym, data] of entries) {
      reasons[sym] = data;
    }

    return Response.json({ ok: true, reasons }, { headers: { "cache-control": "no-store" } });
  } catch (err) {
    return Response.json(
      { ok: false, error: err instanceof Error ? err.message : String(err) },
      { status: 500, headers: { "cache-control": "no-store" } }
    );
  }
};

export const config = {
  path: "/api/movers-reasons",
};
