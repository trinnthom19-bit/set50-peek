import { fetchStockNews } from "../../lib/news";

export default async (req: Request) => {
  try {
    const url = new URL(req.url);
    const symbol = url.searchParams.get("symbol") || "SET";
    const data = await fetchStockNews(symbol);
    return Response.json(data, { headers: { "cache-control": "no-store" } });
  } catch (err) {
    return Response.json(
      { ok: false, error: err instanceof Error ? err.message : String(err) },
      { status: 500, headers: { "cache-control": "no-store" } }
    );
  }
};

export const config = {
  path: "/api/news",
};
