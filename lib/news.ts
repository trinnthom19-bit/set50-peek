import { SET50_META, getBangkokParts } from "./set50";

export const USER_AGENT =
  "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36";

export interface NewsItem {
  title: string;
  link: string;
  source: string;
  pubTs: number;
  pubTime: string;
  sentiment: "positive" | "negative" | "neutral";
  sentimentLabel: string;
  tags: string[];
}

export interface NewsSummary {
  ok: boolean;
  symbol: string;
  posCount: number;
  negCount: number;
  topTags: string[];
  items: NewsItem[];
}

const POS_RE =
  /พุ่ง|บวก|นิวไฮ|ทะยาน|ดีด|รีบาวด์|ฟื้น|กำไรโต|กำไรพุ่ง|ปันผล|ซื้อสุทธิ|หนุน|อัพไซด์|เป้า|แกร่ง|เด่น|เร่ง|Uptick|Data Center|AI|เก็งกำไร|ขาขึ้น|แจ่ม|แรลลี่|All Time High/g;
const NEG_RE =
  /ร่วง|ลบ|ดิ่ง|เทขาย|กดดัน|ทรุด|ขาดทุน|ชะลอ|กังวล|ลดเป้า|หนี้เสีย|NPL|ถ่วง|รูด|ต่ำสุด|พักฐาน|อ่อนตัว|ขาลง|หดตัว|เสี่ยง/g;

function decodeXmlEntities(str: string): string {
  return str
    .replace(/^<!\[CDATA\[([\s\S]*?)\]\]>$/, "$1")
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#39;|&apos;/g, "'");
}

function extractTag(block: string, tag: string): string {
  const re = new RegExp(`<${tag}(?:\\s[^>]*)?>([\\s\\S]*?)<\\/${tag}>`, "i");
  const m = block.match(re);
  return m ? decodeXmlEntities(m[1].trim()) : "";
}

function analyzeHeadline(title: string) {
  const posHits = (title.match(POS_RE) || []).length;
  const negHits = (title.match(NEG_RE) || []).length;

  let sentiment: "positive" | "negative" | "neutral" = "neutral";
  let sentimentLabel = "ข่าวทั่วไป";
  if (posHits > negHits) {
    sentiment = "positive";
    sentimentLabel = "แรงหนุน / ปัจจัยบวก";
  } else if (negHits > posHits) {
    sentiment = "negative";
    sentimentLabel = "แรงกดดัน / ปัจจัยลบ";
  }

  const tags: string[] = [];
  if (/งบ|กำไร|รายได้|ไตรมาส|ผลประกอบการ|Q1|Q2|Q3|Q4/.test(title)) tags.push("ผลประกอบการ");
  if (/ปันผล|XD|Yield|ESG|กองทุน|ต่างชาติ|Fund Flow|ซื้อสุทธิ|Rebalance|SET50/.test(title)) tags.push("ฟันด์โฟลว์/ปันผล");
  if (/AI|Data Center|ชิป|อิเล็ก|ส่งออก|เทคโนโลยี/.test(title)) tags.push("AI/อิเล็กฯ");
  if (/น้ำมัน|ก๊าซ|โรงกลั่น|ไฟฟ้า|พลังงาน|ค่าการกลั่น/.test(title)) tags.push("พลังงาน/น้ำมัน");
  if (/ท่องเที่ยว|ผู้โดยสาร|การบิน|โรงแรม|High Season|นักท่องเที่ยว/.test(title)) tags.push("ท่องเที่ยว/การบิน");
  if (/แบงก์|ธนาคาร|ดอกเบี้ย|เฟด|Fed|กนง\.|สินเชื่อ|NPL/.test(title)) tags.push("ดอกเบี้ย/แบงก์");
  if (/Uptick|Short|Cover|เทคนิค|แนวต้าน|แนวรับ|วอลุ่ม/.test(title)) tags.push("เทคนิค/Short Cover");
  if (/ค้าปลีก|กำลังซื้อ|มาตรการ|กระตุ้น|บริโภค/.test(title)) tags.push("ค้าปลีก/บริโภค");
  if (/เป้า|โบรก|แนะนำ|วิเคราะห์|อัพไซด์/.test(title)) tags.push("มุมมองโบรกฯ");

  return { sentiment, sentimentLabel, tags };
}

function parseNewsXml(xmlRaw: string): NewsItem[] {
  const itemMatches = xmlRaw.match(/<item>([\s\S]*?)<\/item>/gi) || [];
  const parsed: NewsItem[] = [];

  for (const block of itemMatches) {
    let title = extractTag(block, "title").replace(/\s+/g, " ").trim();
    if (!title) continue;
    if (title.length > 180) title = title.slice(0, 177) + "...";

    const link = extractTag(block, "link");
    const pubRaw = extractTag(block, "pubDate");
    const source = extractTag(block, "source");

    const ms = Date.parse(pubRaw);
    const pubTs = Number.isFinite(ms) ? Math.floor(ms / 1000) : 0;
    const pubTime = Number.isFinite(ms)
      ? (() => {
          const p = getBangkokParts(new Date(ms));
          return `${p.dateDayMonth} ${p.hhmmStr}`;
        })()
      : pubRaw;

    const analysis = analyzeHeadline(title);
    parsed.push({
      title,
      link,
      source,
      pubTs,
      pubTime,
      sentiment: analysis.sentiment,
      sentimentLabel: analysis.sentimentLabel,
      tags: analysis.tags,
    });
  }

  parsed.sort((a, b) => b.pubTs - a.pubTs);

  const seen = new Set<string>();
  const out: NewsItem[] = [];
  for (const it of parsed) {
    const shortKey = it.title.replace(/\s+-\s+[^-]+$/, "").trim().slice(0, 45);
    if (seen.has(shortKey)) continue;
    seen.add(shortKey);
    out.push(it);
    if (out.length >= 10) break;
  }
  return out;
}

export async function fetchStockNews(symbolRaw: string): Promise<NewsSummary> {
  const symClean = (symbolRaw || "SET").replace(/[^A-Za-z0-9\-_]/g, "").toUpperCase() || "SET";

  let queryText: string;
  if (symClean === "SET" || symClean === "SET50" || symClean === "SET_MARKET") {
    queryText = "หุ้นไทย SET SET50 บวก OR ร่วง OR แนวโน้ม";
  } else if (SET50_META[symClean]) {
    queryText = `หุ้น ${symClean} OR "${SET50_META[symClean].th}" ราคา OR บวก OR กำไร OR แนวโน้ม`;
  } else {
    queryText = `หุ้น ${symClean} ราคา OR บวก OR กำไร OR ข่าว`;
  }

  const url = `https://news.google.com/rss/search?q=${encodeURIComponent(queryText)}&hl=th&gl=TH&ceid=TH:th`;
  const resp = await fetch(url, { headers: { "User-Agent": USER_AGENT } });
  if (!resp.ok) {
    throw new Error(`News HTTP ${resp.status}`);
  }
  const xml = await resp.text();
  const items = parseNewsXml(xml);

  const tagCounts: Record<string, number> = {};
  let posCount = 0;
  let negCount = 0;
  for (const it of items) {
    if (it.sentiment === "positive") posCount++;
    else if (it.sentiment === "negative") negCount++;
    for (const tg of it.tags) {
      tagCounts[tg] = (tagCounts[tg] || 0) + 1;
    }
  }
  const topTags = Object.entries(tagCounts)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 4)
    .map(([k]) => k);

  return {
    ok: true,
    symbol: symClean,
    posCount,
    negCount,
    topTags,
    items,
  };
}
