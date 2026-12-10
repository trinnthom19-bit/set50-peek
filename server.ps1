param(
    [int]$Port = 8787
)

$ErrorActionPreference = "Continue"
$ProgressPreference = "SilentlyContinue"
[Net.ServicePointManager]::SecurityProtocol = [Net.SecurityProtocolType]::Tls12
Add-Type -AssemblyName System.Net.Http
Add-Type -AssemblyName System.Web

$RootDir = Split-Path -Parent $MyInvocation.MyCommand.Path
$UserAgent = "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36"

$HttpClientHandler = New-Object System.Net.Http.HttpClientHandler
$HttpClientHandler.AutomaticDecompression = [System.Net.DecompressionMethods]::GZip -bor [System.Net.DecompressionMethods]::Deflate
$HttpClient = New-Object System.Net.Http.HttpClient($HttpClientHandler)
$HttpClient.Timeout = [TimeSpan]::FromSeconds(12)
$HttpClient.DefaultRequestHeaders.TryAddWithoutValidation("User-Agent", $UserAgent) | Out-Null

# SET50 H2/2026 constituents (Jul-Dec 2026) with Thai labels
$Set50Meta = [ordered]@{
    "ADVANC" = @{ th = "แอดวานซ์ อินโฟร์ เซอร์วิส"; group = "สื่อสาร" }
    "AOT"    = @{ th = "ท่าอากาศยานไทย"; group = "ขนส่ง" }
    "AWC"    = @{ th = "แอสเสท เวิรด์ คอร์ป"; group = "อสังหาฯ" }
    "BANPU"  = @{ th = "บ้านปู"; group = "พลังงาน" }
    "BBL"    = @{ th = "ธนาคารกรุงเทพ"; group = "ธนาคาร" }
    "BCP"    = @{ th = "บางจาก คอร์ปอเรชั่น"; group = "พลังงาน" }
    "BDMS"   = @{ th = "กรุงเทพดุสิตเวชการ"; group = "การแพทย์" }
    "BEM"    = @{ th = "ทางด่วนและรถไฟฟ้ากรุงเทพ"; group = "ขนส่ง" }
    "BGRIM"  = @{ th = "บี.กริม เพาเวอร์"; group = "พลังงาน" }
    "BH"     = @{ th = "โรงพยาบาลบำรุงราษฎร์"; group = "การแพทย์" }
    "BJC"    = @{ th = "เบอร์ลี่ ยุคเกอร์"; group = "พาณิชย์" }
    "CCET"   = @{ th = "แคล-คอมพ์ อีเล็คโทรนิคส์"; group = "อิเล็กฯ" }
    "COM7"   = @{ th = "คอมเซเว่น"; group = "พาณิชย์" }
    "CPALL"  = @{ th = "ซีพี ออลล์"; group = "พาณิชย์" }
    "CPF"    = @{ th = "เจริญโภคภัณฑ์อาหาร"; group = "อาหาร" }
    "CPN"    = @{ th = "เซ็นทรัลพัฒนา"; group = "อสังหาฯ" }
    "CRC"    = @{ th = "เซ็นทรัล รีเทล"; group = "พาณิชย์" }
    "DELTA"  = @{ th = "เดลต้า อีเลคโทรนิคส์"; group = "อิเล็กฯ" }
    "EGCO"   = @{ th = "ผลิตไฟฟ้า (EGCO)"; group = "พลังงาน" }
    "GPSC"   = @{ th = "โกลบอล เพาเวอร์ ซินเนอร์ยี่"; group = "พลังงาน" }
    "GULF"   = @{ th = "กัลฟ์ ดีเวลลอปเมนท์"; group = "พลังงาน" }
    "HMPRO"  = @{ th = "โฮม โปรดักส์ เซ็นเตอร์"; group = "พาณิชย์" }
    "IVL"    = @{ th = "อินโดรามา เวนเจอร์ส"; group = "ปิโตรเคมี" }
    "KBANK"  = @{ th = "ธนาคารกสิกรไทย"; group = "ธนาคาร" }
    "KKP"    = @{ th = "ธนาคารเกียรตินาคินภัทร"; group = "ธนาคาร" }
    "KTB"    = @{ th = "ธนาคารกรุงไทย"; group = "ธนาคาร" }
    "KTC"    = @{ th = "บัตรกรุงไทย"; group = "ไฟแนนซ์" }
    "LH"     = @{ th = "แลนด์ แอนด์ เฮ้าส์"; group = "อสังหาฯ" }
    "MRDIYT" = @{ th = "มิสเตอร์. ดี.ไอ.วาย. โฮลดิ้ง"; group = "พาณิชย์" }
    "MTC"    = @{ th = "เมืองไทย แคปปิตอล"; group = "ไฟแนนซ์" }
    "OR"     = @{ th = "ปตท. น้ำมันและการค้าปลีก"; group = "พลังงาน" }
    "OSP"    = @{ th = "โอสถสภา"; group = "อาหาร" }
    "PTT"    = @{ th = "ปตท."; group = "พลังงาน" }
    "PTTEP"  = @{ th = "ปตท. สำรวจและผลิตปิโตรเลียม"; group = "พลังงาน" }
    "PTTGC"  = @{ th = "พีทีที โกลบอล เคมิคอล"; group = "ปิโตรเคมี" }
    "RATCH"  = @{ th = "ราช กรุ๊ป"; group = "พลังงาน" }
    "SCB"    = @{ th = "เอสซีบี เอกซ์"; group = "ธนาคาร" }
    "SCC"    = @{ th = "ปูนซิเมนต์ไทย"; group = "วัสดุก่อสร้าง" }
    "SCGP"   = @{ th = "เอสซีจี แพ็คเกจจิ้ง"; group = "บรรจุภัณฑ์" }
    "TCAP"   = @{ th = "ทุนธนชาต"; group = "ไฟแนนซ์" }
    "TFG"    = @{ th = "ไทยฟู้ดส์ กรุ๊ป"; group = "อาหาร" }
    "THAI"   = @{ th = "การบินไทย"; group = "ขนส่ง" }
    "TIDLOR" = @{ th = "เงินติดล้อ"; group = "ไฟแนนซ์" }
    "TISCO"  = @{ th = "ทิสโก้ไฟแนนเชียลกรุ๊ป"; group = "ธนาคาร" }
    "TLI"    = @{ th = "ไทยประกันชีวิต"; group = "ประกัน" }
    "TOP"    = @{ th = "ไทยออยล์"; group = "พลังงาน" }
    "TRUE"   = @{ th = "ทรู คอร์ปอเรชั่น"; group = "สื่อสาร" }
    "TTB"    = @{ th = "ธนาคารทหารไทยธนชาต"; group = "ธนาคาร" }
    "TU"     = @{ th = "ไทยยูเนี่ยน กรุ๊ป"; group = "อาหาร" }
    "WHA"    = @{ th = "ดับบลิวเอชเอ คอร์ปอเรชั่น"; group = "อสังหาฯ" }
}

# SET holidays 2026 (known official holidays)
$SetHolidays = @{
    "2026-01-01" = "วันขึ้นปีใหม่"
    "2026-03-03" = "วันมาฆบูชา"
    "2026-04-06" = "วันจักรี"
    "2026-04-13" = "วันสงกรานต์"
    "2026-04-14" = "วันสงกรานต์"
    "2026-04-15" = "วันสงกรานต์"
    "2026-05-01" = "วันแรงงานแห่งชาติ"
    "2026-05-04" = "วันฉัตรมงคล"
    "2026-06-01" = "วันชดเชยวันวิสาขบูชา"
    "2026-06-03" = "วันเฉลิมพระชนมพรรษาพระราชินี"
    "2026-07-28" = "วันเฉลิมพระชนมพรรษา ร.10"
    "2026-07-29" = "วันอาสาฬหบูชา"
    "2026-08-12" = "วันแม่แห่งชาติ"
    "2026-10-13" = "วันนวมินทรมหาราช"
    "2026-10-23" = "วันปิยมหาราช"
    "2026-12-07" = "วันชดเชยวันพ่อแห่งชาติ / วันชาติ"
    "2026-12-10" = "วันรัฐธรรมนูญ"
    "2026-12-16" = "วันหยุดทำการเพิ่มเติมเป็นกรณีพิเศษ"
    "2026-12-31" = "วันสิ้นปี"
}

$Cache = @{}

function Get-ThailandNow {
    return [DateTimeOffset]::UtcNow.ToOffset([TimeSpan]::FromHours(7))
}

function Get-SetMarketStatus {
    $now = Get-ThailandNow
    $dateStr = $now.ToString("yyyy-MM-dd")
    $dow = $now.DayOfWeek
    $hhmm = $now.Hour * 100 + $now.Minute

    if ($SetHolidays.ContainsKey($dateStr)) {
        return @{
            isOpen = $false
            state = "HOLIDAY"
            label = "ตลาดปิด (" + $SetHolidays[$dateStr] + ")"
            detail = "แสดงราคาปิดและแนวโน้มล่าสุดจากวันทำการก่อนหน้า"
            thTime = $now.ToString("dd/MM/yyyy HH:mm:ss")
        }
    }
    if ($dow -eq [DayOfWeek]::Saturday -or $dow -eq [DayOfWeek]::Sunday) {
        return @{
            isOpen = $false
            state = "WEEKEND"
            label = "ตลาดปิด (เสาร์-อาทิตย์)"
            detail = "แสดงราคาปิดล่าสุดและแนวโน้มวันศุกร์"
            thTime = $now.ToString("dd/MM/yyyy HH:mm:ss")
        }
    }
    if ($hhmm -ge 930 -and $hhmm -lt 1000) {
        return @{ isOpen = $true; state = "PRE_OPEN_1"; label = "Pre-Open เช้า (09:30-10:00)"; detail = "ช่วงส่งคำสั่งก่อนเปิดตลาด"; thTime = $now.ToString("dd/MM/yyyy HH:mm:ss") }
    }
    if ($hhmm -ge 1000 -and $hhmm -lt 1230) {
        return @{ isOpen = $true; state = "OPEN_1"; label = "ตลาดเปิดทำการ รอบเช้า"; detail = "อัปเดตเรียลไทม์ (10:00-12:30 น.)"; thTime = $now.ToString("dd/MM/yyyy HH:mm:ss") }
    }
    if ($hhmm -ge 1230 -and $hhmm -lt 1330) {
        return @{ isOpen = $false; state = "LUNCH"; label = "พักเที่ยง (12:30-14:00)"; detail = "รอเปิดตลาดรอบบ่าย"; thTime = $now.ToString("dd/MM/yyyy HH:mm:ss") }
    }
    if ($hhmm -ge 1330 -and $hhmm -lt 1400) {
        return @{ isOpen = $true; state = "PRE_OPEN_2"; label = "Pre-Open บ่าย (13:30-14:00)"; detail = "ช่วงส่งคำสั่งก่อนเปิดรอบบ่าย"; thTime = $now.ToString("dd/MM/yyyy HH:mm:ss") }
    }
    if ($hhmm -ge 1400 -and $hhmm -lt 1630) {
        return @{ isOpen = $true; state = "OPEN_2"; label = "ตลาดเปิดทำการ รอบบ่าย"; detail = "อัปเดตเรียลไทม์ (14:00-16:30 น.)"; thTime = $now.ToString("dd/MM/yyyy HH:mm:ss") }
    }
    if ($hhmm -ge 1630 -and $hhmm -lt 1700) {
        return @{ isOpen = $true; state = "PRE_CLOSE"; label = "Pre-Close / Off-Hour"; detail = "ช่วงคำนวณราคาปิดตลาด"; thTime = $now.ToString("dd/MM/yyyy HH:mm:ss") }
    }
    return @{
        isOpen = $false
        state = "CLOSED"
        label = "ตลาดปิดทำการ"
        detail = "แสดงราคาปิดล่าสุด (เปิดทำการ จ-ศ 10:00-16:30 น.)"
        thTime = $now.ToString("dd/MM/yyyy HH:mm:ss")
    }
}

function Invoke-FetchJsonPost($url, $jsonBody) {
    $content = New-Object System.Net.Http.StringContent($jsonBody, [System.Text.Encoding]::UTF8, "application/json")
    $resp = $HttpClient.PostAsync($url, $content).GetAwaiter().GetResult()
    $raw = $resp.Content.ReadAsStringAsync().GetAwaiter().GetResult()
    if (-not $resp.IsSuccessStatusCode) {
        throw "HTTP $($resp.StatusCode): $raw"
    }
    return ($raw | ConvertFrom-Json)
}

function Invoke-FetchString($url) {
    $resp = $HttpClient.GetAsync($url).GetAwaiter().GetResult()
    $raw = $resp.Content.ReadAsStringAsync().GetAwaiter().GetResult()
    if (-not $resp.IsSuccessStatusCode) {
        throw "HTTP $($resp.StatusCode)"
    }
    return $raw
}

function Get-SetTickSize([double]$p) {
    if ($p -lt 2) { return 0.01 }
    if ($p -lt 5) { return 0.02 }
    if ($p -lt 10) { return 0.05 }
    if ($p -lt 25) { return 0.10 }
    if ($p -lt 100) { return 0.25 }
    if ($p -lt 200) { return 0.50 }
    if ($p -lt 400) { return 1.00 }
    return 2.00
}

function Snap-SetPrice([double]$p, [bool]$isIndex) {
    if ($p -le 0) { return 0 }
    if ($isIndex) { return [math]::Round($p, 2) }
    $tick = Get-SetTickSize $p
    $snapped = [math]::Round($p / $tick) * $tick
    $dec = if ($tick -lt 0.1) { 2 } elseif ($tick -lt 1) { 2 } else { 0 }
    return [math]::Round($snapped, $dec)
}

function Build-TradePlan($sym, $price, $atr, $ema20, $ema50, $ema200, $bbU, $bbL, $pS1, $pR1, $pR2, $h1M, $l1M, $h3M, $l3M, $h52, $l52) {
    if ($null -eq $price -or [double]$price -le 0) { return $null }
    $p = [double]$price
    $isIdx = ($sym -eq "SET" -or $sym -eq "SET50")
    $a = if ($null -ne $atr -and [double]$atr -gt 0) { [double]$atr } else { $p * 0.025 }

    $resList = New-Object System.Collections.ArrayList
    $addRes = {
        param($val, $lbl)
        if ($null -ne $val -and [double]$val -gt $p * 1.005) {
            $sp = Snap-SetPrice ([double]$val) $isIdx
            if ($sp -gt $p) { [void]$resList.Add([ordered]@{ price = $sp; label = $lbl }) }
        }
    }
    & $addRes $bbU "กรอบบน Bollinger"
    & $addRes $h1M "High รอบ 1 เดือน"
    & $addRes $ema200 "เส้น EMA200"
    & $addRes $pR1 "แนวต้าน Pivot R1"
    & $addRes $h3M "High รอบ 3 เดือน"
    & $addRes $pR2 "แนวต้าน Pivot R2"
    & $addRes $h52 "High 52 สัปดาห์"

    $sortedRes = @($resList | Sort-Object { $_.price })
    $tp1 = $null
    foreach ($c in $sortedRes) {
        if ($c.price -ge $p * 1.012) { $tp1 = $c; break }
    }
    if (-not $tp1) {
        $tp1 = [ordered]@{ price = (Snap-SetPrice ($p + [math]::Max($a * 1.5, $p * 0.04)) $isIdx); label = "ส่วนขยายความผันผวน (1.5×ATR)" }
    }

    $tp2 = $null
    foreach ($c in $sortedRes) {
        if ($c.price -ge $tp1.price * 1.025) { $tp2 = $c; break }
    }
    if (-not $tp2) {
        $tp2 = [ordered]@{ price = (Snap-SetPrice ([math]::Max($tp1.price * 1.05, $p + $a * 3.0)) $isIdx); label = "ส่วนขยายแนวโน้ม (3×ATR)" }
    }

    $majorRes = $tp2
    if ($sortedRes.Count -gt 0) {
        $lastRes = $sortedRes[$sortedRes.Count - 1]
        if ($lastRes.price -gt $tp2.price) { $majorRes = $lastRes }
    }

    $supList = New-Object System.Collections.ArrayList
    $addSup = {
        param($val, $lbl)
        if ($null -ne $val -and [double]$val -gt 0 -and [double]$val -lt $p * 0.995) {
            $sp = Snap-SetPrice ([double]$val) $isIdx
            if ($sp -lt $p -and $sp -gt 0) { [void]$supList.Add([ordered]@{ price = $sp; label = $lbl }) }
        }
    }
    & $addSup $ema20 "เส้นค่าเฉลี่ย EMA20"
    & $addSup $ema50 "เส้นค่าเฉลี่ย EMA50"
    & $addSup $bbL "กรอบล่าง Bollinger"
    & $addSup $l1M "Low รอบ 1 เดือน"
    & $addSup $pS1 "แนวรับ Pivot S1"
    & $addSup $ema200 "แนวรับใหญ่ EMA200"

    $sortedSup = @($supList | Sort-Object { $_.price } -Descending)
    $s1Min = $p - [math]::Max($a * 2.5, $p * 0.08)
    $s1Max = $p * 0.988
    $s1 = $null
    foreach ($c in $sortedSup) {
        if ($c.price -le $s1Max -and $c.price -ge $s1Min) { $s1 = $c; break }
    }
    if (-not $s1) {
        $s1 = [ordered]@{ price = (Snap-SetPrice ([math]::Max(0.01, $p - [math]::Max($a * 1.3, $p * 0.03))) $isIdx); label = "แนวรับระยะสั้น (1.3×ATR)" }
    }

    $stopMin = $p * 0.85
    $stopMax = $s1.price * 0.98
    $stopRef = $null
    foreach ($c in $sortedSup) {
        if ($c.price -le $stopMax -and $c.price -ge $stopMin) { $stopRef = $c; break }
    }
    if (-not $stopRef) {
        $stopVal = [math]::Max($p * 0.91, $s1.price - [math]::Max($a * 1.2, $p * 0.03))
        $stopRef = [ordered]@{ price = (Snap-SetPrice $stopVal $isIdx); label = "จุดคุมความเสี่ยง (2.5×ATR)" }
    }

    $risk1 = [math]::Max(0.0001, $p - $s1.price)
    $rr1 = [math]::Round((($tp1.price - $p) / $risk1), 2)
    $rr2 = [math]::Round((($tp2.price - $p) / $risk1), 2)

    return [ordered]@{
        tp1Price   = $tp1.price
        tp1Label   = $tp1.label
        tp1Pct     = [math]::Round((($tp1.price - $p) / $p) * 100, 2)
        tp2Price   = $tp2.price
        tp2Label   = $tp2.label
        tp2Pct     = [math]::Round((($tp2.price - $p) / $p) * 100, 2)
        majorPrice = $majorRes.price
        majorLabel = $majorRes.label
        s1Price    = $s1.price
        s1Label    = $s1.label
        s1Pct      = [math]::Round((($s1.price - $p) / $p) * 100, 2)
        stopPrice  = $stopRef.price
        stopLabel  = $stopRef.label
        stopPct    = [math]::Round((($stopRef.price - $p) / $p) * 100, 2)
        rr1        = $rr1
        rr2        = $rr2
    }
}

function Get-MarketSnapshot([string[]]$ExtraSymbols) {
    $cleanExtra = @()
    foreach ($s in $ExtraSymbols) {
        $u = ($s -replace '[^A-Za-z0-9\-]', '').ToUpper()
        if ($u -and -not $Set50Meta.Contains($u) -and $u -ne "SET" -and $u -ne "SET50") {
            $cleanExtra += $u
        }
    }
    $cleanExtra = $cleanExtra | Select-Object -Unique | Select-Object -First 20
    $cacheKey = "market:" + ($cleanExtra -join ",")
    $nowUtc = [DateTime]::UtcNow

    if ($Cache.ContainsKey($cacheKey) -and ($nowUtc - $Cache[$cacheKey].ts).TotalSeconds -lt 4) {
        $cached = $Cache[$cacheKey].data
        $cached.marketStatus = Get-SetMarketStatus
        return $cached
    }

    $tickers = [System.Collections.Generic.List[string]]::new()
    $tickers.Add('"SET:SET"')
    $tickers.Add('"SET:SET50"')
    foreach ($sym in $Set50Meta.Keys) {
        $tickers.Add('"SET:' + $sym + '"')
    }
    foreach ($sym in $cleanExtra) {
        $tickers.Add('"SET:' + $sym + '"')
    }

    $cols = @(
        "name","description","close","change","change_abs","open","high","low",
        "volume","Value.Traded","Perf.W","Perf.1M","Perf.3M","Perf.YTD",
        "RSI","EMA20","EMA50","MACD.macd","MACD.signal",
        "Recommend.All","Recommend.MA","Recommend.Other","market_cap_basic","sector",
        "EMA200","ATR","BB.upper","BB.lower",
        "Pivot.M.Classic.S1","Pivot.M.Classic.R1","Pivot.M.Classic.R2",
        "High.1M","Low.1M","High.3M","Low.3M",
        "price_52_week_high","price_52_week_low","price_earnings_ttm","price_book_fq"
    )
    $colsJson = ($cols | ForEach-Object { '"' + $_ + '"' }) -join ","
    $tickersJson = $tickers -join ","
    $body = '{"symbols":{"tickers":[' + $tickersJson + ']},"columns":[' + $colsJson + ']}'

    $tv = Invoke-FetchJsonPost "https://scanner.tradingview.com/thailand/scan" $body

    $indices = @{}
    $stocks = [System.Collections.Generic.List[object]]::new()

    foreach ($row in $tv.data) {
        $d = $row.d
        $sym = [string]$d[0]
        $plan = Build-TradePlan $sym $d[2] $d[25] $d[15] $d[16] $d[24] $d[26] $d[27] $d[28] $d[29] $d[30] $d[31] $d[32] $d[33] $d[34] $d[35] $d[36]
        $item = [ordered]@{
            symbol       = $sym
            nameEn       = [string]$d[1]
            nameTh       = if ($Set50Meta.Contains($sym)) { $Set50Meta[$sym].th } else { [string]$d[1] }
            groupTh      = if ($Set50Meta.Contains($sym)) { $Set50Meta[$sym].group } else { [string]$d[23] }
            isSet50      = $Set50Meta.Contains($sym)
            price        = $d[2]
            changePct    = $d[3]
            changeAbs    = $d[4]
            open         = $d[5]
            high         = $d[6]
            low          = $d[7]
            volume       = $d[8]
            valueTraded  = $d[9]
            perfW        = $d[10]
            perf1M       = $d[11]
            perf3M       = $d[12]
            perfYTD      = $d[13]
            rsi          = $d[14]
            ema20        = $d[15]
            ema50        = $d[16]
            macd         = $d[17]
            macdSignal   = $d[18]
            recAll       = $d[19]
            recMA        = $d[20]
            recOther     = $d[21]
            marketCap    = $d[22]
            sector       = [string]$d[23]
            ema200       = $d[24]
            atr          = $d[25]
            bbUpper      = $d[26]
            bbLower      = $d[27]
            pivotS1      = $d[28]
            pivotR1      = $d[29]
            pivotR2      = $d[30]
            high1M       = $d[31]
            low1M        = $d[32]
            high3M       = $d[33]
            low3M        = $d[34]
            high52W      = $d[35]
            low52W       = $d[36]
            pe           = $d[37]
            pbv          = $d[38]
            tradePlan    = $plan
        }
        if ($sym -eq "SET" -or $sym -eq "SET50") {
            $indices[$sym] = $item
        } else {
            $stocks.Add($item)
        }
    }

    $result = [ordered]@{
        ok           = $true
        fetchedAt    = (Get-ThailandNow).ToString("yyyy-MM-dd HH:mm:ss")
        marketStatus = Get-SetMarketStatus
        indices      = $indices
        stocks       = $stocks
    }

    $Cache[$cacheKey] = @{ ts = $nowUtc; data = $result }
    return $result
}

function Fetch-YahooChartData([string]$yahooSym, [string]$Range, [string]$Interval) {
    $url = "https://query2.finance.yahoo.com/v8/finance/chart/${yahooSym}?interval=${Interval}&range=${Range}"
    $raw = Invoke-FetchString $url
    $json = $raw | ConvertFrom-Json
    $res = $json.chart.result[0]
    if (-not $res) { return $null }

    $meta = $res.meta
    $timestamps = $res.timestamp
    $quote = $res.indicators.quote[0]
    $points = New-Object System.Collections.ArrayList

    if ($timestamps) {
        for ($i = 0; $i -lt $timestamps.Count; $i++) {
            $c = $quote.close[$i]
            if ($null -eq $c) { continue }
            $dt = [DateTimeOffset]::FromUnixTimeSeconds([long]$timestamps[$i]).ToOffset([TimeSpan]::FromHours(7))
            [void]$points.Add([ordered]@{
                t = [long]$timestamps[$i]
                label = if ($Range -eq "1d") { $dt.ToString("HH:mm") } elseif ($Range -eq "5d") { $dt.ToString("dd/MM HH:mm") } else { $dt.ToString("dd/MM/yy") }
                o = $quote.open[$i]
                h = $quote.high[$i]
                l = $quote.low[$i]
                c = $c
                v = $quote.volume[$i]
            })
        }
    }
    return @{ meta = $meta; points = $points; interval = $Interval }
}

function Get-StockChart([string]$Symbol, [string]$Range, [string]$Interval) {
    $symClean = ($Symbol -replace '[^A-Za-z0-9\-\^]', '').ToUpper()
    if (-not $symClean) { throw "Missing symbol" }

    $validRanges = @{
        "1d"  = "5m"
        "5d"  = "15m"
        "1mo" = "1h"
        "3mo" = "1d"
        "6mo" = "1d"
    }
    if (-not $validRanges.ContainsKey($Range)) { $Range = "1d" }
    if (-not $Interval) { $Interval = $validRanges[$Range] }

    $cacheKey = "chart:${symClean}:${Range}:${Interval}"
    $ttl = if ($Range -eq "1d") { 15 } else { 60 }
    $nowUtc = [DateTime]::UtcNow
    if ($Cache.ContainsKey($cacheKey) -and ($nowUtc - $Cache[$cacheKey].ts).TotalSeconds -lt $ttl) {
        return $Cache[$cacheKey].data
    }

    $yahooSym = if ($symClean -eq "SET") { "%5ESET.BK" }
                elseif ($symClean -eq "SET50") { "%5ESET50.BK" }
                else { "${symClean}.BK" }

    $fetched = Fetch-YahooChartData $yahooSym $Range $Interval
    if ((-not $fetched -or $fetched.points.Count -lt 2) -and $Interval -eq "1d") {
        $fallback = Fetch-YahooChartData $yahooSym $Range "1h"
        if ($fallback -and $fallback.points.Count -ge 2) {
            $fetched = $fallback
        }
    }
    if (-not $fetched) { throw "No chart data for $symClean" }

    $meta = $fetched.meta
    $lastTrade = if ($meta.regularMarketTime) {
        [DateTimeOffset]::FromUnixTimeSeconds([long]$meta.regularMarketTime).ToOffset([TimeSpan]::FromHours(7)).ToString("dd/MM/yyyy HH:mm")
    } else { "" }

    $out = [ordered]@{
        ok        = $true
        symbol    = $symClean
        range     = $Range
        interval  = $fetched.interval
        price     = $meta.regularMarketPrice
        prevClose = $meta.chartPreviousClose
        dayHigh   = $meta.regularMarketDayHigh
        dayLow    = $meta.regularMarketDayLow
        lastTrade = $lastTrade
        points    = $fetched.points
    }
    $Cache[$cacheKey] = @{ ts = $nowUtc; data = $out }
    return $out
}

function Analyze-Headline([string]$title) {
    $posPattern = 'พุ่ง|บวก|นิวไฮ|ทะยาน|ดีด|รีบาวด์|ฟื้น|กำไรโต|กำไรพุ่ง|ปันผล|ซื้อสุทธิ|หนุน|อัพไซด์|เป้า|แกร่ง|เด่น|เร่ง|Uptick|Data Center|AI|เก็งกำไร|ขาขึ้น|แจ่ม|แรลลี่|All Time High'
    $negPattern = 'ร่วง|ลบ|ดิ่ง|เทขาย|กดดัน|ทรุด|ขาดทุน|ชะลอ|กังวล|ลดเป้า|หนี้เสีย|NPL|ถ่วง|รูด|ต่ำสุด|พักฐาน|อ่อนตัว|ขาลง|หดตัว|เสี่ยง'

    $posHits = ([regex]::Matches($title, $posPattern)).Count
    $negHits = ([regex]::Matches($title, $negPattern)).Count

    $sentiment = "neutral"
    $sentimentLabel = "ข่าวทั่วไป"
    if ($posHits -gt $negHits) {
        $sentiment = "positive"
        $sentimentLabel = "แรงหนุน / ปัจจัยบวก"
    } elseif ($negHits -gt $posHits) {
        $sentiment = "negative"
        $sentimentLabel = "แรงกดดัน / ปัจจัยลบ"
    }

    $tags = New-Object System.Collections.ArrayList
    if ($title -match 'งบ|กำไร|รายได้|ไตรมาส|ผลประกอบการ|Q1|Q2|Q3|Q4') { [void]$tags.Add("ผลประกอบการ") }
    if ($title -match 'ปันผล|XD|Yield|ESG|กองทุน|ต่างชาติ|Fund Flow|ซื้อสุทธิ|Rebalance|SET50') { [void]$tags.Add("ฟันด์โฟลว์/ปันผล") }
    if ($title -match 'AI|Data Center|ชิป|อิเล็ก|ส่งออก|เทคโนโลยี') { [void]$tags.Add("AI/อิเล็กฯ") }
    if ($title -match 'น้ำมัน|ก๊าซ|โรงกลั่น|ไฟฟ้า|พลังงาน|ค่าการกลั่น') { [void]$tags.Add("พลังงาน/น้ำมัน") }
    if ($title -match 'ท่องเที่ยว|ผู้โดยสาร|การบิน|โรงแรม|High Season|นักท่องเที่ยว') { [void]$tags.Add("ท่องเที่ยว/การบิน") }
    if ($title -match 'แบงก์|ธนาคาร|ดอกเบี้ย|เฟด|Fed|กนง\.|สินเชื่อ|NPL') { [void]$tags.Add("ดอกเบี้ย/แบงก์") }
    if ($title -match 'Uptick|Short|Cover|เทคนิค|แนวต้าน|แนวรับ|วอลุ่ม') { [void]$tags.Add("เทคนิค/Short Cover") }
    if ($title -match 'ค้าปลีก|กำลังซื้อ|มาตรการ|กระตุ้น|บริโภค') { [void]$tags.Add("ค้าปลีก/บริโภค") }
    if ($title -match 'เป้า|โบรก|แนะนำ|วิเคราะห์|อัพไซด์') { [void]$tags.Add("มุมมองโบรกฯ") }

    return @{
        sentiment = $sentiment
        sentimentLabel = $sentimentLabel
        tags = $tags
    }
}

function Parse-NewsXml([string]$xmlRaw, [string]$symbol) {
    $items = New-Object System.Collections.ArrayList
    try {
        [xml]$doc = $xmlRaw
        $nodes = $doc.rss.channel.item
        if (-not $nodes) { return $items }

        $parsed = New-Object System.Collections.ArrayList
        foreach ($n in $nodes) {
            $title = ([string]$n.title -replace '\s+', ' ').Trim()
            if ($title.Length -gt 180) { $title = $title.Substring(0, 177) + "..." }
            $link = [string]$n.link
            $pubRaw = [string]$n.pubDate
            $src = ""
            if ($n.source) {
                $src = if ($n.source.'#text') { [string]$n.source.'#text' } else { [string]$n.source }
            }
            $dt = [DateTimeOffset]::MinValue
            try { $dt = [DateTimeOffset]::Parse($pubRaw).ToOffset([TimeSpan]::FromHours(7)) } catch {}
            $analysis = Analyze-Headline $title
            [void]$parsed.Add([ordered]@{
                title          = $title
                link           = $link
                source         = $src
                pubTs          = $dt.ToUnixTimeSeconds()
                pubTime        = if ($dt -ne [DateTimeOffset]::MinValue) { $dt.ToString("dd/MM HH:mm") } else { $pubRaw }
                sentiment      = $analysis.sentiment
                sentimentLabel = $analysis.sentimentLabel
                tags           = $analysis.tags
            })
        }

        $sorted = $parsed | Sort-Object { $_.pubTs } -Descending
        $seen = @{}
        foreach ($it in $sorted) {
            $shortKey = ($it.title -replace '\s+-\s+[^-]+$', '').Trim()
            if ($shortKey.Length -gt 45) { $shortKey = $shortKey.Substring(0, 45) }
            if ($seen.ContainsKey($shortKey)) { continue }
            $seen[$shortKey] = $true
            [void]$items.Add($it)
            if ($items.Count -ge 10) { break }
        }
    } catch {}
    return $items
}

function Build-NewsSummary([string]$symClean, $items) {
    $safeItems = New-Object System.Collections.ArrayList
    if ($items) {
        foreach ($it in $items) { [void]$safeItems.Add($it) }
    }
    $allTags = @{}
    $posCount = 0
    $negCount = 0
    foreach ($it in $safeItems) {
        if ($it.sentiment -eq "positive") { $posCount++ }
        elseif ($it.sentiment -eq "negative") { $negCount++ }
        if ($it.tags) {
            foreach ($t in $it.tags) {
                if (-not $allTags.ContainsKey($t)) { $allTags[$t] = 0 }
                $allTags[$t]++
            }
        }
    }
    $topTags = New-Object System.Collections.ArrayList
    if ($allTags.Count -gt 0) {
        $sortedTags = $allTags.GetEnumerator() | Sort-Object Value -Descending | Select-Object -First 4
        foreach ($entry in $sortedTags) { [void]$topTags.Add([string]$entry.Key) }
    }
    return [ordered]@{
        ok       = $true
        symbol   = $symClean
        posCount = $posCount
        negCount = $negCount
        topTags  = $topTags
        items    = $safeItems
    }
}

function Get-StockNews([string]$Symbol) {
    $symClean = ($Symbol -replace '[^A-Za-z0-9\-_]', '').ToUpper()
    if (-not $symClean) { $symClean = "SET" }

    $cacheKey = "news:${symClean}"
    $nowUtc = [DateTime]::UtcNow
    if ($Cache.ContainsKey($cacheKey) -and ($nowUtc - $Cache[$cacheKey].ts).TotalSeconds -lt 120) {
        return $Cache[$cacheKey].data
    }

    $queryText = if ($symClean -eq "SET" -or $symClean -eq "SET50" -or $symClean -eq "SET_MARKET") {
        "หุ้นไทย SET SET50 บวก OR ร่วง OR แนวโน้ม"
    } elseif ($Set50Meta.Contains($symClean)) {
        $thName = $Set50Meta[$symClean].th
        "หุ้น $symClean OR `"$thName`" ราคา OR บวก OR กำไร OR แนวโน้ม"
    } else {
        "หุ้น $symClean ราคา OR บวก OR กำไร OR ข่าว"
    }

    $encoded = [System.Uri]::EscapeDataString($queryText)
    $url = "https://news.google.com/rss/search?q=${encoded}&hl=th&gl=TH&ceid=TH:th"
    $raw = Invoke-FetchString $url
    $items = Parse-NewsXml $raw $symClean
    $out = Build-NewsSummary $symClean $items
    $Cache[$cacheKey] = @{ ts = $nowUtc; data = $out }
    return $out
}

function Get-MoversReasons([string[]]$Symbols) {
    $clean = @()
    foreach ($s in $Symbols) {
        $u = ($s -replace '[^A-Za-z0-9\-]', '').ToUpper()
        if ($u) { $clean += $u }
    }
    $clean = $clean | Select-Object -Unique | Select-Object -First 8
    $results = [ordered]@{}
    $tasks = @{}

    foreach ($sym in $clean) {
        $cacheKey = "news:${sym}"
        $nowUtc = [DateTime]::UtcNow
        if ($Cache.ContainsKey($cacheKey) -and ($nowUtc - $Cache[$cacheKey].ts).TotalSeconds -lt 120) {
            $results[$sym] = $Cache[$cacheKey].data
        } else {
            $thName = if ($Set50Meta.Contains($sym)) { $Set50Meta[$sym].th } else { "" }
            $q = if ($thName) { "หุ้น $sym OR `"$thName`" ราคา OR บวก OR กำไร" } else { "หุ้น $sym ราคา OR บวก OR กำไร" }
            $url = "https://news.google.com/rss/search?q=$([System.Uri]::EscapeDataString($q))&hl=th&gl=TH&ceid=TH:th"
            $tasks[$sym] = $HttpClient.GetStringAsync($url)
        }
    }

    if ($tasks.Count -gt 0) {
        $taskArr = [System.Threading.Tasks.Task[]]@($tasks.Values)
        try { [System.Threading.Tasks.Task]::WhenAll($taskArr).Wait(10000) | Out-Null } catch {}
        foreach ($sym in $tasks.Keys) {
            $t = $tasks[$sym]
            if ($t.Status -eq [System.Threading.Tasks.TaskStatus]::RanToCompletion) {
                $items = Parse-NewsXml $t.Result $sym
                $entry = Build-NewsSummary $sym $items
                $Cache["news:${sym}"] = @{ ts = [DateTime]::UtcNow; data = $entry }
                $results[$sym] = $entry
            } else {
                $results[$sym] = @{ ok = $false; symbol = $sym; items = @(); topTags = @() }
            }
        }
    }

    return [ordered]@{ ok = $true; reasons = $results }
}

function Send-Response($ctx, [int]$statusCode, [string]$contentType, [byte[]]$bytes) {
    $resp = $ctx.Response
    $resp.StatusCode = $statusCode
    $resp.ContentType = $contentType
    $resp.Headers.Add("Access-Control-Allow-Origin", "*")
    $resp.Headers.Add("Cache-Control", "no-store, no-cache, must-revalidate")
    $resp.ContentLength64 = $bytes.Length
    $resp.OutputStream.Write($bytes, 0, $bytes.Length)
    $resp.OutputStream.Close()
}

function Send-Json($ctx, [int]$statusCode, $obj) {
    $json = $obj | ConvertTo-Json -Depth 8 -Compress
    $bytes = [System.Text.Encoding]::UTF8.GetBytes($json)
    Send-Response $ctx $statusCode "application/json; charset=utf-8" $bytes
}

$Listener = New-Object System.Net.HttpListener
$Prefix = "http://127.0.0.1:${Port}/"
$Listener.Prefixes.Add($Prefix)
$Listener.Start()

Write-Host "=================================================" -ForegroundColor Cyan
Write-Host "  Thai Stock Stealth Peek (SET50 Real-Time)" -ForegroundColor Green
Write-Host "  Server running at: $Prefix" -ForegroundColor Yellow
Write-Host "  Press Ctrl+C to stop" -ForegroundColor Gray
Write-Host "=================================================" -ForegroundColor Cyan

try {
    while ($Listener.IsListening) {
        $ctx = $Listener.GetContext()
        try {
            $req = $ctx.Request
            $path = $req.Url.AbsolutePath

            if ($path -eq "/api/market") {
                $extraRaw = $req.QueryString["extra"]
                $extraArr = if ($extraRaw) { $extraRaw.Split(",") } else { @() }
                $data = Get-MarketSnapshot $extraArr
                Send-Json $ctx 200 $data
                continue
            }
            if ($path -eq "/api/chart") {
                $sym = $req.QueryString["symbol"]
                $rng = $req.QueryString["range"]
                $itv = $req.QueryString["interval"]
                $data = Get-StockChart $sym $rng $itv
                Send-Json $ctx 200 $data
                continue
            }
            if ($path -eq "/api/news") {
                $sym = $req.QueryString["symbol"]
                $data = Get-StockNews $sym
                Send-Json $ctx 200 $data
                continue
            }
            if ($path -eq "/api/movers-reasons") {
                $symsRaw = $req.QueryString["symbols"]
                $symsArr = if ($symsRaw) { $symsRaw.Split(",") } else { @() }
                $data = Get-MoversReasons $symsArr
                Send-Json $ctx 200 $data
                continue
            }

            $rel = if ($path -eq "/" -or $path -eq "") { "index.html" } else { $path.TrimStart("/") }
            $rel = $rel -replace '\.\.', ''
            $filePath = Join-Path $RootDir $rel
            if (Test-Path $filePath -PathType Leaf) {
                $ext = [System.IO.Path]::GetExtension($filePath).ToLower()
                $mime = switch ($ext) {
                    ".html" { "text/html; charset=utf-8" }
                    ".css"  { "text/css; charset=utf-8" }
                    ".js"   { "application/javascript; charset=utf-8" }
                    ".json" { "application/json; charset=utf-8" }
                    default { "application/octet-stream" }
                }
                $bytes = [System.IO.File]::ReadAllBytes($filePath)
                Send-Response $ctx 200 $mime $bytes
            } else {
                Send-Json $ctx 404 @{ ok = $false; error = "Not Found: $path" }
            }
        } catch {
            try {
                Send-Json $ctx 500 @{ ok = $false; error = $_.Exception.Message }
            } catch {}
        }
    }
} finally {
    $Listener.Stop()
    $HttpClient.Dispose()
}
