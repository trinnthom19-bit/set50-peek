export interface Set50Entry {
  th: string;
  group: string;
}

export const SET50_META: Record<string, Set50Entry> = {
  ADVANC: { th: "แอดวานซ์ อินโฟร์ เซอร์วิส", group: "สื่อสาร" },
  AOT: { th: "ท่าอากาศยานไทย", group: "ขนส่ง" },
  AWC: { th: "แอสเสท เวิรด์ คอร์ป", group: "อสังหาฯ" },
  BANPU: { th: "บ้านปู", group: "พลังงาน" },
  BBL: { th: "ธนาคารกรุงเทพ", group: "ธนาคาร" },
  BCP: { th: "บางจาก คอร์ปอเรชั่น", group: "พลังงาน" },
  BDMS: { th: "กรุงเทพดุสิตเวชการ", group: "การแพทย์" },
  BEM: { th: "ทางด่วนและรถไฟฟ้ากรุงเทพ", group: "ขนส่ง" },
  BGRIM: { th: "บี.กริม เพาเวอร์", group: "พลังงาน" },
  BH: { th: "โรงพยาบาลบำรุงราษฎร์", group: "การแพทย์" },
  BJC: { th: "เบอร์ลี่ ยุคเกอร์", group: "พาณิชย์" },
  CCET: { th: "แคล-คอมพ์ อีเล็คโทรนิคส์", group: "อิเล็กฯ" },
  COM7: { th: "คอมเซเว่น", group: "พาณิชย์" },
  CPALL: { th: "ซีพี ออลล์", group: "พาณิชย์" },
  CPF: { th: "เจริญโภคภัณฑ์อาหาร", group: "อาหาร" },
  CPN: { th: "เซ็นทรัลพัฒนา", group: "อสังหาฯ" },
  CRC: { th: "เซ็นทรัล รีเทล", group: "พาณิชย์" },
  DELTA: { th: "เดลต้า อีเลคโทรนิคส์", group: "อิเล็กฯ" },
  EGCO: { th: "ผลิตไฟฟ้า (EGCO)", group: "พลังงาน" },
  GPSC: { th: "โกลบอล เพาเวอร์ ซินเนอร์ยี่", group: "พลังงาน" },
  GULF: { th: "กัลฟ์ ดีเวลลอปเมนท์", group: "พลังงาน" },
  HMPRO: { th: "โฮม โปรดักส์ เซ็นเตอร์", group: "พาณิชย์" },
  IVL: { th: "อินโดรามา เวนเจอร์ส", group: "ปิโตรเคมี" },
  KBANK: { th: "ธนาคารกสิกรไทย", group: "ธนาคาร" },
  KKP: { th: "ธนาคารเกียรตินาคินภัทร", group: "ธนาคาร" },
  KTB: { th: "ธนาคารกรุงไทย", group: "ธนาคาร" },
  KTC: { th: "บัตรกรุงไทย", group: "ไฟแนนซ์" },
  LH: { th: "แลนด์ แอนด์ เฮ้าส์", group: "อสังหาฯ" },
  MRDIYT: { th: "มิสเตอร์. ดี.ไอ.วาย. โฮลดิ้ง", group: "พาณิชย์" },
  MTC: { th: "เมืองไทย แคปปิตอล", group: "ไฟแนนซ์" },
  OR: { th: "ปตท. น้ำมันและการค้าปลีก", group: "พลังงาน" },
  OSP: { th: "โอสถสภา", group: "อาหาร" },
  PTT: { th: "ปตท.", group: "พลังงาน" },
  PTTEP: { th: "ปตท. สำรวจและผลิตปิโตรเลียม", group: "พลังงาน" },
  PTTGC: { th: "พีทีที โกลบอล เคมิคอล", group: "ปิโตรเคมี" },
  RATCH: { th: "ราช กรุ๊ป", group: "พลังงาน" },
  SCB: { th: "เอสซีบี เอกซ์", group: "ธนาคาร" },
  SCC: { th: "ปูนซิเมนต์ไทย", group: "วัสดุก่อสร้าง" },
  SCGP: { th: "เอสซีจี แพ็คเกจจิ้ง", group: "บรรจุภัณฑ์" },
  TCAP: { th: "ทุนธนชาต", group: "ไฟแนนซ์" },
  TFG: { th: "ไทยฟู้ดส์ กรุ๊ป", group: "อาหาร" },
  THAI: { th: "การบินไทย", group: "ขนส่ง" },
  TIDLOR: { th: "เงินติดล้อ", group: "ไฟแนนซ์" },
  TISCO: { th: "ทิสโก้ไฟแนนเชียลกรุ๊ป", group: "ธนาคาร" },
  TLI: { th: "ไทยประกันชีวิต", group: "ประกัน" },
  TOP: { th: "ไทยออยล์", group: "พลังงาน" },
  TRUE: { th: "ทรู คอร์ปอเรชั่น", group: "สื่อสาร" },
  TTB: { th: "ธนาคารทหารไทยธนชาต", group: "ธนาคาร" },
  TU: { th: "ไทยยูเนี่ยน กรุ๊ป", group: "อาหาร" },
  WHA: { th: "ดับบลิวเอชเอ คอร์ปอเรชั่น", group: "อสังหาฯ" },
};

export const SET_HOLIDAYS: Record<string, string> = {
  "2026-01-01": "วันขึ้นปีใหม่",
  "2026-03-03": "วันมาฆบูชา",
  "2026-04-06": "วันจักรี",
  "2026-04-13": "วันสงกรานต์",
  "2026-04-14": "วันสงกรานต์",
  "2026-04-15": "วันสงกรานต์",
  "2026-05-01": "วันแรงงานแห่งชาติ",
  "2026-05-04": "วันฉัตรมงคล",
  "2026-06-01": "วันชดเชยวันวิสาขบูชา",
  "2026-06-03": "วันเฉลิมพระชนมพรรษาพระราชินี",
  "2026-07-28": "วันเฉลิมพระชนมพรรษา ร.10",
  "2026-07-29": "วันอาสาฬหบูชา",
  "2026-08-12": "วันแม่แห่งชาติ",
  "2026-10-13": "วันนวมินทรมหาราช",
  "2026-10-23": "วันปิยมหาราช",
  "2026-12-07": "วันชดเชยวันพ่อแห่งชาติ / วันชาติ",
  "2026-12-10": "วันรัฐธรรมนูญ",
  "2026-12-16": "วันหยุดทำการเพิ่มเติมเป็นกรณีพิเศษ",
  "2026-12-31": "วันสิ้นปี",
};

export function getBangkokParts(date: Date = new Date()) {
  const bkkMs = date.getTime() + 7 * 60 * 60 * 1000;
  const bkk = new Date(bkkMs);
  const yyyy = bkk.getUTCFullYear();
  const mm = String(bkk.getUTCMonth() + 1).padStart(2, "0");
  const dd = String(bkk.getUTCDate()).padStart(2, "0");
  const hh = String(bkk.getUTCHours()).padStart(2, "0");
  const min = String(bkk.getUTCMinutes()).padStart(2, "0");
  const ss = String(bkk.getUTCSeconds()).padStart(2, "0");
  return {
    dateIso: `${yyyy}-${mm}-${dd}`,
    dateSlash: `${dd}/${mm}/${yyyy}`,
    dateShort: `${dd}/${mm}/${String(yyyy).slice(-2)}`,
    dateDayMonth: `${dd}/${mm}`,
    timeStr: `${hh}:${min}:${ss}`,
    hhmmStr: `${hh}:${min}`,
    dow: bkk.getUTCDay(),
    hhmm: Number(hh) * 100 + Number(min),
    fullIso: `${yyyy}-${mm}-${dd} ${hh}:${min}:${ss}`,
    fullSlash: `${dd}/${mm}/${yyyy} ${hh}:${min}:${ss}`,
  };
}

export function getSetMarketStatus() {
  const now = getBangkokParts();
  if (SET_HOLIDAYS[now.dateIso]) {
    return {
      isOpen: false,
      state: "HOLIDAY",
      label: `ตลาดปิด (${SET_HOLIDAYS[now.dateIso]})`,
      detail: "แสดงราคาปิดและแนวโน้มล่าสุดจากวันทำการก่อนหน้า",
      thTime: now.fullSlash,
    };
  }
  if (now.dow === 0 || now.dow === 6) {
    return {
      isOpen: false,
      state: "WEEKEND",
      label: "ตลาดปิด (เสาร์-อาทิตย์)",
      detail: "แสดงราคาปิดล่าสุดและแนวโน้มวันศุกร์",
      thTime: now.fullSlash,
    };
  }
  if (now.hhmm >= 930 && now.hhmm < 1000) {
    return { isOpen: true, state: "PRE_OPEN_1", label: "Pre-Open เช้า (09:30-10:00)", detail: "ช่วงส่งคำสั่งก่อนเปิดตลาด", thTime: now.fullSlash };
  }
  if (now.hhmm >= 1000 && now.hhmm < 1230) {
    return { isOpen: true, state: "OPEN_1", label: "ตลาดเปิดทำการ รอบเช้า", detail: "อัปเดตเรียลไทม์ (10:00-12:30 น.)", thTime: now.fullSlash };
  }
  if (now.hhmm >= 1230 && now.hhmm < 1330) {
    return { isOpen: false, state: "LUNCH", label: "พักเที่ยง (12:30-14:00)", detail: "รอเปิดตลาดรอบบ่าย", thTime: now.fullSlash };
  }
  if (now.hhmm >= 1330 && now.hhmm < 1400) {
    return { isOpen: true, state: "PRE_OPEN_2", label: "Pre-Open บ่าย (13:30-14:00)", detail: "ช่วงส่งคำสั่งก่อนเปิดรอบบ่าย", thTime: now.fullSlash };
  }
  if (now.hhmm >= 1400 && now.hhmm < 1630) {
    return { isOpen: true, state: "OPEN_2", label: "ตลาดเปิดทำการ รอบบ่าย", detail: "อัปเดตเรียลไทม์ (14:00-16:30 น.)", thTime: now.fullSlash };
  }
  if (now.hhmm >= 1630 && now.hhmm < 1700) {
    return { isOpen: true, state: "PRE_CLOSE", label: "Pre-Close / Off-Hour", detail: "ช่วงคำนวณราคาปิดตลาด", thTime: now.fullSlash };
  }
  return {
    isOpen: false,
    state: "CLOSED",
    label: "ตลาดปิดทำการ",
    detail: "แสดงราคาปิดล่าสุด (เปิดทำการ จ-ศ 10:00-16:30 น.)",
    thTime: now.fullSlash,
  };
}
