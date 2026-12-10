(() => {
  const SET50_META = {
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
    WHA: { th: "ดับบลิวเอชเอ คอร์ปอเรชั่น", group: "อสังหาฯ" }
  };

  const SET_HOLIDAYS = {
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
    "2026-12-31": "วันสิ้นปี"
  };

  const TV_COLUMNS = [
    "name", "description", "close", "change", "change_abs", "open", "high", "low",
    "volume", "Value.Traded", "Perf.W", "Perf.1M", "Perf.3M", "Perf.YTD",
    "RSI", "EMA20", "EMA50", "MACD.macd", "MACD.signal",
    "Recommend.All", "Recommend.MA", "Recommend.Other", "market_cap_basic", "sector",
    "EMA200", "ATR", "BB.upper", "BB.lower",
    "Pivot.M.Classic.S1", "Pivot.M.Classic.R1", "Pivot.M.Classic.R2",
    "High.1M", "Low.1M", "High.3M", "Low.3M",
    "price_52_week_high", "price_52_week_low", "price_earnings_ttm", "price_book_fq"
  ];

  const isLocalOrNetlify =
    location.hostname === "127.0.0.1" ||
    location.hostname === "localhost" ||
    location.hostname.endsWith(".netlify.app") ||
    location.hostname.endsWith(".netlify.live");

  const state = {
    useStaticMode: !isLocalOrNetlify,
    extrasCache: null,
    extrasPromise: null,
    stocks: [],
    indices: {},
    marketStatus: null,
    fetchedAt: "",
    filter: "gainers",
    sector: "ALL",
    search: "",
    sortKey: "changePct",
    sortDir: "desc",
    selectedSymbol: null,
    chartRange: "1d",
    chartInterval: "5m",
    chartData: null,
    newsCache: {},
    reasonsCache: {},
    watchlist: JSON.parse(localStorage.getItem("set50_watchlist") || '["DELTA","PTT","AOT","ADVANC","KBANK","GULF"]'),
    customSymbols: JSON.parse(localStorage.getItem("set50_custom") || "[]"),
    refreshSec: 15,
    countdown: 15,
    stealthTheme: localStorage.getItem("set50_stealth") === "1",
    decoyActive: false,
    showLevels: localStorage.getItem("set50_show_levels") !== "0",
    costBasisMap: JSON.parse(localStorage.getItem("set50_cost_basis") || "{}")
  };

  const els = {
    appShell: document.getElementById("appShell"),
    decoyScreen: document.getElementById("decoyScreen"),
    exitDecoyBtn: document.getElementById("exitDecoyBtn"),
    bossKeyBtn: document.getElementById("bossKeyBtn"),
    stealthThemeBtn: document.getElementById("stealthThemeBtn"),
    liveDot: document.getElementById("liveDot"),
    marketStatusText: document.getElementById("marketStatusText"),
    thaiClockText: document.getElementById("thaiClockText"),
    idxSetPrice: document.getElementById("idxSetPrice"),
    idxSetChg: document.getElementById("idxSetChg"),
    idxSet50Price: document.getElementById("idxSet50Price"),
    idxSet50Chg: document.getElementById("idxSet50Chg"),
    breadthUp: document.getElementById("breadthUp"),
    breadthFlat: document.getElementById("breadthFlat"),
    breadthDown: document.getElementById("breadthDown"),
    breadthBarUp: document.getElementById("breadthBarUp"),
    breadthBarFlat: document.getElementById("breadthBarFlat"),
    breadthBarDown: document.getElementById("breadthBarDown"),
    refreshInterval: document.getElementById("refreshInterval"),
    countdownText: document.getElementById("countdownText"),
    refreshNowBtn: document.getElementById("refreshNowBtn"),
    sectorFilter: document.getElementById("sectorFilter"),
    searchInput: document.getElementById("searchInput"),
    customTickerInput: document.getElementById("customTickerInput"),
    addTickerBtn: document.getElementById("addTickerBtn"),
    watchCount: document.getElementById("watchCount"),
    tableSummaryText: document.getElementById("tableSummaryText"),
    lastUpdatedText: document.getElementById("lastUpdatedText"),
    stockTbody: document.getElementById("stockTbody"),
    reasonsPanel: document.getElementById("reasonsPanel"),
    reasonsGrid: document.getElementById("reasonsGrid"),
    reloadReasonsBtn: document.getElementById("reloadReasonsBtn"),
    inspSymbol: document.getElementById("inspSymbol"),
    inspGroup: document.getElementById("inspGroup"),
    inspName: document.getElementById("inspName"),
    inspPrice: document.getElementById("inspPrice"),
    inspChg: document.getElementById("inspChg"),
    inspStarBtn: document.getElementById("inspStarBtn"),
    trendChart: document.getElementById("trendChart"),
    chartOverlayMsg: document.getElementById("chartOverlayMsg"),
    chartHoverInfo: document.getElementById("chartHoverInfo"),
    mOHL: document.getElementById("mOHL"),
    mSignal: document.getElementById("mSignal"),
    mEma: document.getElementById("mEma"),
    mRsiMacd: document.getElementById("mRsiMacd"),
    mPerfWM: document.getElementById("mPerfWM"),
    mYtdCap: document.getElementById("mYtdCap"),
    mRange52: document.getElementById("mRange52"),
    showLevelsChk: document.getElementById("showLevelsChk"),
    chartLevelPills: document.getElementById("chartLevelPills"),
    costBasisInput: document.getElementById("costBasisInput"),
    clearCostBtn: document.getElementById("clearCostBtn"),
    costPnlText: document.getElementById("costPnlText"),
    planRR: document.getElementById("planRR"),
    planTp1Price: document.getElementById("planTp1Price"),
    planTp1Sub: document.getElementById("planTp1Sub"),
    planTp2Price: document.getElementById("planTp2Price"),
    planTp2Sub: document.getElementById("planTp2Sub"),
    planS1Price: document.getElementById("planS1Price"),
    planS1Sub: document.getElementById("planS1Sub"),
    planStopPrice: document.getElementById("planStopPrice"),
    planStopSub: document.getElementById("planStopSub"),
    planDetailText: document.getElementById("planDetailText"),
    driverTags: document.getElementById("driverTags"),
    driverSummary: document.getElementById("driverSummary"),
    newsCountLabel: document.getElementById("newsCountLabel"),
    newsList: document.getElementById("newsList")
  };

  function escHtml(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function fmtNum(v, dec = 2) {
    if (v === null || v === undefined || Number.isNaN(Number(v))) return "--";
    return Number(v).toLocaleString("en-US", { minimumFractionDigits: dec, maximumFractionDigits: dec });
  }

  function fmtPct(v) {
    if (v === null || v === undefined || Number.isNaN(Number(v))) return "--";
    const n = Number(v);
    return (n > 0 ? "+" : "") + n.toFixed(2) + "%";
  }

  function fmtCapMB(v) {
    if (!v) return "--";
    return Math.round(Number(v) / 1e6).toLocaleString("en-US");
  }

  function clsOf(v) {
    if (v > 0.0001) return "up";
    if (v < -0.0001) return "down";
    return "flat";
  }

  function signalLabel(rec) {
    if (rec === null || rec === undefined) return { text: "กลาง", cls: "neu" };
    const r = Number(rec);
    if (r >= 0.5) return { text: "ซื้อแรง", cls: "buy" };
    if (r >= 0.1) return { text: "โน้มซื้อ", cls: "buy" };
    if (r <= -0.5) return { text: "ขายแรง", cls: "sell" };
    if (r <= -0.1) return { text: "โน้มขาย", cls: "sell" };
    return { text: "ไซด์เวย์", cls: "neu" };
  }

  function normalizeTags(tags) {
    if (Array.isArray(tags)) return tags.filter(Boolean);
    if (typeof tags === "string" && tags.trim()) return [tags.trim()];
    return [];
  }

  function applyTheme() {
    document.documentElement.setAttribute("data-theme", state.stealthTheme ? "stealth" : "dark");
    els.stealthThemeBtn.textContent = state.stealthTheme ? "🌙 โหมดปกติ" : "👁️ โหมดพรางตา";
    localStorage.setItem("set50_stealth", state.stealthTheme ? "1" : "0");
    void document.documentElement.offsetHeight;
    if (state.chartData) drawChart(state.chartData);
  }

  function toggleDecoy(force) {
    state.decoyActive = typeof force === "boolean" ? force : !state.decoyActive;
    els.decoyScreen.classList.toggle("hidden", !state.decoyActive);
    els.appShell.classList.toggle("hidden", state.decoyActive);
    els.decoyScreen.setAttribute("aria-hidden", String(!state.decoyActive));
    els.appShell.setAttribute("aria-hidden", String(state.decoyActive));
    document.title = state.decoyActive
      ? "Project_Sync_Q4_Notes.md — Internal Workspace"
      : "SET50 Peek — แอบดูราคาหุ้นไทยเรียลไทม์";
    if (state.decoyActive && els.exitDecoyBtn) {
      els.exitDecoyBtn.focus();
    }
  }

  function saveWatchlist() {
    localStorage.setItem("set50_watchlist", JSON.stringify(state.watchlist));
    els.watchCount.textContent = state.watchlist.length;
  }

  function toggleWatch(sym) {
    const idx = state.watchlist.indexOf(sym);
    if (idx >= 0) state.watchlist.splice(idx, 1);
    else state.watchlist.push(sym);
    saveWatchlist();
    renderTable();
    updateInspectorHeader();
  }

  function updateClock() {
    const now = new Date();
    const th = now.toLocaleTimeString("th-TH", { timeZone: "Asia/Bangkok", hour12: false });
    els.thaiClockText.textContent = th + " น.";
  }

  function getBangkokParts(date = new Date()) {
    const bkk = new Date(date.getTime() + 7 * 60 * 60 * 1000);
    const yyyy = bkk.getUTCFullYear();
    const mm = String(bkk.getUTCMonth() + 1).padStart(2, "0");
    const dd = String(bkk.getUTCDate()).padStart(2, "0");
    const hh = String(bkk.getUTCHours()).padStart(2, "0");
    const min = String(bkk.getUTCMinutes()).padStart(2, "0");
    const ss = String(bkk.getUTCSeconds()).padStart(2, "0");
    return {
      dateIso: `${yyyy}-${mm}-${dd}`,
      fullIso: `${yyyy}-${mm}-${dd} ${hh}:${min}:${ss}`,
      fullSlash: `${dd}/${mm}/${yyyy} ${hh}:${min}:${ss}`,
      dow: bkk.getUTCDay(),
      hhmm: Number(hh) * 100 + Number(min)
    };
  }

  function getSetMarketStatusClient() {
    const now = getBangkokParts();
    if (SET_HOLIDAYS[now.dateIso]) {
      return { isOpen: false, state: "HOLIDAY", label: `ตลาดปิด (${SET_HOLIDAYS[now.dateIso]})`, thTime: now.fullSlash };
    }
    if (now.dow === 0 || now.dow === 6) {
      return { isOpen: false, state: "WEEKEND", label: "ตลาดปิด (เสาร์-อาทิตย์)", thTime: now.fullSlash };
    }
    if (now.hhmm >= 930 && now.hhmm < 1000) return { isOpen: true, state: "PRE_OPEN_1", label: "Pre-Open เช้า (09:30-10:00)", thTime: now.fullSlash };
    if (now.hhmm >= 1000 && now.hhmm < 1230) return { isOpen: true, state: "OPEN_1", label: "ตลาดเปิดทำการ รอบเช้า", thTime: now.fullSlash };
    if (now.hhmm >= 1230 && now.hhmm < 1330) return { isOpen: false, state: "LUNCH", label: "พักเที่ยง (12:30-14:00)", thTime: now.fullSlash };
    if (now.hhmm >= 1330 && now.hhmm < 1400) return { isOpen: true, state: "PRE_OPEN_2", label: "Pre-Open บ่าย (13:30-14:00)", thTime: now.fullSlash };
    if (now.hhmm >= 1400 && now.hhmm < 1630) return { isOpen: true, state: "OPEN_2", label: "ตลาดเปิดทำการ รอบบ่าย", thTime: now.fullSlash };
    if (now.hhmm >= 1630 && now.hhmm < 1700) return { isOpen: true, state: "PRE_CLOSE", label: "Pre-Close / Off-Hour", thTime: now.fullSlash };
    return { isOpen: false, state: "CLOSED", label: "ตลาดปิดทำการ", thTime: now.fullSlash };
  }

  function getSetTickSize(p) {
    if (p < 2) return 0.01;
    if (p < 5) return 0.02;
    if (p < 10) return 0.05;
    if (p < 25) return 0.1;
    if (p < 100) return 0.25;
    if (p < 200) return 0.5;
    if (p < 400) return 1.0;
    return 2.0;
  }

  function snapSetPrice(p, isIdx) {
    if (!Number.isFinite(p) || p <= 0) return 0;
    if (isIdx) return Math.round(p * 100) / 100;
    const tick = getSetTickSize(p);
    return Number((Math.round(p / tick) * tick).toFixed(tick < 1 ? 2 : 0));
  }

  function buildTradePlanClient(sym, price, atr, ema20, ema50, ema200, bbU, bbL, pS1, pR1, pR2, h1M, l1M, h3M, _l3M, h52) {
    if (price === null || price === undefined || price <= 0) return null;
    const p = Number(price);
    const isIdx = sym === "SET" || sym === "SET50";
    const a = atr && atr > 0 ? Number(atr) : p * 0.025;
    const r2 = n => Math.round(n * 100) / 100;

    const resList = [];
    const addRes = (val, label) => {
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

    let tp1 = resList.find(c => c.price >= p * 1.012);
    if (!tp1) tp1 = { price: snapSetPrice(p + Math.max(a * 1.5, p * 0.04), isIdx), label: "ส่วนขยายความผันผวน (1.5×ATR)" };

    let tp2 = resList.find(c => c.price >= tp1.price * 1.025);
    if (!tp2) tp2 = { price: snapSetPrice(Math.max(tp1.price * 1.05, p + a * 3.0), isIdx), label: "ส่วนขยายแนวโน้ม (3×ATR)" };

    const lastRes = resList[resList.length - 1];
    const majorRes = lastRes && lastRes.price > tp2.price ? lastRes : tp2;

    const supList = [];
    const addSup = (val, label) => {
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
    let s1 = supList.find(c => c.price <= s1Max && c.price >= s1Min);
    if (!s1) s1 = { price: snapSetPrice(Math.max(0.01, p - Math.max(a * 1.3, p * 0.03)), isIdx), label: "แนวรับระยะสั้น (1.3×ATR)" };

    const stopMin = p * 0.85;
    const stopMax = s1.price * 0.98;
    let stopRef = supList.find(c => c.price <= stopMax && c.price >= stopMin);
    if (!stopRef) stopRef = { price: snapSetPrice(Math.max(p * 0.91, s1.price - Math.max(a * 1.2, p * 0.03)), isIdx), label: "จุดคุมความเสี่ยง (2.5×ATR)" };

    const risk1 = Math.max(0.0001, p - s1.price);
    return {
      tp1Price: tp1.price, tp1Label: tp1.label, tp1Pct: r2(((tp1.price - p) / p) * 100),
      tp2Price: tp2.price, tp2Label: tp2.label, tp2Pct: r2(((tp2.price - p) / p) * 100),
      majorPrice: majorRes.price, majorLabel: majorRes.label,
      s1Price: s1.price, s1Label: s1.label, s1Pct: r2(((s1.price - p) / p) * 100),
      stopPrice: stopRef.price, stopLabel: stopRef.label, stopPct: r2(((stopRef.price - p) / p) * 100),
      rr1: r2((tp1.price - p) / risk1), rr2: r2((tp2.price - p) / risk1)
    };
  }

  async function loadStaticExtras() {
    if (state.extrasCache) return state.extrasCache;
    if (!state.extrasPromise) {
      state.extrasPromise = fetch("./data/extras.json")
        .then(r => (r.ok ? r.json() : null))
        .then(d => {
          state.extrasCache = d;
          return d;
        })
        .catch(() => null);
    }
    return state.extrasPromise;
  }

  async function fetchMarketClientSide() {
    const extraSet = new Set();
    for (const raw of state.customSymbols) {
      const u = String(raw || "").replace(/[^A-Za-z0-9\-]/g, "").toUpperCase();
      if (u && !SET50_META[u] && u !== "SET" && u !== "SET50") extraSet.add(u);
    }
    const tickers = [
      "SET:SET", "SET:SET50",
      ...Object.keys(SET50_META).map(s => `SET:${s}`),
      ...Array.from(extraSet).map(s => `SET:${s}`)
    ];
    const resp = await fetch("https://scanner.tradingview.com/thailand/scan", {
      method: "POST",
      headers: { "Content-Type": "text/plain" },
      body: JSON.stringify({ symbols: { tickers }, columns: TV_COLUMNS })
    });
    if (!resp.ok) throw new Error(`TradingView HTTP ${resp.status}`);
    const tv = await resp.json();
    const indices = {};
    const stocks = [];

    for (const row of tv.data || []) {
      const d = row.d;
      const sym = String(d[0] || "");
      const meta = SET50_META[sym];
      const item = {
        symbol: sym,
        nameEn: String(d[1] || ""),
        nameTh: meta ? meta.th : String(d[1] || ""),
        groupTh: meta ? meta.group : String(d[23] || ""),
        isSet50: Boolean(meta),
        price: d[2], changePct: d[3], changeAbs: d[4], open: d[5], high: d[6], low: d[7],
        volume: d[8], valueTraded: d[9], perfW: d[10], perf1M: d[11], perf3M: d[12], perfYTD: d[13],
        rsi: d[14], ema20: d[15], ema50: d[16], macd: d[17], macdSignal: d[18],
        recAll: d[19], recMA: d[20], recOther: d[21], marketCap: d[22], sector: String(d[23] || ""),
        ema200: d[24], atr: d[25], bbUpper: d[26], bbLower: d[27],
        pivotS1: d[28], pivotR1: d[29], pivotR2: d[30],
        high1M: d[31], low1M: d[32], high3M: d[33], low3M: d[34],
        high52W: d[35], low52W: d[36], pe: d[37], pbv: d[38],
        tradePlan: buildTradePlanClient(sym, d[2], d[25], d[15], d[16], d[24], d[26], d[27], d[28], d[29], d[30], d[31], d[32], d[33], d[34], d[35])
      };
      if (sym === "SET" || sym === "SET50") indices[sym] = item;
      else stocks.push(item);
    }

    return {
      ok: true,
      fetchedAt: getBangkokParts().fullIso + " (Live)",
      marketStatus: getSetMarketStatusClient(),
      indices,
      stocks
    };
  }

  async function fetchMarket() {
    try {
      let data;
      if (!state.useStaticMode) {
        const extra = state.customSymbols.join(",");
        const res = await fetch(`./api/market?extra=${encodeURIComponent(extra)}`);
        if (!res.ok && res.status === 404) {
          state.useStaticMode = true;
          data = await fetchMarketClientSide();
        } else {
          data = await res.json();
        }
      } else {
        data = await fetchMarketClientSide();
      }
      if (!data.ok) throw new Error(data.error || "API error");

      state.stocks = data.stocks || [];
      state.indices = data.indices || {};
      state.marketStatus = data.marketStatus;
      state.fetchedAt = data.fetchedAt;

      populateSectors();
      renderHeader();
      renderTable();

      if (!state.selectedSymbol && state.stocks.length > 0) {
        const firstGainer = [...state.stocks].sort((a, b) => (b.changePct || 0) - (a.changePct || 0))[0];
        selectStock(firstGainer.symbol);
      } else if (state.selectedSymbol) {
        updateInspectorHeader();
        updateInspectorMetrics();
        updateTradePlan();
      }

      if (state.filter === "reasons") {
        loadTopGainersReasons();
      }
    } catch (err) {
      els.tableSummaryText.textContent = "ไม่สามารถดึงข้อมูลตลาดได้: " + err.message;
    }
  }

  function populateSectors() {
    const existing = els.sectorFilter.value;
    const groups = [...new Set(state.stocks.map(s => s.groupTh).filter(Boolean))].sort();
    els.sectorFilter.innerHTML = '<option value="ALL">ทุกกลุ่มอุตสาหกรรม</option>' +
      groups.map(g => `<option value="${g}">${g}</option>`).join("");
    if (groups.includes(existing)) els.sectorFilter.value = existing;
  }

  function renderHeader() {
    const ms = state.marketStatus;
    if (ms) {
      els.marketStatusText.textContent = ms.label;
      els.liveDot.classList.toggle("open", Boolean(ms.isOpen));
    }

    const setIdx = state.indices.SET;
    if (setIdx) {
      els.idxSetPrice.textContent = fmtNum(setIdx.price);
      els.idxSetChg.className = "idx-chg " + clsOf(setIdx.changePct);
      els.idxSetChg.textContent = `${setIdx.changeAbs > 0 ? "+" : ""}${fmtNum(setIdx.changeAbs)} (${fmtPct(setIdx.changePct)})`;
    }

    const set50Idx = state.indices.SET50;
    if (set50Idx) {
      els.idxSet50Price.textContent = fmtNum(set50Idx.price);
      els.idxSet50Chg.className = "idx-chg " + clsOf(set50Idx.changePct);
      els.idxSet50Chg.textContent = `${set50Idx.changeAbs > 0 ? "+" : ""}${fmtNum(set50Idx.changeAbs)} (${fmtPct(set50Idx.changePct)})`;
    }

    const set50Only = state.stocks.filter(s => s.isSet50);
    const up = set50Only.filter(s => (s.changePct || 0) > 0.001).length;
    const down = set50Only.filter(s => (s.changePct || 0) < -0.001).length;
    const flat = set50Only.length - up - down;
    const tot = Math.max(1, set50Only.length);

    els.breadthUp.textContent = `▲ ${up}`;
    els.breadthFlat.textContent = `• ${flat}`;
    els.breadthDown.textContent = `▼ ${down}`;
    els.breadthBarUp.style.width = `${(up / tot) * 100}%`;
    els.breadthBarFlat.style.width = `${(flat / tot) * 100}%`;
    els.breadthBarDown.style.width = `${(down / tot) * 100}%`;

    els.watchCount.textContent = state.watchlist.length;
    els.lastUpdatedText.textContent = `อัปเดต: ${state.fetchedAt || "--"}`;
  }

  function getFilteredStocks() {
    let list = [...state.stocks];
    if (state.filter === "gainers" || state.filter === "reasons") {
      list = list.filter(s => (s.changePct || 0) > 0);
    } else if (state.filter === "losers") {
      list = list.filter(s => (s.changePct || 0) < 0);
    } else if (state.filter === "watchlist") {
      list = list.filter(s => state.watchlist.includes(s.symbol));
    }

    if (state.sector !== "ALL") {
      list = list.filter(s => s.groupTh === state.sector);
    }

    const q = state.search.trim().toLowerCase();
    if (q) {
      list = list.filter(s =>
        s.symbol.toLowerCase().includes(q) ||
        (s.nameTh || "").toLowerCase().includes(q) ||
        (s.nameEn || "").toLowerCase().includes(q) ||
        (s.groupTh || "").toLowerCase().includes(q)
      );
    }

    const dir = state.sortDir === "asc" ? 1 : -1;
    list.sort((a, b) => {
      const av = a[state.sortKey];
      const bv = b[state.sortKey];
      if (typeof av === "string" || typeof bv === "string") {
        return String(av || "").localeCompare(String(bv || "")) * dir;
      }
      return ((Number(av) || -999999) - (Number(bv) || -999999)) * dir;
    });

    return list;
  }

  function renderTable() {
    const rows = getFilteredStocks();
    els.tableSummaryText.textContent = `แสดง ${rows.length} หลักทรัพย์ (จากทั้งหมด ${state.stocks.length} ตัว)`;

    if (rows.length === 0) {
      els.stockTbody.innerHTML = '<tr><td colspan="9" class="loading-cell">ไม่พบหุ้นที่ตรงกับเงื่อนไข</td></tr>';
      return;
    }

    els.stockTbody.innerHTML = rows.map(s => {
      const c = clsOf(s.changePct || 0);
      const sig = signalLabel(s.recAll);
      const starred = state.watchlist.includes(s.symbol);
      const sel = state.selectedSymbol === s.symbol ? "selected" : "";
      const lo = Number(s.low || s.price || 0);
      const hi = Number(s.high || s.price || 0);
      const p = Number(s.price || 0);
      const posPct = hi > lo ? Math.min(100, Math.max(0, ((p - lo) / (hi - lo)) * 100)) : 50;

      const tp1 = s.tradePlan && s.tradePlan.tp1Price ? `<span class="up" title="${escHtml(s.tradePlan.tp1Label || "")}">${fmtNum(s.tradePlan.tp1Price)}</span> <span class="muted">(${fmtPct(s.tradePlan.tp1Pct)})</span>` : "--";

      return `
        <tr data-sym="${s.symbol}" class="${sel}">
          <td class="col-star"><button class="star-btn ${starred ? "starred" : ""}" data-star="${s.symbol}">${starred ? "★" : "☆"}</button></td>
          <td>
            <div class="sym-cell">
              <div class="sym-top">
                <span class="sym-code">${s.symbol}</span>
                <span class="sym-tag">${s.groupTh || "-"}</span>
                ${!s.isSet50 ? '<span class="sym-tag">นอก SET50</span>' : ''}
              </div>
              <div class="sym-sub">${s.nameTh || s.nameEn || ""}</div>
            </div>
          </td>
          <td class="num"><strong>${fmtNum(s.price)}</strong></td>
          <td class="num"><span class="chg-pill ${c}">${fmtPct(s.changePct)}</span></td>
          <td class="num">${tp1}</td>
          <td>
            <div class="range-bar-wrap" title="Low ${fmtNum(lo)} - High ${fmtNum(hi)}">
              <div class="range-track"><div class="range-dot" style="left:${posPct.toFixed(1)}%"></div></div>
              <div class="range-labels"><span>${fmtNum(lo)}</span><span>${fmtNum(hi)}</span></div>
            </div>
          </td>
          <td class="num">${fmtCapMB(s.valueTraded)}</td>
          <td class="num ${s.rsi >= 70 ? "down" : s.rsi <= 30 ? "up" : ""}">${s.rsi ? Number(s.rsi).toFixed(1) : "--"}</td>
          <td><span class="trend-chip ${sig.cls}">${sig.text}</span></td>
        </tr>
      `;
    }).join("");
  }

  function findSymbolObj(sym) {
    if (sym === "SET" && state.indices.SET) return state.indices.SET;
    if (sym === "SET50" && state.indices.SET50) return state.indices.SET50;
    return state.stocks.find(s => s.symbol === sym) || null;
  }

  function selectStock(sym) {
    state.selectedSymbol = sym;
    const savedCost = state.costBasisMap[sym];
    els.costBasisInput.value = savedCost ? String(savedCost) : "";
    renderTable();
    updateInspectorHeader();
    updateInspectorMetrics();
    updateTradePlan();
    loadChart(sym);
    loadNews(sym);
  }

  function updateInspectorHeader() {
    const s = findSymbolObj(state.selectedSymbol);
    if (!s) return;
    els.inspSymbol.textContent = s.symbol;
    els.inspGroup.textContent = s.groupTh || (s.symbol.startsWith("SET") ? "ดัชนีตลาด" : "หุ้นไทย");
    els.inspName.textContent = s.nameTh || s.nameEn || s.symbol;
    els.inspPrice.textContent = fmtNum(s.price);
    const c = clsOf(s.changePct || 0);
    els.inspChg.className = "insp-chg " + c;
    els.inspChg.textContent = `${s.changeAbs > 0 ? "+" : ""}${fmtNum(s.changeAbs)} (${fmtPct(s.changePct)})`;

    const starred = state.watchlist.includes(s.symbol);
    els.inspStarBtn.textContent = starred ? "★" : "☆";
    els.inspStarBtn.classList.toggle("starred", starred);
    els.inspStarBtn.classList.toggle("hidden", s.symbol === "SET" || s.symbol === "SET50");
  }

  function updateInspectorMetrics() {
    const s = findSymbolObj(state.selectedSymbol);
    if (!s) return;
    els.mOHL.textContent = `${fmtNum(s.open)} / ${fmtNum(s.high)} / ${fmtNum(s.low)}`;
    const sig = signalLabel(s.recAll);
    const atrTxt = s.atr ? ` • ±${fmtNum(s.atr)} บ./วัน` : "";
    els.mSignal.innerHTML = `<span class="${sig.cls === "buy" ? "up" : sig.cls === "sell" ? "down" : "flat"}">${sig.text}</span>${atrTxt}`;

    let emaTxt = "--";
    if (s.price && s.ema20 && s.ema50) {
      const e200 = s.ema200 ? ` / 200:${fmtNum(s.ema200)}` : "";
      if (s.price > s.ema20 && s.ema20 > s.ema50 && (!s.ema200 || s.price > s.ema200)) {
        emaTxt = `<span class="up">ขาขึ้นครบ 20/50/200</span>`;
      } else if (s.price > s.ema20 && s.ema20 > s.ema50) {
        emaTxt = `<span class="up">เหนือ 20/50</span>${s.ema200 && s.price < s.ema200 ? ' <span class="muted">(ใต้ 200)</span>' : ""}`;
      } else if (s.price < s.ema20 && s.ema20 < s.ema50) {
        emaTxt = `<span class="down">ต่ำกว่า 20/50</span>`;
      } else if (s.price >= s.ema20) {
        emaTxt = `<span class="up">ฟื้นเหนือ EMA20</span>${e200}`;
      } else {
        emaTxt = `<span class="down">ใต้ EMA20</span>`;
      }
    }
    els.mEma.innerHTML = emaTxt;

    const rsiStr = s.rsi ? Number(s.rsi).toFixed(1) : "--";
    const macdBias = s.macd !== null && s.macdSignal !== null ? (s.macd >= s.macdSignal ? '<span class="up">MACD+</span>' : '<span class="down">MACD-</span>') : "--";
    els.mRsiMacd.innerHTML = `RSI ${rsiStr} • ${macdBias}`;
    els.mPerfWM.innerHTML = `<span class="${clsOf(s.perfW)}">${fmtPct(s.perfW)}</span> / <span class="${clsOf(s.perf1M)}">${fmtPct(s.perf1M)}</span> / <span class="${clsOf(s.perfYTD)}">${fmtPct(s.perfYTD)}</span>`;

    const peStr = s.pe ? `P/E ${Number(s.pe).toFixed(1)}` : "P/E --";
    const pbvStr = s.pbv ? `P/BV ${Number(s.pbv).toFixed(2)}` : "P/BV --";
    const mcapB = s.marketCap ? (Number(s.marketCap) / 1e9).toFixed(1) + "B" : "--";
    els.mYtdCap.textContent = `${peStr} • ${pbvStr} • ${mcapB}`;

    if (s.low52W && s.high52W && s.price) {
      const pos52 = s.high52W > s.low52W ? Math.round(((s.price - s.low52W) / (s.high52W - s.low52W)) * 100) : 50;
      const fromHi = ((s.price - s.high52W) / s.high52W) * 100;
      els.mRange52.textContent = `${fmtNum(s.low52W)} – ${fmtNum(s.high52W)} บ. (ตำแหน่ง ${pos52}% ของกรอบปี • ห่าง High ${fmtPct(fromHi)})`;
    } else {
      els.mRange52.textContent = "--";
    }
  }

  function updateTradePlan() {
    const s = findSymbolObj(state.selectedSymbol);
    if (!s || !s.tradePlan || !s.price) {
      els.chartLevelPills.innerHTML = "";
      els.planRR.textContent = "R:R --";
      els.planDetailText.textContent = "ไม่มีข้อมูลระดับราคาเพียงพอสำหรับสัญลักษณ์นี้";
      return;
    }
    const p = Number(s.price);
    const tp = s.tradePlan;
    const savedCost = Number(state.costBasisMap[s.symbol] || 0);
    const basePrice = savedCost > 0 ? savedCost : p;

    if (savedCost > 0) {
      const diffB = p - savedCost;
      const diffP = (diffB / savedCost) * 100;
      els.costPnlText.className = "cost-pnl " + clsOf(diffB);
      els.costPnlText.textContent = `เทียบทุน: ${diffB > 0 ? "+" : ""}${fmtNum(diffB)} บ. (${fmtPct(diffP)})`;
    } else {
      els.costPnlText.className = "cost-pnl muted";
      els.costPnlText.textContent = "คำนวณจากราคาปัจจุบัน";
    }

    const pctVs = target => {
      const mktPct = ((target - p) / p) * 100;
      if (savedCost > 0) {
        const costPct = ((target - savedCost) / savedCost) * 100;
        return `${fmtPct(mktPct)} จากตลาด • ${fmtPct(costPct)} จากทุน`;
      }
      return `${fmtPct(mktPct)} จากราคาปัจจุบัน`;
    };

    els.planTp1Price.textContent = `${fmtNum(tp.tp1Price)} บาท`;
    els.planTp1Sub.textContent = `${pctVs(tp.tp1Price)} (${tp.tp1Label})`;

    els.planTp2Price.textContent = `${fmtNum(tp.tp2Price)} บาท`;
    els.planTp2Sub.textContent = `${pctVs(tp.tp2Price)} (${tp.tp2Label})`;

    els.planS1Price.textContent = `${fmtNum(tp.s1Price)} บาท`;
    els.planS1Sub.textContent = `${pctVs(tp.s1Price)} (${tp.s1Label})`;

    els.planStopPrice.textContent = `${fmtNum(tp.stopPrice)} บาท`;
    els.planStopSub.textContent = `${pctVs(tp.stopPrice)} (${tp.stopLabel})`;

    const risk = Math.max(0.0001, basePrice - tp.s1Price);
    const reward1 = tp.tp1Price - basePrice;
    const rrUse = basePrice <= tp.s1Price ? tp.rr1 : Math.round((reward1 / risk) * 100) / 100;
    els.planRR.textContent = `R:R 1 : ${Number(rrUse).toFixed(2)}`;
    els.planRR.className = "rr-badge " + (rrUse >= 1.8 ? "good" : rrUse < 1.0 ? "warn" : "");

    els.chartLevelPills.innerHTML = `
      <span class="lvl-pill tp">TP1: ${fmtNum(tp.tp1Price)} (${fmtPct(tp.tp1Pct)})</span>
      <span class="lvl-pill tp">TP2: ${fmtNum(tp.tp2Price)} (${fmtPct(tp.tp2Pct)})</span>
      <span class="lvl-pill sl">รับ: ${fmtNum(tp.s1Price)} (${fmtPct(tp.s1Pct)})</span>
    `;

    // Build detailed actionable guidance in Thai
    const bullets = [];
    const distTp1Pct = ((tp.tp1Price - p) / p) * 100;
    if (distTp1Pct <= 1.5 || (s.rsi && s.rsi >= 70)) {
      bullets.push(`<li><strong>จังหวะขายทำกำไร:</strong> ราคาอยู่ใกล้โซนต้านระยะสั้น <strong>${fmtNum(tp.tp1Price)} บาท</strong> (ห่างเพียง ${fmtPct(distTp1Pct)}${s.rsi >= 70 ? `, RSI สูงที่ ${Number(s.rsi).toFixed(0)}` : ""}) เหมาะทยอยแบ่งขายล็อกกำไรเมื่อขึ้นทดสอบแนวต้าน ไม่ควรไล่ซื้อช่วงนี้</li>`);
    } else {
      bullets.push(`<li><strong>ควรขายตอนขึ้นกี่บาท:</strong> โซนแบ่งขายแรกอยู่ที่ <strong>${fmtNum(tp.tp1Price)} บาท</strong> (${fmtPct(tp.tp1Pct)} — ${escHtml(tp.tp1Label)}) และหากผ่านยืนได้พร้อมวอลุ่ม เป้าถัดไปอยู่ที่ <strong>${fmtNum(tp.tp2Price)} บาท</strong> (${fmtPct(tp.tp2Pct)} — ${escHtml(tp.tp2Label)})${tp.majorPrice > tp.tp2Price ? ` โดยมีต้านใหญ่ ${fmtNum(tp.majorPrice)} บาท` : ""}</li>`);
    }

    const trendParts = [];
    if (s.ema20) trendParts.push(`ระยะสั้น${p >= s.ema20 ? "ยืนเหนือ" : "ต่ำกว่า"} EMA20 (${fmtNum(s.ema20)})`);
    if (s.ema50) trendParts.push(`ระยะกลาง${p >= s.ema50 ? "ยืนเหนือ" : "ต่ำกว่า"} EMA50 (${fmtNum(s.ema50)})`);
    if (s.ema200) trendParts.push(`ภาพใหญ่${p >= s.ema200 ? "แข็งแกร่งเหนือ" : "ยังติดใต้"} EMA200 (${fmtNum(s.ema200)})`);
    if (trendParts.length) {
      bullets.push(`<li><strong>โครงสร้างแนวโน้ม 3 ระยะ:</strong> ${trendParts.join(" • ")}</li>`);
    }

    bullets.push(`<li><strong>จุดเฝ้าระวัง / คุมความเสี่ยง:</strong> หากราคาไม่ผ่านต้านแล้วย่อตัว ให้จับตาแนวรับ <strong>${fmtNum(tp.s1Price)} บาท</strong> (${escHtml(tp.s1Label)}) และจุด Stop อ้างอิง <strong>${fmtNum(tp.stopPrice)} บาท</strong> (${fmtPct(tp.stopPct)}) เพื่อรักษาทุนหรือล็อกกำไร</li>`);

    els.planDetailText.innerHTML = `<ul>${bullets.join("")}</ul>`;
  }

  async function loadChart(sym) {
    els.chartOverlayMsg.textContent = "กำลังโหลดกราฟ...";
    els.chartOverlayMsg.classList.remove("hidden");
    try {
      let data;
      if (state.useStaticMode) {
        const extras = await loadStaticExtras();
        const entry = extras && extras.charts && extras.charts[sym];
        const rangeData = entry && entry[state.chartRange];
        if (!rangeData || !Array.isArray(rangeData.pts) || rangeData.pts.length < 2) {
          const tvUrl = `https://www.tradingview.com/chart/?symbol=SET%3A${encodeURIComponent(sym)}`;
          state.chartData = null;
          const ctx = els.trendChart.getContext("2d");
          ctx.clearRect(0, 0, els.trendChart.width, els.trendChart.height);
          els.chartOverlayMsg.innerHTML = `กราฟย้อนหลังของ ${escHtml(sym)} ดูสดได้ที่ <a href="${tvUrl}" target="_blank" rel="noopener noreferrer" style="color:var(--accent);margin-left:4px;">TradingView ↗</a>`;
          els.chartOverlayMsg.classList.remove("hidden");
          return;
        }
        data = {
          ok: true,
          symbol: sym,
          range: state.chartRange,
          prevClose: rangeData.prev,
          lastTrade: extras.syncedAt || "--",
          points: rangeData.pts.map(([label, c, v]) => ({ label, c, v }))
        };
      } else {
        const res = await fetch(`./api/chart?symbol=${encodeURIComponent(sym)}&range=${state.chartRange}&interval=${state.chartInterval}`);
        data = await res.json();
      }
      const pts = Array.isArray(data.points) ? data.points : [];
      if (!data.ok || pts.length === 0) {
        throw new Error(data.error || "ไม่มีข้อมูลกราฟ");
      }
      if (pts.length < 2) {
        state.chartData = null;
        const ctx = els.trendChart.getContext("2d");
        ctx.clearRect(0, 0, els.trendChart.width, els.trendChart.height);
        els.chartOverlayMsg.textContent = "ข้อมูลกราฟช่วงเวลานี้มีจุดข้อมูลไม่เพียงพอ ลองเลือกช่วง 1 วัน หรือ 5 วัน";
        els.chartOverlayMsg.classList.remove("hidden");
        return;
      }
      state.chartData = data;
      els.chartOverlayMsg.classList.add("hidden");
      drawChart(data);
    } catch (err) {
      state.chartData = null;
      els.chartOverlayMsg.textContent = "กราฟยังไม่พร้อมสำหรับสัญลักษณ์นี้ (" + err.message + ")";
    }
  }

  function drawChart(data, hoverIdx = -1) {
    const canvas = els.trendChart;
    const dpr = window.devicePixelRatio || 1;
    const w = canvas.clientWidth || 560;
    const h = canvas.clientHeight || 220;
    canvas.width = w * dpr;
    canvas.height = h * dpr;
    const ctx = canvas.getContext("2d");
    ctx.scale(dpr, dpr);
    ctx.clearRect(0, 0, w, h);

    const pts = data.points;
    if (!pts || pts.length < 2) return;

    const padL = 10, padR = 56, padT = 14, padB = 24;
    const cw = w - padL - padR;
    const ch = h - padT - padB;

    const closes = pts.map(p => Number(p.c));
    const prevClose = Number(data.prevClose || closes[0]);
    let minP = Math.min(...closes, state.chartRange === "1d" ? prevClose : closes[0]);
    let maxP = Math.max(...closes, state.chartRange === "1d" ? prevClose : closes[0]);
    const rawSpan = Math.max(0.01, maxP - minP);

    const styles = getComputedStyle(document.documentElement);
    const symObj = findSymbolObj(data.symbol);
    const tp = symObj && symObj.tradePlan ? symObj.tradePlan : null;
    const levelsToDraw = [];
    if (state.showLevels && tp) {
      const upCol = styles.getPropertyValue("--up").trim();
      const warnCol = styles.getPropertyValue("--warn").trim();
      const downCol = styles.getPropertyValue("--down").trim();
      const accentC = styles.getPropertyValue("--accent").trim();
      const candLevels = [
        { val: tp.tp1Price, label: `TP1 ${fmtNum(tp.tp1Price)}`, color: upCol },
        { val: tp.tp2Price, label: `TP2 ${fmtNum(tp.tp2Price)}`, color: accentC },
        { val: tp.s1Price, label: `S1 ${fmtNum(tp.s1Price)}`, color: warnCol },
        { val: tp.stopPrice, label: `SL ${fmtNum(tp.stopPrice)}`, color: downCol }
      ];
      candLevels.forEach(lv => {
        if (!lv.val) return;
        const margin = Math.max(rawSpan * 0.6, maxP * 0.035);
        if (lv.val >= minP - margin && lv.val <= maxP + margin) {
          levelsToDraw.push(lv);
          minP = Math.min(minP, lv.val);
          maxP = Math.max(maxP, lv.val);
        }
      });
    }

    const span = Math.max(0.01, maxP - minP);
    minP -= span * 0.08;
    maxP += span * 0.08;

    const maxVol = Math.max(1, ...pts.map(p => Number(p.v || 0)));
    const isUp = closes[closes.length - 1] >= (state.chartRange === "1d" ? prevClose : closes[0]);
    const lineColor = isUp ? styles.getPropertyValue("--up").trim() : styles.getPropertyValue("--down").trim();
    const borderCol = styles.getPropertyValue("--border").trim();
    const mutedCol = styles.getPropertyValue("--text-muted").trim();
    const accentCol = styles.getPropertyValue("--accent").trim();

    const xAt = i => padL + (i / (pts.length - 1)) * cw;
    const yAt = val => padT + ((maxP - val) / (maxP - minP)) * ch;

    // Grid lines & right labels
    ctx.strokeStyle = borderCol;
    ctx.lineWidth = 1;
    ctx.fillStyle = mutedCol;
    ctx.font = "10.5px Consolas, monospace";
    for (let g = 0; g <= 3; g++) {
      const y = padT + (g / 3) * ch;
      const val = maxP - (g / 3) * (maxP - minP);
      ctx.beginPath();
      ctx.moveTo(padL, y);
      ctx.lineTo(w - padR, y);
      ctx.stroke();
      ctx.fillText(fmtNum(val, val < 10 ? 2 : 2), w - padR + 5, y + 3);
    }

    // Previous close reference line on 1d
    if (state.chartRange === "1d" && prevClose >= minP && prevClose <= maxP) {
      const py = yAt(prevClose);
      ctx.save();
      ctx.setLineDash([4, 4]);
      ctx.strokeStyle = mutedCol;
      ctx.beginPath();
      ctx.moveTo(padL, py);
      ctx.lineTo(w - padR, py);
      ctx.stroke();
      ctx.restore();
    }

    // Volume histogram at bottom 22%
    pts.forEach((pt, i) => {
      const v = Number(pt.v || 0);
      if (!v) return;
      const vh = (v / maxVol) * (ch * 0.22);
      const bw = Math.max(1.5, cw / pts.length - 1);
      ctx.fillStyle = borderCol;
      ctx.fillRect(xAt(i) - bw / 2, padT + ch - vh, bw, vh);
    });

    // Area gradient
    const grad = ctx.createLinearGradient(0, padT, 0, padT + ch);
    grad.addColorStop(0, isUp ? "rgba(16,185,129,0.28)" : "rgba(244,63,94,0.28)");
    grad.addColorStop(1, "rgba(0,0,0,0)");

    ctx.beginPath();
    pts.forEach((pt, i) => {
      const x = xAt(i), y = yAt(pt.c);
      if (i === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    });
    ctx.lineTo(xAt(pts.length - 1), padT + ch);
    ctx.lineTo(xAt(0), padT + ch);
    ctx.closePath();
    ctx.fillStyle = grad;
    ctx.fill();

    // Main price line
    ctx.beginPath();
    pts.forEach((pt, i) => {
      const x = xAt(i), y = yAt(pt.c);
      if (i === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    });
    ctx.strokeStyle = lineColor;
    ctx.lineWidth = 2;
    ctx.stroke();

    // Target / Support lines
    if (levelsToDraw.length > 0) {
      levelsToDraw.forEach(lv => {
        const ly = yAt(lv.val);
        ctx.save();
        ctx.setLineDash([5, 4]);
        ctx.strokeStyle = lv.color;
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.moveTo(padL, ly);
        ctx.lineTo(w - padR, ly);
        ctx.stroke();
        ctx.fillStyle = lv.color;
        ctx.font = "bold 10px Consolas, monospace";
        ctx.fillText(lv.label, padL + 4, Math.max(padT + 10, ly - 3));
        ctx.restore();
      });
    }

    // X-axis time labels
    ctx.fillStyle = mutedCol;
    const step = Math.max(1, Math.floor(pts.length / 5));
    for (let i = 0; i < pts.length; i += step) {
      ctx.fillText(pts[i].label, Math.min(w - padR - 36, Math.max(padL, xAt(i) - 14)), h - 6);
    }

    // Hover crosshair
    if (hoverIdx >= 0 && hoverIdx < pts.length) {
      const pt = pts[hoverIdx];
      const hx = xAt(hoverIdx);
      const hy = yAt(pt.c);
      ctx.strokeStyle = accentCol;
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(hx, padT);
      ctx.lineTo(hx, padT + ch);
      ctx.stroke();

      ctx.beginPath();
      ctx.arc(hx, hy, 4, 0, Math.PI * 2);
      ctx.fillStyle = accentCol;
      ctx.fill();

      const base = state.chartRange === "1d" ? prevClose : closes[0];
      const diffPct = base ? ((pt.c - base) / base) * 100 : 0;
      els.chartHoverInfo.textContent = `${pt.label} • ราคา ${fmtNum(pt.c)} (${fmtPct(diffPct)})`;
    } else {
      els.chartHoverInfo.textContent = `อัปเดตกราฟ: ${data.lastTrade || "--"}`;
    }
  }

  function buildDriverSummary(symObj, newsData) {
    const parts = [];
    if (symObj) {
      const chg = Number(symObj.changePct || 0);
      if (chg > 0) parts.push(`ราคาปรับขึ้น ${fmtPct(chg)} (${fmtNum(symObj.price)} บ.)`);
      else if (chg < 0) parts.push(`ราคาอ่อนตัว ${fmtPct(chg)} (${fmtNum(symObj.price)} บ.)`);
      else parts.push(`ราคาทรงตัวที่ ${fmtNum(symObj.price)} บ.`);

      if (symObj.price && symObj.ema20 && symObj.ema50) {
        if (symObj.price > symObj.ema20 && symObj.ema20 > symObj.ema50) parts.push("ยืนเหนือเส้นค่าเฉลี่ย EMA20 และ EMA50 (โมเมนตัมขาขึ้น)");
        else if (symObj.price > symObj.ema20) parts.push("เริ่มฟื้นตัวยืนเหนือ EMA20");
        else if (symObj.price < sSafe(symObj.ema20)) parts.push("เคลื่อนไหวต่ำกว่าแนวต้านระยะสั้น EMA20");
      }
      if (symObj.rsi >= 65) parts.push(`RSI อยู่ที่ ${Number(symObj.rsi).toFixed(0)} แรงซื้อหนาแน่น`);
      else if (symObj.rsi && symObj.rsi <= 35) parts.push(`RSI อยู่ที่ ${Number(symObj.rsi).toFixed(0)} เข้าใกล้เขตขายมากเกินไป`);
    }

    if (newsData && newsData.items && newsData.items.length > 0) {
      const topTags = normalizeTags(newsData.topTags).join(", ");
      const posN = newsData.posCount || 0;
      const negN = newsData.negCount || 0;
      if (topTags) parts.push(`ประเด็นข่าวเด่น: ${topTags}`);
      if (posN > negN) parts.push(`ภาพรวมข่าวโน้มเอียงทางบวก (${posN} ข่าวหนุน / ${negN} ข่าวกดดัน)`);
      else if (negN > posN) parts.push(`มีข่าวปัจจัยกดดัน/ระมัดระวัง (${negN} ข่าวลบ / ${posN} ข่าวบวก)`);
      else parts.push(`ข่าวล่าสุดอ้างอิง: "${newsData.items[0].title.replace(/\s+-\s+[^-]+$/, "")}"`);
    } else {
      parts.push("ยังไม่มีข่าวพาดหัวเฉพาะตัวเพิ่มเติมในช่วงล่าสุด (เคลื่อนไหวตามภาวะตลาด/กลุ่มอุตสาหกรรม)");
    }
    return parts.join(" • ");
  }

  function sSafe(v) { return v === null || v === undefined ? Infinity : Number(v); }

  async function loadNews(sym) {
    els.driverSummary.textContent = "กำลังดึงข่าวและวิเคราะห์เหตุผลการเคลื่อนไหว...";
    els.driverTags.innerHTML = "";
    els.newsList.innerHTML = '<li class="news-empty">กำลังดึงข่าวล่าสุด...</li>';

    try {
      let data;
      if (state.useStaticMode) {
        const extras = await loadStaticExtras();
        data = (extras && extras.news && extras.news[sym]) || { ok: true, symbol: sym, posCount: 0, negCount: 0, topTags: [], items: [] };
      } else {
        const res = await fetch(`./api/news?symbol=${encodeURIComponent(sym)}`);
        data = await res.json();
      }
      state.newsCache[sym] = data;

      const symObj = findSymbolObj(sym);
      els.driverTags.innerHTML = normalizeTags(data.topTags).map(t => `<span class="cat-tag">${escHtml(t)}</span>`).join("");
      els.driverSummary.textContent = buildDriverSummary(symObj, data);

      const items = Array.isArray(data.items) ? data.items : [];
      els.newsCountLabel.textContent = `${items.length} ข่าวล่าสุด`;
      if (items.length === 0) {
        const gUrl = `https://news.google.com/search?q=${encodeURIComponent("หุ้น " + sym)}&hl=th&gl=TH&ceid=TH%3Ath`;
        els.newsList.innerHTML = `<li class="news-empty">ยังไม่มีข่าวที่แคชไว้สำหรับตัวนี้ • <a href="${gUrl}" target="_blank" rel="noopener noreferrer" style="color:var(--accent);">ค้นหาข่าว ${escHtml(sym)} บน Google News ↗</a></li>`;
        return;
      }

      els.newsList.innerHTML = items.map(it => `
        <li class="news-item">
          <a href="${escHtml(it.link)}" target="_blank" rel="noopener noreferrer">${escHtml(it.title)}</a>
          <div class="news-meta">
            <span class="sent-pill ${escHtml(it.sentiment)}">${escHtml(it.sentimentLabel)}</span>
            <span>${escHtml(it.source || "ข่าว")}</span>
            <span>• ${escHtml(it.pubTime)}</span>
            ${normalizeTags(it.tags).map(tg => `<span class="cat-tag">${escHtml(tg)}</span>`).join("")}
          </div>
        </li>
      `).join("");
    } catch (err) {
      els.driverSummary.textContent = "ไม่สามารถดึงข่าวได้ในขณะนี้: " + err.message;
      els.newsList.innerHTML = '<li class="news-empty">เกิดข้อผิดพลาดในการโหลดข่าว</li>';
    }
  }

  async function loadTopGainersReasons() {
    const gainers = [...state.stocks]
      .filter(s => (s.changePct || 0) > 0)
      .sort((a, b) => (b.changePct || 0) - (a.changePct || 0))
      .slice(0, 6);

    if (gainers.length === 0) {
      els.reasonsGrid.innerHTML = '<div class="empty-state">รอบล่าสุดยังไม่มีหุ้นใน SET50 ปิด/เทรดแดนบวก</div>';
      return;
    }

    els.reasonsGrid.innerHTML = '<div class="empty-state">กำลังสรุปเหตุผลของหุ้นบวกแรง ' + gainers.length + ' อันดับแรก...</div>';
    try {
      let reasons = {};
      if (state.useStaticMode) {
        const extras = await loadStaticExtras();
        const allNews = (extras && extras.news) || {};
        for (const g of gainers) {
          reasons[g.symbol] = allNews[g.symbol] || { ok: true, symbol: g.symbol, items: [], topTags: [] };
        }
      } else {
        const syms = gainers.map(g => g.symbol).join(",");
        const res = await fetch(`./api/movers-reasons?symbols=${encodeURIComponent(syms)}`);
        const data = await res.json();
        reasons = data.reasons || {};
      }

      els.reasonsGrid.innerHTML = gainers.map(g => {
        const nd = reasons[g.symbol] || {};
        const topHeadline = nd.items && nd.items[0] ? nd.items[0].title : "เคลื่อนไหวตามแรงซื้อในกลุ่มและปัจจัยทางเทคนิค";
        const tags = normalizeTags(nd.topTags).slice(0, 3).map(t => `<span class="cat-tag">${escHtml(t)}</span>`).join("");
        const summary = buildDriverSummary(g, nd);
        return `
          <div class="reason-card" data-pick="${escHtml(g.symbol)}">
            <div class="rc-top">
              <div>
                <span class="rc-sym">${escHtml(g.symbol)}</span>
                <span class="muted">${escHtml(g.nameTh || "")}</span>
              </div>
              <span class="chg-pill up">${fmtNum(g.price)} (${fmtPct(g.changePct)})</span>
            </div>
            <div class="driver-tags">${tags || `<span class="cat-tag">${escHtml(g.groupTh || "SET50")}</span>`}</div>
            <div class="rc-why">${escHtml(summary)}</div>
            <div class="rc-headline">📰 ${escHtml(topHeadline)}</div>
          </div>
        `;
      }).join("");
    } catch (err) {
      els.reasonsGrid.innerHTML = '<div class="empty-state">โหลดเหตุผลไม่สำเร็จ: ' + err.message + '</div>';
    }
  }

  // Event bindings
  document.querySelectorAll(".tab").forEach(btn => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".tab").forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      state.filter = btn.dataset.filter;
      if (state.filter === "losers") {
        state.sortKey = "changePct";
        state.sortDir = "asc";
      } else if (state.filter === "volume") {
        state.sortKey = "valueTraded";
        state.sortDir = "desc";
      } else if (state.filter === "gainers" || state.filter === "reasons") {
        state.sortKey = "changePct";
        state.sortDir = "desc";
      }
      els.reasonsPanel.classList.toggle("hidden", state.filter !== "reasons");
      if (state.filter === "reasons") loadTopGainersReasons();
      renderTable();
    });
  });

  document.querySelectorAll("th.sortable").forEach(th => {
    th.addEventListener("click", () => {
      const k = th.dataset.sort;
      if (state.sortKey === k) state.sortDir = state.sortDir === "desc" ? "asc" : "desc";
      else {
        state.sortKey = k;
        state.sortDir = k === "symbol" ? "asc" : "desc";
      }
      document.querySelectorAll("th.sortable").forEach(el => {
        el.classList.remove("active-sort");
        el.textContent = el.textContent.replace(/ [▲▼]$/, "");
      });
      th.classList.add("active-sort");
      th.textContent += state.sortDir === "desc" ? " ▼" : " ▲";
      renderTable();
    });
  });

  els.stockTbody.addEventListener("click", e => {
    const starBtn = e.target.closest("[data-star]");
    if (starBtn) {
      e.stopPropagation();
      toggleWatch(starBtn.dataset.star);
      return;
    }
    const row = e.target.closest("tr[data-sym]");
    if (row) selectStock(row.dataset.sym);
  });

  els.reasonsGrid.addEventListener("click", e => {
    const card = e.target.closest("[data-pick]");
    if (card) selectStock(card.dataset.pick);
  });

  document.getElementById("idxSetCard").addEventListener("click", () => selectStock("SET"));
  document.getElementById("idxSet50Card").addEventListener("click", () => selectStock("SET50"));

  els.inspStarBtn.addEventListener("click", () => {
    if (state.selectedSymbol) toggleWatch(state.selectedSymbol);
  });

  els.sectorFilter.addEventListener("change", () => {
    state.sector = els.sectorFilter.value;
    renderTable();
  });

  els.searchInput.addEventListener("input", () => {
    state.search = els.searchInput.value;
    renderTable();
  });

  function addCustomTicker() {
    const sym = (els.customTickerInput.value || "").replace(/[^A-Za-z0-9\-]/g, "").toUpperCase();
    if (!sym) return;
    if (!state.customSymbols.includes(sym)) {
      state.customSymbols.push(sym);
      localStorage.setItem("set50_custom", JSON.stringify(state.customSymbols));
    }
    if (!state.watchlist.includes(sym)) {
      state.watchlist.push(sym);
      saveWatchlist();
    }
    els.customTickerInput.value = "";
    state.selectedSymbol = sym;
    fetchMarket().then(() => selectStock(sym));
  }

  els.addTickerBtn.addEventListener("click", addCustomTicker);
  els.customTickerInput.addEventListener("keydown", e => {
    if (e.key === "Enter") addCustomTicker();
  });

  document.getElementById("tfButtons").addEventListener("click", e => {
    const btn = e.target.closest(".tf-btn");
    if (!btn) return;
    document.querySelectorAll(".tf-btn").forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    state.chartRange = btn.dataset.range;
    state.chartInterval = btn.dataset.interval;
    if (state.selectedSymbol) loadChart(state.selectedSymbol);
  });

  els.trendChart.addEventListener("mousemove", e => {
    if (!state.chartData || !state.chartData.points || state.chartData.points.length < 2) return;
    const rect = els.trendChart.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const padL = 10, padR = 56;
    const cw = Math.max(1, rect.width - padL - padR);
    const ratio = Math.min(1, Math.max(0, (x - padL) / cw));
    const idx = Math.round(ratio * (state.chartData.points.length - 1));
    drawChart(state.chartData, idx);
  });

  els.trendChart.addEventListener("mouseleave", () => {
    if (state.chartData) drawChart(state.chartData, -1);
  });

  els.showLevelsChk.checked = state.showLevels;
  els.showLevelsChk.addEventListener("change", () => {
    state.showLevels = els.showLevelsChk.checked;
    localStorage.setItem("set50_show_levels", state.showLevels ? "1" : "0");
    if (state.chartData) drawChart(state.chartData);
  });

  els.costBasisInput.addEventListener("input", () => {
    if (!state.selectedSymbol) return;
    const val = parseFloat(els.costBasisInput.value);
    if (val > 0) state.costBasisMap[state.selectedSymbol] = val;
    else delete state.costBasisMap[state.selectedSymbol];
    localStorage.setItem("set50_cost_basis", JSON.stringify(state.costBasisMap));
    updateTradePlan();
  });

  els.clearCostBtn.addEventListener("click", () => {
    if (!state.selectedSymbol) return;
    delete state.costBasisMap[state.selectedSymbol];
    localStorage.setItem("set50_cost_basis", JSON.stringify(state.costBasisMap));
    els.costBasisInput.value = "";
    updateTradePlan();
  });

  els.stealthThemeBtn.addEventListener("click", () => {
    state.stealthTheme = !state.stealthTheme;
    applyTheme();
  });

  els.bossKeyBtn.addEventListener("click", () => toggleDecoy(true));
  els.exitDecoyBtn.addEventListener("click", () => toggleDecoy(false));

  document.addEventListener("keydown", e => {
    const tag = (e.target && e.target.tagName || "").toUpperCase();
    if (tag === "INPUT" || tag === "SELECT" || tag === "TEXTAREA") {
      if (e.key === "Escape") e.target.blur();
      return;
    }
    if (e.key === "Escape" || e.key === "b" || e.key === "B") {
      e.preventDefault();
      toggleDecoy();
    }
  });

  els.refreshNowBtn.addEventListener("click", () => {
    state.countdown = state.refreshSec || 15;
    fetchMarket();
    if (state.selectedSymbol) loadChart(state.selectedSymbol);
  });

  els.reloadReasonsBtn.addEventListener("click", loadTopGainersReasons);

  els.refreshInterval.addEventListener("change", () => {
    state.refreshSec = Number(els.refreshInterval.value);
    state.countdown = state.refreshSec;
    els.countdownText.textContent = state.refreshSec > 0 ? `${state.countdown}s` : "หยุด";
  });

  window.addEventListener("resize", () => {
    if (state.chartData) drawChart(state.chartData);
  });

  // Boot
  applyTheme();
  updateClock();
  fetchMarket();

  setInterval(() => {
    updateClock();
    if (state.refreshSec > 0 && !state.decoyActive) {
      state.countdown--;
      if (state.countdown <= 0) {
        state.countdown = state.refreshSec;
        fetchMarket();
        if (state.selectedSymbol && state.marketStatus && state.marketStatus.isOpen) {
          loadChart(state.selectedSymbol);
        }
      }
      els.countdownText.textContent = `${state.countdown}s`;
    } else if (state.refreshSec === 0) {
      els.countdownText.textContent = "หยุด";
    }
  }, 1000);
})();
