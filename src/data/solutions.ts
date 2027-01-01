// JDE 解決方案：內容整理自《JDE 全方位解決方案總覽》簡報
// 每一項會自動產生一頁：/products/jde/<slug>/
export interface Solution {
  slug: string;
  name: string;
  head: string; // 頁面主標語
  short: string; // 一句話說明（列表與 SEO 描述）
  who: string; // 主要使用部門
  pain: string; // 現在的困擾
  gain: string; // 得到什麼
  when: string; // 什麼情況建議先做
  metric: string; // 用什麼指標看成效
  features: { t: string; d: string }[];
  images: { src: string; alt: string; w: number; h: number }[];
  steps?: { t: string; d: string }[]; // 沒有畫面的方案，用步驟說明
  confirm: string; // 評估時一起確認的事
  source?: string;
}

const img = (file: string, alt: string, w: number, h: number) => ({ src: `/images/solutions/${file}.webp`, alt, w, h });

export const solutions: Solution[] = [
  {
    slug: 'invoice-match',
    name: 'JDE 智能發票比對',
    head: '發票自動對上採購單與收貨紀錄',
    short: 'AI 辨識發票內容，自動對上 JDE 採購單與收貨紀錄，財務核對後按一鍵建立憑單。',
    who: '財務、採購',
    pain: '逐筆翻單核對發票，月底塞車',
    gain: '看結果、按確認',
    when: '發票量大，月底塞車',
    metric: '每張發票處理分鐘數',
    features: [
      { t: '自動辨識', d: 'OCR 擷取單號、品項、數量與金額。' },
      { t: 'AI 說明理由', d: '列出配對評分、理由與差額，不是只給一個答案。' },
      { t: '人員確認入帳', d: '財務核對原件後按一鍵，建立 JDE 憑單。AI 不會自行入帳。' },
    ],
    images: [img('invoice-match', '智能發票比對畫面：左側為發票原件，右側為 AI 配對結果、評分與差額', 1147, 558)],
    confirm: 'AI 模型的部署位置、發票資料是否離開公司，以及憑單建立的權限對應。',
  },
  {
    slug: 'bi-dashboard',
    name: 'JDE BI 儀表板',
    head: '看到數字有疑問，直接點到原始交易',
    short: 'JDE 原生建構的 BI 儀表板，從占比圖一路往下鑽到單號，不用另買 BI 工具。',
    who: '各級主管',
    pain: '等報表，數字有疑問還要回頭再查',
    gain: '隨時掌握數字',
    when: '主管總在等報表',
    metric: '每月臨時報表件數',
    features: [
      { t: '一路往下鑽', d: '從占比圖一路點到單號，當場看到數字怎麼來的。' },
      { t: '不用另買 BI 工具', d: 'JDE 原生建構，少維護一套系統。' },
      { t: '會議上直接回答', d: '切換維度與期間，需要時匯出 Excel。' },
    ],
    images: [img('bi-dashboard', 'BI 儀表板畫面：從顏色、倉庫一路下鑽到品項明細與金額', 1625, 449)],
    confirm: '報表涵蓋的模組與權限、停機時段，以及日後升版的影響。',
  },
  {
    slug: 'workflow',
    name: 'JDE 工作流簽核',
    head: '單據自己找到簽核人，卡住了會往上通知',
    short: '單據自動派送給簽核人，支援會簽、逐級簽核、逾期升級與代理授權，進度隨時查得到。',
    who: '各級主管',
    pain: '單據卡關，要一個一個催簽',
    gain: '隨時掌握進度',
    when: '單據常卡在簽核',
    metric: '平均簽核天數',
    features: [
      { t: '會簽與階層', d: '可平行會簽，也可逐級往上簽。' },
      { t: '逾期升級', d: '超過時限，自動往上一層送。' },
      { t: '代理授權', d: '主管出差，由代理人接手。' },
      { t: '進度追蹤', d: '單子在誰手上，隨時查得到。' },
    ],
    images: [img('workflow', '工作流設計畫面：以節點與箭頭設定開始、簽核、核准、退回與通知', 1019, 562)],
    confirm: '第一條要上線的流程、簽核層級與代理規則。',
  },
  {
    slug: 'mobile-app',
    name: 'JDE 手機 App',
    head: '現場掃一下，JDE 庫存就更新',
    short: '倉儲與生產現場用手機掃碼收貨、盤點與報工，支援離線作業，與 JDE 雙向同步。',
    who: '倉儲、生產',
    pain: '紙本抄寫，事後補登',
    gain: '庫存即時同步',
    when: '帳上與實際庫存對不起來',
    metric: '庫存準確率、補登筆數',
    features: [
      { t: '掃碼代替手抄', d: '支援條碼、QR Code 與 RFID，減少抄錯。' },
      { t: '沒有訊號也能作業', d: '支援離線作業，連線時與 JDE 雙向同步。' },
      { t: '看圖點貨', d: '採購單明細附品項圖片，新人也能上手。' },
      { t: '現場拍照存證', d: '破損直接拍照，附在該筆交易上。' },
    ],
    images: [
      img('mobile-app-home', '手機 App 首頁：AI 助手、採購收貨、工單入庫與庫存查詢等功能卡片', 362, 765),
      img('mobile-app-receiving', '手機 App 採購單明細：品項圖片、訂貨數量與未結數量', 356, 752),
    ],
    confirm: '現場裝置與網路環境，以及手機 App 的登入驗證方式。',
  },
  {
    slug: 'ai-agent',
    name: 'JDE AI 代理人',
    head: '不必記程式代號，用說的就能使用 JDE',
    short: '用一句話查詢單據、輸入交易、分析趨勢；使用者按下確認後，AI 代理人才會執行。',
    who: '業務、客服、主管',
    pain: '重打訂單，代查進度',
    gain: '用問的就能查單',
    when: '主管總在等報表，或客服常要代查進度',
    metric: '每月臨時報表件數',
    features: [
      { t: '查詢：「幫我查客戶 4242 的銷售單」', d: '即時檢索最新單據與執行狀態，不必找人代查。' },
      { t: '輸入：一份客戶訂單的 PDF 或圖片', d: '辨識欄位並整理成 JDE 交易，省下重新打單。' },
      { t: '分析：「分析今年的銷售趨勢」', d: '產出圖表、結論與建議，並附上原始明細，可以回頭核對。' },
    ],
    images: [img('ai-agent', 'AI 代理人對話畫面：使用者用一句話提出庫存調撥，AI 整理欄位後等待確認執行', 364, 769)],
    confirm: '模型部署位置、資料是否離開公司，以及哪些交易開放由 AI 代為整理。',
  },
  {
    slug: 'property-leasing',
    name: 'JDE 房地產租務可視化',
    head: '商場與物業的每個櫃位，一張圖看清楚',
    short: '用樓層圖管理商場、商辦與物業的出租狀態、租約、帳單與收益，資料與 JDE 連動。',
    who: '招商、營運',
    pain: '櫃位與租約散在各處',
    gain: '一張圖看清楚',
    when: '有商場或物業出租',
    metric: '空置率、平均空櫃天數',
    features: [
      { t: '看狀態', d: '顏色標示已出租、快到期與空置。' },
      { t: '調櫃位', d: '畫線分割或合併，面積跟著更新。' },
      { t: '收租金', d: '週期帳單自動產生，押金可查。' },
      { t: '比收益', d: '按公司、大樓與租戶分析。' },
    ],
    images: [img('property-leasing', '房地產租務可視化畫面：以立體樓層圖顯示各櫃位的出租狀態', 1896, 1006)],
    confirm: '本方案透過 Orchestrator 讀寫 JDE，需先確認 Tools Release 版本與 AIS Server 現況。',
  },
  {
    slug: 'sso-mfa',
    name: 'JDE SSO／MFA 登入安全',
    head: '登入 JDE，不再只靠一組密碼',
    short: '以 Datawiza 搭配 Cisco Duo 或 Microsoft Entra ID，瀏覽器登入 JDE 前先確認是本人，不需修改 JDE 程式碼。',
    who: 'IT、資安',
    pain: 'JDE 自成一組帳密',
    gain: '納入公司資安政策',
    when: '客戶或稽核要求 MFA',
    metric: 'JDE 帳號的 MFA 涵蓋率',
    features: [
      { t: '不改 JDE 程式碼', d: '在瀏覽器登入前加上 SSO 與 MFA，角色與資料權限維持原設定。' },
      { t: '回應新版資安指引', d: '上市上櫃公司資安指引把核心系統的多因子鑑別列為評估項目。' },
      { t: '先說清楚範圍', d: '涵蓋瀏覽器登入；直連須封鎖，手機 App 與系統介接的驗證需另行設計。' },
    ],
    images: [],
    steps: [
      { t: '用公司帳號登入', d: '員工少記一組 JDE 密碼' },
      { t: '在手機上確認', d: '密碼外流，仍需要本人的手機' },
      { t: '直接進入 JDE', d: '角色與資料權限維持原設定' },
    ],
    confirm: '手機 App 與系統介接的驗證方式、停機時段與支援窗口。',
    source: '資料來源：《上市上櫃公司資通安全管控指引》修正條文對照表（2026 年 11 月）',
  },
];

export const journey = [
  { t: '手機 App', d: '到貨掃碼，JDE 庫存更新' },
  { t: '發票比對', d: '發票對上採購單與收貨紀錄' },
  { t: '工作流', d: '金額有差異，送主管簽核' },
  { t: 'BI 儀表板', d: '主管查看本月應付與供應商' },
  { t: 'AI 代理人', d: '追問：這家供應商為何變多？' },
];

export const itTopics = [
  { t: '資料', how: '交易與主檔留在 JDE', check: '各模組的讀寫方式與權限對應' },
  { t: '介接', how: '房地產模組透過 Orchestrator 讀寫', check: 'Tools Release 版本、AIS Server 現況' },
  { t: '登入安全', how: '瀏覽器登入前加上 SSO 與 MFA', check: '手機 App 與系統介接的驗證方式' },
  { t: 'AI 資料', how: '分析結論附原始明細，可回頭核對', check: '模型部署位置、資料是否離開公司' },
  { t: '維運', how: '儀表板為 JDE 原生，SSO 不改程式碼', check: '停機時段、升版影響與支援窗口' },
];

export const rollout = [
  { t: '現況評估', d: '訪談部門與 IT，盤點 JDE 版本、介接與帳號。', get: '導入順序與範圍建議' },
  { t: '概念驗證 POC', d: '選一項方案，在測試環境用真實情境驗證。', get: '實測結果與正式報價' },
  { t: '上線與教育訓練', d: '設定權限與流程，新舊並行一段時間。', get: '可用的系統與操作手冊' },
  { t: '量測與擴大', d: '比較導入前後指標，再決定下一項。', get: '成效報告與下一步建議' },
];

export const JDE_ASSESSMENT = 'JDE 現況評估';
