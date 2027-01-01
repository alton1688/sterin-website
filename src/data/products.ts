// 代理產品：內容整理自 https://sites.google.com/view/sterin 代理產品頁
// 有 detail 的產品會自動產生一頁：/products/<slug>/
export interface ProductDetail {
  head: string;
  intro: string;
  site?: string; // 原廠官網
  capTitle: string;
  caps: { t: string; d: string }[];
  plans?: { name: string; price: string; fit: string; items: string[] }[];
  plansNote?: string;
  lists?: { t: string; d: string }[]; // 補充資訊
  cases?: { n: string; d: string }[];
  services: { t: string; d: string }[]; // 史特林交付項目
  pair: { slug: string; t: string; d: string }; // 搭配產品
}
export interface Product {
  slug: string;
  group: '資安類' | '應用類';
  name: string;
  vendor: string;
  category: string;
  what: string;
  useCases: string[];
  service: string; // 對應的服務 slug
  detail?: ProductDetail;
}

export const productGroups = [
  { name: '資安類' as const, d: '零信任身分驗證與 AI Agent 存取防護，守護員工帳號、舊版內部系統與 AI 代理人的權限邊界。' },
  { name: '應用類' as const, d: '無程式碼系統整合、流程自動化與雲端資料中樞，打通 ERP、CRM 與各處的資料孤島。' },
];

export const products: Product[] = [
  {
    slug: 'cisco-duo',
    group: '資安類',
    name: 'Cisco Duo',
    vendor: 'Cisco',
    category: '防釣魚 MFA 與零信任 IAM',
    what: '為 VPN、雲端服務與內部系統加上防釣魚多因素驗證、無密碼登入、SSO 與裝置信任，是零信任架構的起點。',
    useCases: ['Cisco VPN（ASA）登入加上 MFA', 'Microsoft 365、Google Workspace 登入保護', '遠端與外包人員存取控管'],
    service: 'zero-trust-security',
    detail: {
      head: '防釣魚 MFA 與企業級零信任身分安全',
      intro: 'Duo 以安全為核心打造身分與存取管理（IAM）平台，無須額外硬體，即可實現防釣魚 MFA、無密碼登入、裝置信任、身分威脅偵測與 AI 代理人身分治理。',
      site: 'https://duo.com/',
      capTitle: '四大核心防護能力',
      caps: [
        { t: '防釣魚 MFA 與無密碼登入', d: '端對端防釣魚多因素驗證、無密碼登入、SSO 與 Duo Passport，降低帳號遭竊風險與 IT 重設密碼的負擔。' },
        { t: '裝置信任與免 VPN 存取', d: '透過 Trusted Endpoints 檢查裝置健康與端點防護狀態，只有合規裝置能存取內部資源。' },
        { t: 'Cisco Identity Intelligence', d: '整合身分態勢管理（ISPM）、身分威脅偵測（ITDR）、會話劫持防護、風險基礎驗證與 Active Directory 防護。' },
        { t: 'Agentic IAM 身分治理', d: '把零信任身分驗證與最小權限原則，延伸到員工與 AI Agent 協作的環境。' },
      ],
      plans: [
        { name: 'Duo Free', price: '$0', fit: '10 人以下微型團隊試用', items: ['最多 10 位使用者', '基礎多因素驗證（MFA）', '免費 Duo Mobile App'] },
        { name: 'Duo Essentials', price: '$3', fit: '中小企業導入首選', items: ['防釣魚 MFA 與完整無密碼登入', 'Duo Directory 與 SSO 單一登入', 'Trusted Endpoints 裝置信任', '不限串接應用程式數量'] },
        { name: 'Duo Advantage', price: '$6', fit: '威脅偵測與 AD 防護', items: ['含 Essentials 全部功能', 'Cisco Identity Intelligence', 'Active Directory 與會話劫持防護', 'Duo Passport 與風險基礎驗證'] },
        { name: 'Duo Premier', price: '$9', fit: '完整零信任與免 VPN', items: ['含 Advantage 全部功能', '免 VPN 存取內部資源', '完整端點防護狀態驗證', 'Agentic AI 治理功能'] },
      ],
      plansNote: '以上為 Cisco Duo 原廠公開的美金牌價（每人每月），實際以原廠最新公告為準。我們會依人數與導入範圍提供台灣在地授權與專案報價。',
      services: [
        { t: '既有帳號整合規劃', d: '串接 Microsoft 365／Entra ID、Google Workspace、地端 Active Directory、VPN 與常見 SaaS。' },
        { t: '條件式存取政策設計', d: '依部門、國家地區與裝置信任狀態設定差異化驗證規則，兼顧安全與便利。' },
        { t: '全體員工導入訓練', d: '提供繁體中文註冊圖文指南與 IT 維運交接，減少上線阻力。' },
        { t: 'ISO 27001:2022 稽核對應', d: '產出身分驗證與存取控制的合規紀錄，對應國際資安與客戶稽核要求。' },
      ],
      pair: { slug: 'datawiza', t: '舊 ERP 不能改程式碼，也想接 Cisco Duo？', d: '搭配 Datawiza Access Proxy，不必修改舊系統程式碼，就能把登入流量導向 Cisco Duo 驗證。' },
    },
  },
  {
    slug: 'datawiza',
    group: '資安類',
    name: 'Datawiza',
    vendor: 'Datawiza',
    category: '免改程式 SSO／MFA 與 AI Agent 閘道',
    what: '不需修改舊系統程式碼，就能為 ERP、IIS 與客製 Web 系統加上 SSO 與 MFA，並以 Agent Gateway 控管 AI 代理人的操作權限。',
    useCases: ['自建或老舊 Web 系統加上 MFA', '整合 Microsoft Entra ID、Okta 等身分平台', '控管 AI Agent 可以呼叫的工具與資料'],
    service: 'zero-trust-security',
    detail: {
      head: '免改程式加裝 SSO／MFA 與 AI Agent 存取閘道',
      intro: '專為保護企業 Web 應用程式（舊版 ERP、IIS、客製系統、客戶入口）與 AI Agent（MCP／API）而設計。透過輕量級 Access Proxy 與 Agent Gateway，不改動原系統程式碼，就能落實零信任存取與 AI 權限稽核。',
      site: 'https://www.datawiza.com/',
      capTitle: '三大核心防護場景',
      caps: [
        { t: '防禦 AI 驅動攻擊與零日漏洞', d: 'Access Proxy 在流量到達系統前完成身分驗證與政策檢查，阻擋匿名探測與自動化攻擊；老舊系統暫時無法修補漏洞時，也能降低風險。' },
        { t: '控管 AI Agent 與 MCP 工具權限', d: 'Agent Gateway／MCP Gateway 逐一檢查 AI 代理人的工具呼叫。例如允許查詢訂單，但退款或異動資料必須經過人工核准，並留存稽核軌跡。' },
        { t: '免改程式加裝 SSO 與獨立 MFA', d: '不必開發客製 Connector 或改寫舊版 IIS／ERP 登入邏輯，可串接既有身分平台，或保留原帳號體系外掛 Datawiza Independent MFA。' },
      ],
      lists: [
        { t: '員工內部身分', d: '支援 Cisco Duo、Microsoft Entra ID、Okta、Google Workspace 等主流平台。' },
        { t: '客戶與供應商夥伴', d: '支援 Auth0、Microsoft Entra External ID、Azure AD B2C、Ping Identity、Amazon Cognito。' },
      ],
      services: [
        { t: '舊系統零改碼架構評估', d: '盤點 ERP、IIS 與客製 Web 系統拓撲，規劃 Access Proxy 部署方式。' },
        { t: 'AI Agent／MCP 權限治理設計', d: '界定 AI 代理人可存取的 API 邊界、唯讀與寫入分權，以及人工覆核流程。' },
        { t: 'Cisco Duo／Entra ID 整合實作', d: '完成代理層、身分驗證與屬性傳遞設定，並執行存取阻斷測試。' },
        { t: '合規與網路保險稽核支援', d: '整理系統架構圖與 MFA 啟用佐證，協助通過 ISO 27001 與客戶資安審查。' },
      ],
      pair: { slug: 'cisco-duo', t: '還沒有企業級防釣魚 MFA 或 SSO？', d: '可以和 Cisco Duo 一起規劃：由 Duo 提供防釣魚 MFA 與裝置信任，再透過 Datawiza 保護舊系統與 AI Agent。' },
    },
  },
  {
    slug: 'magic-xpi',
    group: '應用類',
    name: 'Magic xpi',
    vendor: 'Magic Software',
    category: '無程式碼系統整合平台',
    what: '以視覺化拖拉介面與 100 多個預建認證連接器，串接 ERP、CRM、資料庫與雲端應用，支援雲端、地端或混合部署。',
    useCases: ['ERP 與 MES、電商、WMS 資料同步', 'Oracle JD Edwards 與周邊系統串接', '集團多據點系統整合'],
    service: 'system-integration',
    detail: {
      head: '一個平台，打通雲端、地端與混合架構的業務系統',
      intro: 'Magic xpi 採用無程式碼、低維護架構，協助企業快速串接 ERP、CRM、PLM、資料庫與 API，減少人工重複抄錄，建立即時的營運視角。',
      site: 'https://www.magicsoftware.com/integration-platform/xpi/',
      capTitle: '四大核心技術優勢',
      caps: [
        { t: '100 多個預建認證連接器', d: '支援 SAP ERP、SAP Business One、Salesforce、Oracle JD Edwards、Microsoft Dynamics 365、SharePoint、SYSPRO、SugarCRM 與各類資料庫、API。' },
        { t: '無程式碼與視覺化資料對應', d: '以拖拉介面、精靈工具與 Visual Data Mapper 建置整合流程，必要時也能嵌入自訂程式碼。' },
        { t: 'In-Memory 與雲端原生架構', d: '為高效能與高可用性打造的 In-Memory Middleware，並支援 Kubernetes 架構的 xpi Cloud Native 與 CI/CD 持續部署。' },
        { t: '即時 Web 監控與告警', d: '從專案總覽到單一節點的即時圖表與異常告警，流程出狀況時能及早處理。' },
      ],
      services: [
        { t: '跨系統流程盤點與藍圖設計', d: '釐清 ERP、CRM、電商平台與工廠 MES 之間的資料斷點，排出整合優先順序。' },
        { t: '雲端、地端、混合架構部署', d: '規劃地端主機或 Kubernetes 部署，以及高可用備援架構。' },
        { t: '移交與 IT 培訓', d: '訓練企業內部 IT 人員使用視覺化介面，降低對外部客製程式碼的長期依賴。' },
        { t: 'AI 數據準備與資安把關', d: '把散落各系統的資料整理成乾淨、可稽核的資料流，同時落實 ISO 27001 存取控管。' },
      ],
      pair: { slug: 'magictouch', t: '希望免自建維運，並整合 Data Hub 與分析儀表板？', d: '想採用全託管雲端整合、資料中樞與 24/7 原廠雲端監控，可以了解 MagicTouch。' },
    },
  },
  {
    slug: 'magictouch',
    group: '應用類',
    name: 'MagicTouch',
    vendor: 'Magic Software',
    category: '雲端整合、Data Hub 與全託管維運',
    what: 'Magic Software 推出的一站式雲端整合與資料營運平台，結合低程式碼整合、即時資料中樞、AI／ML 分析儀表板與全託管維運。',
    useCases: ['地端系統逐步整合到雲端', '彙整跨部門資料，建立即時 KPI 儀表板', '沒有專人維運整合平台的企業'],
    service: 'system-integration',
    detail: {
      head: '整合、資料與營運，用同一個雲端平台管理',
      intro: 'MagicTouch 透過單一雲端介面，整合跨系統串接、即時資料中樞（Data Hub）、AI／ML 商業分析與 24/7 全託管雲端維運，協助企業穩健推動雲端轉型。',
      site: 'https://www.magicsoftware.com/magictouch/',
      capTitle: '三層雲端架構',
      caps: [
        { t: 'Integration Platform 整合層', d: '不綁定特定公有雲，支援混合環境與 100 多個預建認證連接器，以低程式碼或無程式碼方式連結地端與雲端系統。' },
        { t: 'Magic Data Hub 資料中樞', d: '支援結構化與非結構化資料的無綱要（Schema-less）即時匯入，具備 API 快取與背景、隨選資料運算。' },
        { t: '分析應用與 24/7 託管維運', d: '跨部門動態 KPI 儀表板與 AI／ML 預測，搭配全天候監控、災難復原與 Staging／Production 雙環境。' },
      ],
      cases: [
        { n: 'Michelman', d: '每週節省超過 60 小時作業時間，10 個月內達成 ROI' },
        { n: 'Zazen Water', d: '年省 25 萬美元成本，帶動 30% 業務成長' },
        { n: 'Christofle', d: '降低 50% 系統開發與維護成本' },
        { n: 'VB Cosmetics', d: '檔期高峰訂單處理量成長 53%' },
      ],
      services: [
        { t: '雲端轉型路線規劃', d: '評估地端到雲端或混合雲架構，協助中小企業與製造業降低啟動風險。' },
        { t: 'Data Hub 彙整與 KPI 設計', d: '定義管理層真正需要的營運報表、預測指標與跨部門數據口徑。' },
        { t: '原廠託管對接與在地窗口', d: '由我們擔任中文顧問窗口，協助上線、雙環境測試與持續優化。' },
        { t: '資安治理同步落地', d: '結合 Cisco Duo 與 ISO 27001 控制項，管好雲端資料中樞的存取權限。' },
      ],
      pair: { slug: 'magic-xpi', t: '想用地端或自有 Kubernetes 掌控整合平台？', d: '因廠區環境或合規政策需要獨立部署整合引擎，可以參考同屬 Magic Software 的 Magic xpi。' },
    },
  },
  {
    slug: 'klik-it-purge-it',
    group: '應用類',
    name: 'Klik-IT Purge-it!',
    vendor: 'Klik-IT',
    category: 'JDE 資料清除與封存',
    what: '針對 Oracle JD Edwards 的歷史資料清除與封存工具，協助控制資料庫成長、改善效能。',
    useCases: ['JDE 資料庫過大、批次作業變慢', '升級前的資料瘦身', '歷史資料保存與查詢需求'],
    service: 'system-integration',
    detail: {
      head: 'JDE 越跑越慢？先把歷史資料清除與封存',
      intro: 'Purge-it! 是專為 Oracle JD Edwards 打造的資料清除與歸檔方案，以 JDE 原生工具開發，安裝後就像 JDE 的一個模組，沿用標準操作介面，不需加購硬體或其他軟體。',
      capTitle: '導入後的改變',
      caps: [
        { t: '效能', d: '資料量變小，備份與測試環境還原更快，報表更容易在批次時段內跑完。' },
        { t: '升級與上雲', d: '升級新版 JDE 時不必搬遷大量低價值的舊資料，也降低雲端儲存成本與風險。' },
        { t: '歸檔規則自動化', d: '設定好歸檔規則後自動執行，讓 JDE 系統自我維護。' },
        { t: '客製資料也能歸檔', d: '透過 Custom Module 自訂規則，EDI、出貨與客製資料表也能一起處理。' },
      ],
      services: [
        { t: '資料庫健檢', d: '找出成長最快、占用最多空間的資料表，評估可以清除或封存的範圍。' },
        { t: '歸檔規則規劃', d: '與財會、稽核與 IT 確認保存年限、查詢需求與執行順序。' },
        { t: '測試環境驗證', d: '先在測試環境執行，核對清除前後的資料與報表，再排入正式環境。' },
        { t: '上線與移交', d: '設定排程並交付操作文件，讓內部人員能自行維護。' },
      ],
      pair: { slug: 'magic-xpi', t: 'JDE 還要和其他系統交換資料？', d: '資料整理乾淨後，可以用 Magic xpi 串接 JDE 與 MES、CRM、電商等周邊系統。' },
    },
  },
];

export const productUrl = (p: Product) => (p.detail ? `/products/${p.slug}/` : `/products/#${p.slug}`);

export const adoption = [
  { t: '盤點與選型', d: '盤點現有 ERP、AD、雲端帳號與整合痛點，挑選最符合 ROI 的產品與授權。' },
  { t: 'PoC 實測', d: '挑選關鍵系統做概念驗證，實測資料同步、權限控管與登入體驗。' },
  { t: '上線與培訓', d: '完成正式環境佈署、流程與政策設定，並交付 IT 維運與員工教育訓練。' },
  { t: '合規與優化', d: '對齊 ISO 27001 資安要求與數據治理標準，提供長期顧問支援。' },
];
