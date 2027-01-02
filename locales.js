'use strict';

const messages = {
  th: {
    name: 'ไทย',
    title: 'เช็กค่าเช่าและค่าไฟ สคบ. (2568 / 2026)',
    appName: 'เช็กค่าเช่าและค่าไฟ สคบ. 2568',
    appSub: '3 หน่วยขึ้นไป · เพดาน 3 เดือน · ออกก่อนครบสัญญา 50% + แจ้ง 30 วัน · ค่าไฟตามจริง',
    skipToMain: 'ข้ามไปยังเครื่องคำนวณ',
    langLabel: 'ภาษา',
    offlineSave: 'เวอร์ชันออฟไลน์',
    offlineTitle: 'ดาวน์โหลดไฟล์ HTML ออฟไลน์แบบเดี่ยว',
    about: 'เกี่ยวกับ',
    close: 'ปิด',
    lawBadge: 'ประกาศ สคบ. พ.ศ. 2568 (บังคับใช้ 2026 · 3 หน่วยขึ้นไป · เงินประกัน+ล่วงหน้า ≤ 3 เดือน · ออกก่อนได้หลังอยู่ครบ 50% + แจ้ง 30 วัน)',
    msUpfront: 'แรกเข้า (฿)',
    msExcess: 'เกินเพดาน (฿)',
    msEarlyExit: 'อยู่ขั้นต่ำ',
    unitMonths: 'เดือน',
    unitDays: 'วัน',
    inputsHeading: 'ข้อมูลสัญญาเช่าและค่าไฟ (สคบ. 2568)',
    resetBtn: 'รีเซ็ต',
    presetStd5u: '5 หน่วย · ตามเกณฑ์',
    presetEdge3u: '3 หน่วย · ค่าไฟแพง',
    presetOverCap: 'เก็บเกิน 4 เดือน',
    presetExempt2u: '2 หน่วย · ยกเว้น',
    lblUnits: 'จำนวนห้องเช่าของผู้ให้เช่า (หน่วย)',
    hintUnits: 'จำนวนเต็ม 1–10,000 หน่วย (ตั้งแต่ 3 หน่วยขึ้นไปอยู่ใต้ประกาศ สคบ. 2568)',
    lblRent: 'ค่าเช่ารายเดือน (บาท / THB)',
    hintRent: '1.00–1,000,000.00 บาท ไม่ใส่ลูกน้ำ ทศนิยมไม่เกิน 2 ตำแหน่ง',
    lblDeposit: 'เงินประกัน (เดือน)',
    hintDeposit: '0.00–12.00 เดือน รวมกับค่าเช่าล่วงหน้าต้องไม่เกิน 3.00 เดือน',
    lblAdvance: 'ค่าเช่าล่วงหน้า (เดือน)',
    hintAdvance: '0.00–12.00 เดือน รวมกับเงินประกันต้องไม่เกิน 3.00 เดือน',
    lblLeaseTerm: 'ระยะเวลาสัญญาเช่า (เดือน)',
    hintLeaseTerm: '1–120 เดือน ใช้คำนวณเกณฑ์อยู่ครบ 50% เพื่อบอกเลิกสัญญาก่อนกำหนด',
    lblKwh: 'การใช้ไฟต่อเดือน (หน่วย / kWh)',
    hintKwh: '0–10,000 หน่วย (ใส่ 0 หากไม่ต้องการตรวจส่วนต่างค่าไฟ)',
    lblLandlordRate: 'ค่าไฟที่ผู้ให้เช่าเรียกเก็บ (฿/หน่วย)',
    hintLandlordRate: '0.00–50.00 บาท/หน่วย ห้ามเก็บเกินอัตรา กฟน./กฟภ.',
    lblOfficialRate: 'อัตราค่าไฟทางการ กฟน./กฟภ. (฿/หน่วย)',
    hintOfficialRate: '0.00–50.00 บาท/หน่วย (ค่าอ้างอิงเฉลี่ยปี 2026 ประมาณ 4.18 ฿/หน่วย)',
    saveToggle: 'บันทึกค่าไว้ในเบราว์เซอร์นี้',
    clearSaved: 'ล้างข้อมูลที่บันทึก',
    confirmClear: 'ยืนยันการล้าง?',
    cancelBtn: 'ยกเลิก',
    resultsHeading: 'ผลการตรวจสอบตามประกาศ สคบ. 2568',
    copyBtn: 'คัดลอก',
    csvBtn: 'ส่งออก CSV',
    shareBtn: 'แชร์',
    printBtn: 'พิมพ์ A4',
    kpiUpfront: 'ยอดเรียกเก็บแรกเข้ารวม',
    kpiExcess: 'ยอดเรียกเก็บเกินเพดาน 3 เดือน',
    kpiEarlyExit: 'เกณฑ์บอกเลิกก่อนกำหนด (50%)',
    kpiElecMarkup: 'ส่วนต่างค่าไฟเกินจริง / เดือน',
    breakdownHeading: 'รายละเอียดสิทธิ์ผู้เช่า เพดานเงินประกัน และค่าไฟ',
    rowCoverage: 'สถานะความคุ้มครอง สคบ. 2568 (≥ 3 หน่วย)',
    rowDepositAmt: 'เงินประกันที่เรียกเก็บ',
    rowAdvanceAmt: 'ค่าเช่าล่วงหน้าที่เรียกเก็บ',
    rowRequestedTotal: 'รวมเงินแรกเข้าที่เรียกเก็บ',
    rowCapTotal: 'เพดานสูงสุดตามกฎหมาย (3 เดือน)',
    rowExcessTotal: 'ส่วนที่เรียกเก็บเกินเพดาน',
    rowEarlyExitStay: 'ระยะเวลาอยู่ขั้นต่ำเพื่อบอกเลิกก่อนกำหนด (50%)',
    rowEarlyExitNotice: 'ระยะเวลาแจ้งเป็นหนังสือล่วงหน้า',
    rowRefundDays: 'กำหนดคืนเงินประกัน (ไม่มีความเสียหาย / มีการตรวจ)',
    rowLandlordElec: 'ค่าไฟที่ผู้ให้เช่าเรียกเก็บ / เดือน',
    rowOfficialElec: 'ค่าไฟอัตราทางการ กฟน./กฟภ. / เดือน',
    rowMonthlyMarkup: 'ส่วนต่างค่าไฟเกินจริง / เดือน',
    rowAnnualMarkup: 'ส่วนต่างค่าไฟเกินจริงสะสม / ปี',
    covCovered: 'อยู่ภายใต้ประกาศ สคบ. 2568 (ผู้ประกอบธุรกิจ ≥ 3 หน่วย)',
    covExempt: 'ได้รับการยกเว้น (< 3 หน่วย · ผู้ให้เช่ารายย่อย)',
    capExemptText: 'ไม่จำกัดตาม สคบ. (ยกเว้น < 3 หน่วย)',
    stCompliant: 'เป็นไปตามประกาศ สคบ. 2568 ทั้งเพดานเงินประกัน 3 เดือนและอัตราค่าไฟ',
    stOverCap: 'ผิดเกณฑ์ สคบ. 2568 — เงินประกันและค่าเช่าล่วงหน้ารวมเกินเพดาน 3 เดือน',
    stIllegalElec: 'ผิดเกณฑ์ สคบ. 2568 — ผู้ให้เช่าเรียกเก็บค่าไฟสูงกว่าอัตราทางการ',
    stBothIssues: 'ผิดเกณฑ์ สคบ. 2568 ทั้งเงินแรกเข้าเกิน 3 เดือน และเรียกเก็บค่าไฟเกินอัตราทางการ',
    stExempt: 'ผู้ให้เช่ารายย่อย (< 3 หน่วย) ไม่เข้าข่ายประกาศ สคบ. 2568 (ใช้ประมวลกฎหมายแพ่งและพาณิชย์)',
    sourcesHeading: 'ฐานกฎหมาย (พ.ศ. 2568 / 2026) และขอบเขตการใช้งาน',
    caveatText: 'คำนวณตามประกาศคณะกรรมการว่าด้วยสัญญา สคบ. พ.ศ. 2568 (มีผลตั้งแต่ 4 ก.ย. 2568 ถึงปี 2026) สำหรับผู้ให้เช่าที่พักอาศัยตั้งแต่ 3 หน่วยขึ้นไป ไม่รวมการคำนวณอัตราก้าวหน้า กฟน./กฟภ. อัตโนมัติ ทำงานแบบออฟไลน์ 100% ในเบราว์เซอร์',
    aboutBody: 'เครื่องมือตรวจสอบสัญญาเช่าที่พักอาศัยและค่าไฟตามประกาศ สคบ. พ.ศ. 2568 (2026) คำนวณแม่นยำระดับสตางค์แบบออฟไลน์ 100% ไม่ส่งข้อมูลออกนอกเครื่อง',
    browserUpdates: 'ตรวจสอบอัปเดตออนไลน์อัตโนมัติ',
    checkUpdate: 'ตรวจสอบอัปเดต',
    checking: 'กำลังตรวจสอบ…',
    latest: 'เป็นเวอร์ชันล่าสุดแล้ว',
    updated: 'มีอัปเดตพร้อมใช้งาน — รีโหลดเพื่อใช้งาน',
    updateFailed: 'ตรวจสอบอัปเดตไม่สำเร็จ',
    errInvalidInput: 'ข้อมูลไม่ถูกต้อง — กรุณากรอกตัวเลขที่ไม่ใส่ลูกน้ำและอยู่ในช่วงที่กำหนด',
    copied: 'คัดลอกสรุปไปยังคลิปบอร์ดแล้ว',
    shared: 'คัดลอกลิงก์แอปแล้ว',
    copyFailed: 'คลิปบอร์ดถูกบล็อก — ใช้กล่องคัดลอกด้านล่าง',
    csvDone: 'ส่งออกไฟล์ CSV แล้ว',
    manualCopyLabel: 'คลิปบอร์ดถูกบล็อก — กรุณาเลือกและคัดลอกข้อความด้านล่าง:',
    undoNotice: 'เปลี่ยนค่าข้อมูลแล้ว',
    undoBtn: 'เลิกทำ',
    conflictNotice: 'ข้อมูลที่บันทึกถูกอัปเดตจากแท็บอื่น',
    reloadLatest: 'โหลดข้อมูลล่าสุด',
    overwriteSaved: 'เก็บค่าปัจจุบันไว้',
    corruptNotice: 'ไม่สามารถอ่านข้อมูลที่บันทึกไว้ในเบราว์เซอร์ได้',
    recoverDefaults: 'กู้คืน',
    clearCorruptOnly: 'ล้างข้อมูลที่เสียหาย',
    resetInputsToo: 'ล้างและรีเซ็ตค่าเริ่มต้น',
    clearFailedNotice: 'ไม่สามารถล้างพื้นที่จัดเก็บของเบราว์เซอร์ได้',
    retryClear: 'ลองล้างอีกครั้ง'
  },
  en: {
    name: 'English',
    title: 'TH Rental Law & Utility (OCPB 2568 / 2026)',
    appName: 'TH Rental Law & Utility 2026',
    appSub: '3+ Units · 3-Mo Cap · 50% Early Exit + 30d Notice · No Utility Markup',
    skipToMain: 'Skip to calculator',
    langLabel: 'Language',
    offlineSave: 'Offline version',
    offlineTitle: 'Download standalone offline HTML',
    about: 'About',
    close: 'Close',
    lawBadge: 'Thailand OCPB B.E. 2568 (In Force 2026 · 3+ Units · Combined Deposit+Advance ≤ 3 Mo · Early Exit ≥ 50% Term + 30d Notice)',
    msUpfront: 'Upfront (THB)',
    msExcess: 'Excess (THB)',
    msEarlyExit: '50% Stay',
    unitMonths: 'mo',
    unitDays: 'days',
    inputsHeading: 'Lease & Electricity Parameters (OCPB 2568)',
    resetBtn: 'Reset',
    presetStd5u: '5 Units · OK',
    presetEdge3u: '3 Units · Markup',
    presetOverCap: '4-Mo Over Cap',
    presetExempt2u: '2 Units · Exempt',
    lblUnits: 'Landlord Residential Units',
    hintUnits: 'Integer 1–10,000 units (>= 3 units triggers OCPB B.E. 2568 rules).',
    lblRent: 'Monthly Rent (THB)',
    hintRent: '1.00–1,000,000.00 THB, ungrouped, up to 2 decimal places.',
    lblDeposit: 'Security Deposit (Months)',
    hintDeposit: '0.00–12.00 months; combined with advance rent must be <= 3.00 months.',
    lblAdvance: 'Advance Rent (Months)',
    hintAdvance: '0.00–12.00 months; combined with deposit must be <= 3.00 months.',
    lblLeaseTerm: 'Fixed Lease Term (Months)',
    hintLeaseTerm: '1–120 months; determines 50% minimum stay for early termination.',
    lblKwh: 'Monthly Electricity (kWh)',
    hintKwh: '0–10,000 kWh (enter 0 to skip electricity markup check).',
    lblLandlordRate: 'Landlord Rate (THB / kWh)',
    hintLandlordRate: '0.00–50.00 THB/kWh; OCPB bans markups over MEA/PEA rates.',
    lblOfficialRate: 'Official MEA/PEA Rate (THB / kWh)',
    hintOfficialRate: '0.00–50.00 THB/kWh (2026 average reference ~4.18 THB/kWh).',
    saveToggle: 'Save in this browser',
    clearSaved: 'Clear saved data',
    confirmClear: 'Confirm clear?',
    cancelBtn: 'Cancel',
    resultsHeading: 'OCPB B.E. 2568 Compliance Verdict',
    copyBtn: 'Copy',
    csvBtn: 'Export CSV',
    shareBtn: 'Share',
    printBtn: 'Print A4',
    kpiUpfront: 'Total Upfront Requested',
    kpiExcess: 'Excess Over 3-Mo Cap',
    kpiEarlyExit: 'Early Exit Threshold (50%)',
    kpiElecMarkup: 'Electricity Markup / mo',
    breakdownHeading: 'Itemized OCPB Rights, Deposit Cap & Utility Check',
    rowCoverage: 'OCPB B.E. 2568 Coverage (>= 3 Units)',
    rowDepositAmt: 'Security Deposit Requested',
    rowAdvanceAmt: 'Advance Rent Requested',
    rowRequestedTotal: 'Total Upfront Requested',
    rowCapTotal: 'Statutory 3-Month Combined Cap',
    rowExcessTotal: 'Amount Exceeding Legal Cap',
    rowEarlyExitStay: 'Minimum Stay for Early Exit (50% Term)',
    rowEarlyExitNotice: 'Required Written Notice Period',
    rowRefundDays: 'Deposit Refund Deadline (Clean / Inspection)',
    rowLandlordElec: 'Landlord Billed Electricity / mo',
    rowOfficialElec: 'Official MEA/PEA Electricity / mo',
    rowMonthlyMarkup: 'Monthly Electricity Overcharge',
    rowAnnualMarkup: 'Annualized Electricity Overcharge',
    covCovered: 'OCPB B.E. 2568 Covered (Business Landlord >= 3 Units)',
    covExempt: 'Exempt (< 3 Units · Private Landlord)',
    capExemptText: 'Uncapped under OCPB (Exempt < 3 units)',
    stCompliant: 'OCPB B.E. 2568 Compliant — within 3-month upfront cap with no utility markup.',
    stOverCap: 'OCPB Violation — combined deposit + advance rent exceeds 3-month statutory cap.',
    stIllegalElec: 'OCPB Violation — landlord electricity rate exceeds official MEA/PEA rate.',
    stBothIssues: 'OCPB Violations — exceeds 3-month upfront cap AND overcharges electricity.',
    stExempt: 'Private Landlord (< 3 units) — exempt from OCPB B.E. 2568; governed by Civil & Commercial Code.',
    sourcesHeading: 'Legal Basis (B.E. 2568 / 2026) & Scope Limits',
    caveatText: 'Applies Thailand OCPB Notification B.E. 2568 (effective 2025-09-04 through 2026) for residential landlords leasing 3+ units. Does not auto-compute MEA/PEA progressive slabs; enter your official average kWh rate. Runs 100% offline.',
    aboutBody: 'Offline Thailand OCPB B.E. 2568 residential rental law and utility markup checker. Executes locally in exact integer satang with zero network calls.',
    browserUpdates: 'Automatic online updates',
    checkUpdate: 'Check for updates',
    checking: 'Checking…',
    latest: 'Up to date.',
    updated: 'Update ready — reload to apply.',
    updateFailed: 'Update check failed.',
    errInvalidInput: 'Invalid input — enter ungrouped numbers within valid ranges (<= 2 decimal places).',
    copied: 'Summary copied to clipboard.',
    shared: 'Clean app URL copied.',
    copyFailed: 'Clipboard blocked — use manual copy box below.',
    csvDone: 'CSV exported.',
    manualCopyLabel: 'Clipboard blocked — select and copy the text below:',
    undoNotice: 'Inputs changed.',
    undoBtn: 'Undo',
    conflictNotice: 'Saved data was updated in another tab.',
    reloadLatest: 'Reload saved',
    overwriteSaved: 'Keep current',
    corruptNotice: 'Saved browser data could not be read.',
    recoverDefaults: 'Recover',
    clearCorruptOnly: 'Clear corrupt data',
    resetInputsToo: 'Clear & reset inputs',
    clearFailedNotice: 'Could not clear browser storage.',
    retryClear: 'Retry clear'
  },
  'zh-TW': {
    name: '繁體中文',
    title: '泰國租屋押金與水電費率檢核（OCPB 2568 / 2026）',
    appName: '泰國租屋法規與電費檢核 2026',
    appSub: '3 戶以上適用 · 押金+預付 ≤ 3 個月 · 租期 50%+30 日提前解約 · 禁加收電費',
    skipToMain: '跳至試算表',
    langLabel: '語言',
    offlineSave: '離線單檔版',
    offlineTitle: '下載獨立離線 HTML 檔案',
    about: '關於',
    close: '關閉',
    lawBadge: '泰國 OCPB B.E. 2568（2026 現行 · 3 戶以上 · 押金+預付 ≤ 3 個月 · 租期過半 50%＋30 日通知提前解約）',
    msUpfront: '首期 (THB)',
    msExcess: '超收 (THB)',
    msEarlyExit: '解約門檻',
    unitMonths: '個月',
    unitDays: '天',
    inputsHeading: '租約與電費參數（OCPB 2568）',
    resetBtn: '重設',
    presetStd5u: '5 戶 · 合規',
    presetEdge3u: '3 戶 · 電費加價',
    presetOverCap: '超收 4 個月',
    presetExempt2u: '2 戶 · 豁免',
    lblUnits: '房東出租總戶數（戶）',
    hintUnits: '整數 1–10,000 戶（滿 3 戶即受泰國 OCPB 2568 規範）。',
    lblRent: '月租金（泰銖 / THB）',
    hintRent: '1.00–1,000,000.00 THB，勿加千分位，最多 2 位小數。',
    lblDeposit: '押金月數（個月）',
    hintDeposit: '0.00–12.00 個月；與預付租金合計不得超過 3.00 個月。',
    lblAdvance: '預付租金月數（個月）',
    hintAdvance: '0.00–12.00 個月；與押金合計不得超過 3.00 個月。',
    lblLeaseTerm: '固定租期長度（個月）',
    hintLeaseTerm: '1–120 個月；用以計算住滿 50% 租期之提前解約門檻。',
    lblKwh: '每月用電度數（kWh）',
    hintKwh: '0–10,000 度（填 0 可略過電費加價檢核）。',
    lblLandlordRate: '房東收費電價（฿/度）',
    hintLandlordRate: '0.00–50.00 泰銖/度；OCPB 禁止高於官價加收。',
    lblOfficialRate: '官方 MEA/PEA 電價（฿/度）',
    hintOfficialRate: '0.00–50.00 泰銖/度（2026 平均參考約 4.18 ฿/度）。',
    saveToggle: '在此瀏覽器儲存設定',
    clearSaved: '清除已存資料',
    confirmClear: '確定清除？',
    cancelBtn: '取消',
    resultsHeading: 'OCPB B.E. 2568 合規檢核結果',
    copyBtn: '複製',
    csvBtn: '匯出 CSV',
    shareBtn: '分享',
    printBtn: '列印 A4',
    kpiUpfront: '首期實收總額',
    kpiExcess: '超收 3 個月上限金額',
    kpiEarlyExit: '提前解約門檻（50%）',
    kpiElecMarkup: '每月電費超收金額',
    breakdownHeading: '租客權益、押金上限與電費明細',
    rowCoverage: 'OCPB B.E. 2568 適用狀態（≥ 3 戶）',
    rowDepositAmt: '房東要求押金',
    rowAdvanceAmt: '房東要求預付租金',
    rowRequestedTotal: '首期合計要求金額',
    rowCapTotal: '法定合計上限（3 個月）',
    rowExcessTotal: '超過法定上限金額',
    rowEarlyExitStay: '提前解約最低住滿租期（50%）',
    rowEarlyExitNotice: '提前解約書面通知期限',
    rowRefundDays: '退還押金法定期限（無損壞 / 需查驗）',
    rowLandlordElec: '房東每月電費帳單',
    rowOfficialElec: '官方 MEA/PEA 每月電費',
    rowMonthlyMarkup: '每月電費超收差額',
    rowAnnualMarkup: '全年累計電費超收',
    covCovered: '受 OCPB B.E. 2568 保護（營業房東 ≥ 3 戶）',
    covExempt: '豁免適用（< 3 戶 · 個人房東）',
    capExemptText: '無 OCPB 上限（< 3 戶豁免）',
    stCompliant: '符合 OCPB B.E. 2568 — 押金預付合計未逾 3 個月且無電費加價。',
    stOverCap: '違反 OCPB 2568 — 押金與預付租金合計超過法定 3 個月上限。',
    stIllegalElec: '違反 OCPB 2568 — 房東電價高於官方 MEA/PEA 費率。',
    stBothIssues: '違反 OCPB 2568 — 同時超過 3 個月首期上限且違法加收電費。',
    stExempt: '個人房東（< 3 戶）不適用 OCPB B.E. 2568，回歸泰國民商法約定。',
    sourcesHeading: '2026 法規依據與適用範圍',
    caveatText: '依據泰國消保會 OCPB B.E. 2568 公告（2025-09-04 生效至 2026），適用於出租滿 3 戶之住宅租賃業者。不含 MEA/PEA 階梯度數自動拆算，請輸入帳單官方均價比對。全程於瀏覽器離線計算。',
    aboutBody: '離線泰國 OCPB B.E. 2568 租屋押金上限、租期過半提前解約與電費加價檢核工具。全程於本機以整數 satang 精確運算，不傳送任何網路資料。',
    browserUpdates: '線上自動檢查更新',
    checkUpdate: '檢查更新',
    checking: '檢查中…',
    latest: '已是最新版本。',
    updated: '更新已備妥，重新整理後生效。',
    updateFailed: '更新檢查失敗。',
    errInvalidInput: '輸入無效 — 請輸入不含千分位且在合法範圍內之數值（最多 2 位小數）。',
    copied: '已複製試算摘要。',
    shared: '已複製潔淨網址。',
    copyFailed: '剪貼簿遭阻擋 — 請使用下方手動複製區。',
    csvDone: '已匯出 CSV。',
    manualCopyLabel: '剪貼簿遭阻擋 — 請選取並複製下方文字：',
    undoNotice: '已變更輸入值。',
    undoBtn: '復原',
    conflictNotice: '其他分頁已更新已儲存資料。',
    reloadLatest: '載入最新儲存',
    overwriteSaved: '保留目前畫面',
    corruptNotice: '無法讀取瀏覽器中的已存資料。',
    recoverDefaults: '復原',
    clearCorruptOnly: '僅清除損毀資料',
    resetInputsToo: '清除並重設欄位',
    clearFailedNotice: '無法清除瀏覽器儲存空間。',
    retryClear: '重試清除'
  }
};

function matchLanguage(tag) {
  if (!tag) return null;
  const norm = String(tag).toLowerCase().replaceAll('_', '-');
  if (norm === 'zh-tw' || norm === 'zh-hk' || norm === 'zh-hant') return 'zh-TW';
  const [base] = norm.split('-');
  if (base === 'th') return 'th';
  if (base === 'en') return 'en';
  if (base === 'zh') return 'zh-TW';
  return null;
}

function detectLanguage(preferences, language) {
  const list = Array.isArray(preferences) && preferences.length ? preferences : [language];
  for (const tag of list) {
    const matched = matchLanguage(tag);
    if (matched) return matched;
  }
  return 'th';
}


/* taione-brand-footer */
;(function(){
  var _b = {"en":{"author":"TaiOne sounds like Taiwan. If these little tools make your day a bit easier, I hope they’ll bring Taiwan a little closer to your heart.","moreApps":"More apps by TaiOne ↗","feedback":"Report issue / suggestion / wish"},"zh-TW":{"author":"TaiOne，諧音「臺灣」。希望你喜歡這些小工具，也因此多喜歡臺灣一點。","moreApps":"查看 TaiOne 的其他應用程式 ↗","feedback":"回報問題／建議／敲碗"},"zh-CN":{"author":"TaiOne，谐音“台湾”。希望你喜欢这些小工具，也因此多喜欢台湾一点。","moreApps":"查看 TaiOne 的其他应用 ↗","feedback":"反馈问题／建议／许愿"},"ja":{"author":"TaiOne は「台湾」と響きが似ています。この小さなツールを気に入って、台湾のことも少し好きになってくれたらうれしいです。","moreApps":"TaiOne の他のアプリを見る ↗","feedback":"不具合報告・ご提案・リクエスト"},"ko":{"author":"TaiOne은 대만의 영어 이름인 Taiwan과 발음이 비슷해요. 이 작은 도구들이 마음에 드셨다면 대만도 조금 더 좋아해 주시면 좋겠어요.","moreApps":"TaiOne의 다른 앱 보기 ↗","feedback":"문제 신고 / 제안 / 새 앱 요청"},"es":{"author":"TaiOne suena a Taiwán. Si te gustan estas pequeñas herramientas, espero que también le tomes un poco más de cariño a Taiwán.","moreApps":"Más apps de TaiOne ↗","feedback":"Reportar problema / sugerencia / idea"},"pt":{"author":"TaiOne soa como Taiwan. Se você gostar destas pequenas ferramentas, espero que goste um pouquinho mais de Taiwan também.","moreApps":"Mais apps de TaiOne ↗","feedback":"Relatar problema / sugestão / ideia"},"fr":{"author":"TaiOne se prononce presque comme Taïwan. Si ces petits outils vous plaisent, j’espère qu’ils vous feront aimer Taïwan un peu plus.","moreApps":"Plus d’apps de TaiOne ↗","feedback":"Signaler un bug / suggestion / idée"},"de":{"author":"TaiOne klingt wie Taiwan. Wenn dir diese kleinen Helfer gefallen, hoffe ich, dass dir auch Taiwan ein wenig mehr ans Herz wächst.","moreApps":"Weitere Apps von TaiOne ↗","feedback":"Problem melden / Vorschlag / Wunsch"},"it":{"author":"TaiOne suona come Taiwan. Se questi piccoli strumenti ti piacciono, spero che ti facciano amare un po’ di più anche Taiwan.","moreApps":"Altre app di TaiOne ↗","feedback":"Segnala problema / suggerimento / idea"},"ru":{"author":"TaiOne созвучно слову «Тайвань». Надеюсь, если вам понравятся эти маленькие инструменты, Тайвань тоже станет вам чуточку ближе.","moreApps":"Другие приложения TaiOne ↗","feedback":"Сообщить о проблеме / идея / пожелание"},"tr":{"author":"TaiOne, Tayvan gibi okunuyor. Umarım bu küçük araçları beğenir ve Tayvan’ı da biraz daha seversiniz.","moreApps":"TaiOne’un diğer uygulamaları ↗","feedback":"Sorun bildir / öneri / yeni uygulama isteği"},"ar":{"author":"يُشبه نطق TaiOne اسم تايوان. إذا أعجبتك هذه الأدوات الصغيرة، فأتمنى أن تحبّ تايوان أكثر قليلًا أيضًا.","moreApps":"المزيد من تطبيقات TaiOne ↗","feedback":"الإبلاغ عن مشكلة / اقتراح / أمنية"},"hi":{"author":"TaiOne सुनने में ताइवान जैसा लगता है। उम्मीद है कि अगर आपको ये छोटे-छोटे टूल पसंद आएँ, तो ताइवान भी थोड़ा और प्यारा लगेगा।","moreApps":"TaiOne के अन्य ऐप ↗","feedback":"समस्या रिपोर्ट / सुझाव / नए ऐप का अनुरोध"},"bn":{"author":"TaiOne নামটি শুনতে তাইওয়ানের মতো। আশা করি এই ছোট ছোট টুলগুলো আপনার ভালো লাগলে তাইওয়ানকেও আরেকটু বেশি ভালো লাগবে।","moreApps":"TaiOne-এর অন্যান্য অ্যাপ ↗","feedback":"সমস্যা জানান / পরামর্শ / নতুন অ্যাপের অনুরোধ"},"id":{"author":"TaiOne terdengar seperti Taiwan. Jika Anda menyukai alat-alat kecil ini, semoga Anda juga makin menyukai Taiwan.","moreApps":"Aplikasi TaiOne lainnya ↗","feedback":"Laporkan masalah / saran / ide aplikasi"},"vi":{"author":"TaiOne nghe gần giống Taiwan, tên tiếng Anh của Đài Loan. Nếu bạn thích những công cụ nhỏ này, hy vọng bạn cũng sẽ yêu Đài Loan thêm một chút.","moreApps":"Ứng dụng khác của TaiOne ↗","feedback":"Báo lỗi / góp ý / đề xuất ứng dụng"},"th":{"author":"TaiOne ออกเสียงคล้ายกับคำว่าไต้หวัน ถ้าคุณชอบเครื่องมือเล็ก ๆ เหล่านี้ ก็หวังว่าคุณจะชอบไต้หวันมากขึ้นอีกนิดด้วย","moreApps":"แอปอื่น ๆ ของ TaiOne ↗","feedback":"แจ้งปัญหา / ข้อเสนอแนะ / ขอแอปใหม่"}};
  if (typeof messages === 'object' && messages) {
    for (var _k in messages) {
      if (!Object.prototype.hasOwnProperty.call(messages, _k)) continue;
      var _src = _b[_k] || _b[_k.split('-')[0]] || _b.en;
      var _o = messages[_k];
      if (!_o || typeof _o !== 'object') continue;
      var _add = {};
      if (!_o.author) _add.author = _src.author;
      if (!_o.moreApps) _add.moreApps = _src.moreApps;
      if (!_o.feedback) _add.feedback = _src.feedback;
      if (Object.keys(_add).length) {
        if (Object.isExtensible(_o)) Object.assign(_o, _add);
        else if (Object.isExtensible(messages)) messages[_k] = Object.freeze(Object.assign({}, _o, _add));
      }
    }
  }
})();


/* taione-share-result-i18n */
;(function(){
  var _sr = {"en":{"shareResult":"Share Result","shareCopied":"Result & link copied"},"en-AU":{"shareResult":"Share Result","shareCopied":"Result & link copied"},"en-CA":{"shareResult":"Share Result","shareCopied":"Result & link copied"},"en-GB":{"shareResult":"Share Result","shareCopied":"Result & link copied"},"en-NZ":{"shareResult":"Share Result","shareCopied":"Result & link copied"},"en-SG":{"shareResult":"Share Result","shareCopied":"Result & link copied"},"en-US":{"shareResult":"Share Result","shareCopied":"Result & link copied"},"zh-TW":{"shareResult":"分享結果","shareCopied":"已複製試算結果與連結"},"zh-HK":{"shareResult":"分享結果","shareCopied":"已複製試算結果與連結"},"zh-CN":{"shareResult":"分享结果","shareCopied":"已复制试算结果与链接"},"ja":{"shareResult":"結果を共有","shareCopied":"試算結果とリンクをコピーしました"},"ko":{"shareResult":"결과 공유","shareCopied":"계산 결과와 링크를 복사했습니다"},"de":{"shareResult":"Ergebnis teilen","shareCopied":"Ergebnis & Link kopiert"},"de-AT":{"shareResult":"Ergebnis teilen","shareCopied":"Ergebnis & Link kopiert"},"de-CH":{"shareResult":"Ergebnis teilen","shareCopied":"Ergebnis & Link kopiert"},"fr":{"shareResult":"Partager le résultat","shareCopied":"Résultat et lien copiés"},"fr-BE":{"shareResult":"Partager le résultat","shareCopied":"Résultat et lien copiés"},"fr-CA":{"shareResult":"Partager le résultat","shareCopied":"Résultat et lien copiés"},"fr-CH":{"shareResult":"Partager le résultat","shareCopied":"Résultat et lien copiés"},"es":{"shareResult":"Compartir resultado","shareCopied":"Resultado y enlace copiados"},"es-MX":{"shareResult":"Compartir resultado","shareCopied":"Resultado y enlace copiados"},"pt":{"shareResult":"Partilhar resultado","shareCopied":"Resultado e link copiados"},"pt-BR":{"shareResult":"Compartilhar resultado","shareCopied":"Resultado e link copiados"},"it":{"shareResult":"Condividi risultato","shareCopied":"Risultato e link copiati"},"nl":{"shareResult":"Resultaat delen","shareCopied":"Resultaat en link gekopieerd"},"nl-BE":{"shareResult":"Resultaat delen","shareCopied":"Resultaat en link gekopieerd"},"sv":{"shareResult":"Dela resultat","shareCopied":"Resultat och länk kopierade"},"da":{"shareResult":"Del resultat","shareCopied":"Resultat og link kopieret"},"nb":{"shareResult":"Del resultat","shareCopied":"Resultat og lenke kopiert"},"no":{"shareResult":"Del resultat","shareCopied":"Resultat og lenke kopiert"},"pl":{"shareResult":"Udostępnij wynik","shareCopied":"Skopiowano wynik i link"},"ar":{"shareResult":"مشاركة النتيجة","shareCopied":"تم نسخ النتيجة والرابط"},"hi":{"shareResult":"परिणाम साझा करें","shareCopied":"परिणाम और लिंक कॉपी किए गए"},"id":{"shareResult":"Bagikan Hasil","shareCopied":"Hasil & tautan disalin"},"ms":{"shareResult":"Kongsi Hasil","shareCopied":"Hasil & pautan disalin"},"th":{"shareResult":"แชร์ผลลัพธ์","shareCopied":"คัดลอกผลลัพธ์และลิงก์แล้ว"},"vi":{"shareResult":"Chia sẻ kết quả","shareCopied":"Đã sao chép kết quả và liên kết"},"fil":{"shareResult":"Ibahagi ang Resulta","shareCopied":"Nakopya ang resulta at link"},"tl":{"shareResult":"Ibahagi ang Resulta","shareCopied":"Nakopya ang resulta at link"},"ru":{"shareResult":"Поделиться","shareCopied":"Результат и ссылка скопированы"},"tr":{"shareResult":"Sonucu Paylaş","shareCopied":"Sonuç ve bağlantı kopyalandı"},"bn":{"shareResult":"ফলাফল শেয়ার করুন","shareCopied":"ফলাফল ও লিঙ্ক কপি হয়েছে"}};
  if (typeof messages === 'object' && messages) {
    for (var _k in messages) {
      if (!Object.prototype.hasOwnProperty.call(messages, _k)) continue;
      var _src = _sr[_k] || _sr[_k.split('-')[0]] || _sr.en;
      var _o = messages[_k];
      if (!_o || typeof _o !== 'object') continue;
      var _add = {};
      if (!_o.shareResult) _add.shareResult = _src.shareResult;
      if (!_o.shareCopied) _add.shareCopied = _src.shareCopied;
      if (Object.keys(_add).length) {
        if (Object.isExtensible(_o)) Object.assign(_o, _add);
        else if (Object.isExtensible(messages)) messages[_k] = Object.freeze(Object.assign({}, _o, _add));
      }
    }
  }
})();

if (typeof module !== 'undefined') {
  module.exports = { messages, matchLanguage, detectLanguage };
}
