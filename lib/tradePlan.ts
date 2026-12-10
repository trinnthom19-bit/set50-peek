export interface TradePlan {
  tp1Price: number;
  tp1Label: string;
  tp1Pct: number;
  tp2Price: number;
  tp2Label: string;
  tp2Pct: number;
  majorPrice: number;
  majorLabel: string;
  s1Price: number;
  s1Label: string;
  s1Pct: number;
  stopPrice: number;
  stopLabel: string;
  stopPct: number;
  rr1: number;
  rr2: number;
}

export function getSetTickSize(p: number): number {
  if (p < 2) return 0.01;
  if (p < 5) return 0.02;
  if (p < 10) return 0.05;
  if (p < 25) return 0.1;
  if (p < 100) return 0.25;
  if (p < 200) return 0.5;
  if (p < 400) return 1.0;
  return 2.0;
}

export function snapSetPrice(p: number, isIndex: boolean): number {
  if (!Number.isFinite(p) || p <= 0) return 0;
  if (isIndex) return Math.round(p * 100) / 100;
  const tick = getSetTickSize(p);
  const snapped = Math.round(p / tick) * tick;
  const dec = tick < 1 ? 2 : 0;
  return Number(snapped.toFixed(dec));
}

function round2(n: number): number {
  return Math.round(n * 100) / 100;
}

export function buildTradePlan(
  sym: string,
  price: number | null,
  atr: number | null,
  ema20: number | null,
  ema50: number | null,
  ema200: number | null,
  bbU: number | null,
  bbL: number | null,
  pS1: number | null,
  pR1: number | null,
  pR2: number | null,
  h1M: number | null,
  l1M: number | null,
  h3M: number | null,
  _l3M: number | null,
  h52: number | null,
  _l52: number | null
): TradePlan | null {
  if (price === null || price === undefined || price <= 0) return null;
  const p = Number(price);
  const isIdx = sym === "SET" || sym === "SET50";
  const a = atr && atr > 0 ? Number(atr) : p * 0.025;

  const resList: Array<{ price: number; label: string }> = [];
  const addRes = (val: number | null | undefined, label: string) => {
    if (val !== null && val !== undefined && Number(val) > p * 1.005) {
      const sp = snapSetPrice(Number(val), isIdx);
      if (sp > p) resList.push({ price: sp, label });
    }
  };
  addRes(bbU, "กรอบบน Bollinger");
  addRes(h1M, "High รอบ 1 เดือน");
  addRes(ema200, "เส้น EMA200");
  addRes(pR1, "แนวต้าน Pivot R1");
  addRes(h3M, "High รอบ 3 เดือน");
  addRes(pR2, "แนวต้าน Pivot R2");
  addRes(h52, "High 52 สัปดาห์");

  resList.sort((x, y) => x.price - y.price);
  let tp1 = resList.find((c) => c.price >= p * 1.012);
  if (!tp1) {
    tp1 = {
      price: snapSetPrice(p + Math.max(a * 1.5, p * 0.04), isIdx),
      label: "ส่วนขยายความผันผวน (1.5×ATR)",
    };
  }

  let tp2 = resList.find((c) => c.price >= tp1!.price * 1.025);
  if (!tp2) {
    tp2 = {
      price: snapSetPrice(Math.max(tp1.price * 1.05, p + a * 3.0), isIdx),
      label: "ส่วนขยายแนวโน้ม (3×ATR)",
    };
  }

  const lastRes = resList[resList.length - 1];
  const majorRes = lastRes && lastRes.price > tp2.price ? lastRes : tp2;

  const supList: Array<{ price: number; label: string }> = [];
  const addSup = (val: number | null | undefined, label: string) => {
    if (val !== null && val !== undefined && Number(val) > 0 && Number(val) < p * 0.995) {
      const sp = snapSetPrice(Number(val), isIdx);
      if (sp < p && sp > 0) supList.push({ price: sp, label });
    }
  };
  addSup(ema20, "เส้นค่าเฉลี่ย EMA20");
  addSup(ema50, "เส้นค่าเฉลี่ย EMA50");
  addSup(bbL, "กรอบล่าง Bollinger");
  addSup(l1M, "Low รอบ 1 เดือน");
  addSup(pS1, "แนวรับ Pivot S1");
  addSup(ema200, "แนวรับใหญ่ EMA200");

  supList.sort((x, y) => y.price - x.price);
  const s1Min = p - Math.max(a * 2.5, p * 0.08);
  const s1Max = p * 0.988;
  let s1 = supList.find((c) => c.price <= s1Max && c.price >= s1Min);
  if (!s1) {
    s1 = {
      price: snapSetPrice(Math.max(0.01, p - Math.max(a * 1.3, p * 0.03)), isIdx),
      label: "แนวรับระยะสั้น (1.3×ATR)",
    };
  }

  const stopMin = p * 0.85;
  const stopMax = s1.price * 0.98;
  let stopRef = supList.find((c) => c.price <= stopMax && c.price >= stopMin);
  if (!stopRef) {
    const stopVal = Math.max(p * 0.91, s1.price - Math.max(a * 1.2, p * 0.03));
    stopRef = {
      price: snapSetPrice(stopVal, isIdx),
      label: "จุดคุมความเสี่ยง (2.5×ATR)",
    };
  }

  const risk1 = Math.max(0.0001, p - s1.price);
  return {
    tp1Price: tp1.price,
    tp1Label: tp1.label,
    tp1Pct: round2(((tp1.price - p) / p) * 100),
    tp2Price: tp2.price,
    tp2Label: tp2.label,
    tp2Pct: round2(((tp2.price - p) / p) * 100),
    majorPrice: majorRes.price,
    majorLabel: majorRes.label,
    s1Price: s1.price,
    s1Label: s1.label,
    s1Pct: round2(((s1.price - p) / p) * 100),
    stopPrice: stopRef.price,
    stopLabel: stopRef.label,
    stopPct: round2(((stopRef.price - p) / p) * 100),
    rr1: round2((tp1.price - p) / risk1),
    rr2: round2((tp2.price - p) / risk1),
  };
}
