export interface Service {
  slug: string;
  name: string;
  short: string; // 一句話說明（首頁與列表使用）
  seo: { title: string; desc: string }; // Google 搜尋結果的標題與描述，放客戶實際會搜尋的詞
  problem: string; // 客戶常見的困擾
  intro: string;
  deliverables: string[];
  tools: string[];
  fit: string[]; // 適合對象
  faqs: { q: string; a: string }[];
}

export const services: Service[] = [
  {
    slug: 'ai-transformation',
    name: 'AI 轉型顧問與陪跑',
    short: '用 SET 技能資產化方法，把員工經驗整理成 AI 技能庫，再組成能實際做事的 AI Agent。',
    seo: {
      title: 'AI 導入顧問：中小企業 AI 轉型與 AI Agent 導入',
      desc: '企業 AI 導入怎麼開始？史特林提供中小企業 AI 顧問輔導與陪跑，從任務盤點、AI Agent 導入到員工培訓，並協助評估 AI 補助，服務台中與全台。',
    },
    problem: '想導入 AI，卻不知道從哪個部門、哪個流程開始；買了工具，員工還是照舊做事。',
    intro:
      'SET（Skill-based Enterprise Transformation，技能資產化企業轉型模型）是我們自己設計的導入方法。轉型的最小單位是「任務」，不是員工：先用 AI 訪談每位同仁，以 24 個核心問題持續追問，把老師傅的經驗萃取成 AI Skill，再組合成每個職務的 JD Skills（知識、流程、判斷邏輯、驗收標準），最後串接既有資料庫與系統，做成可運作的 AI Agent。',
    deliverables: [
      '全公司的企業技能資產庫（Skill Library）',
      '各職務的 JD Skills：知識、流程、判斷邏輯、驗收標準',
      '串接既有資料庫與系統、可實際運作的 AI Agent',
      '任務自動化後的工時試算，以及組織與人力配置建議',
    ],
    tools: ['Gemini Gem', 'Claude Skills', 'Dify', 'n8n', 'Ollama 地端模型', 'Microsoft 365 Copilot'],
    fit: ['想有系統導入 AI 的中小企業老闆', '擔心資深員工退休、經驗斷層的製造業', '已試過 AI 工具但沒有成效的團隊'],
    faqs: [
      {
        q: '中小企業導入 AI，第一步應該做什麼？',
        a: '先盤點「任務」而不是先買工具。我們會先訪談各職務的實際工作，找出重複性高、規則清楚、影響大的任務，從一兩個任務做出看得到的成果，再逐步擴大。',
      },
      {
        q: '陪跑大概多久？',
        a: '依公司規模與流程數量而定。通常先以一個部門、數個關鍵任務做概念驗證（POC），確認成效後再規劃全公司導入。實際時程會在需求訪談後提出。',
      },
      {
        q: '企業導入 AI 的費用怎麼估？',
        a: '主要看導入範圍（任務與部門數量）、是否要串接 ERP 等既有系統、採用雲端或地端 AI，以及培訓人數。我們會先做需求訪談，挑一兩個任務做概念驗證，再依結果報價，避免一開始就投入過多。',
      },
      {
        q: '中小企業可以申請 AI 補助嗎？',
        a: '可以評估。經濟部、勞動部與地方政府每年會公告數位轉型、AI 導入或人才培訓相關計畫，對象、額度與時程以當年度公告為準。我們協助判斷適用性並撰寫計畫書。',
      },
    ],
  },
  {
    slug: 'automation',
    name: 'AI Agent 與流程自動化',
    short: '用 n8n、RPA 與地端 AI，讓報表、單據、Email、表單這些重複工作自己跑完。',
    seo: {
      title: 'AI Agent 與流程自動化：n8n、RPA、發票辨識、地端 AI',
      desc: '企業 n8n 導入、Power Automate Desktop RPA 流程自動化、AI-OCR 發票辨識自動入 ERP、地端 LLM 建置，讓報表與單據自己跑完。服務台中與全台企業。',
    },
    problem: '每天花大量時間在複製貼上、整理報表、核對單據，人力被重複工作綁住。',
    intro:
      '我們從流程盤點開始，選擇最適合的工具組合：雲端協作用 Google Apps Script 與 Gemini，Windows 桌面作業用 Power Automate Desktop，跨系統串接用 n8n，需要資料不出公司時則用 Ollama 地端模型。例如：把發票與單據以 AI-OCR 辨識後，透過 RPA 自動輸入 ERP。',
    deliverables: [
      '流程盤點與自動化優先順序建議',
      'n8n／PAD／GAS 自動化流程建置與文件',
      'AI-OCR 單據辨識與 ERP 自動輸入概念驗證',
      '地端 AI（Docker + Ollama + Open WebUI）環境建置',
      '內部人員交接與維護教學',
    ],
    tools: ['n8n', 'Power Automate Desktop', 'Google Apps Script', 'Dify', 'Ollama', 'Docker', 'Power BI'],
    fit: ['行政、財會、業務助理人力吃緊的企業', '資料不能上雲、需要地端 AI 的單位', '想串接 LINE、Email、表單與內部系統的團隊'],
    faqs: [
      {
        q: 'n8n 和 RPA 有什麼不同？',
        a: 'n8n 擅長透過 API 串接雲端服務與系統；RPA（如 Power Automate Desktop）擅長模擬人在電腦上的點擊與輸入，適合沒有 API 的舊系統。兩者常常搭配使用。',
      },
      {
        q: '公司資料可以不上雲嗎？',
        a: '可以。我們能在公司內部主機以 Docker 架設 Ollama 地端大型語言模型與 n8n，資料留在公司內部處理。',
      },
      {
        q: '發票辨識後可以直接進 ERP 嗎？',
        a: '可以。先用 AI-OCR 擷取發票的單號、品項與金額，核對後再透過 RPA 或系統介接寫入 ERP。建議保留人員確認的步驟，避免辨識錯誤直接入帳。',
      },
      {
        q: '地端 AI 需要什麼設備？',
        a: '取決於模型大小與同時使用人數，通常需要一台具備足夠顯示卡記憶體的主機。我們會先用貴公司的實際任務測試不同模型，再建議合適的規格，不必一開始就買最高階的設備。',
      },
    ],
  },
  {
    slug: 'system-integration',
    name: 'ERP 與系統整合',
    short: 'Oracle JD Edwards、Magic xpi 系統整合，以及 JDE 資料清理與封存。',
    seo: {
      title: 'JDE ERP 顧問與系統整合：Oracle JD Edwards、Magic xpi',
      desc: 'Oracle JD Edwards（JDE）ERP 系統整合、AI 應用、BI 儀表板、手機 App 與資料封存，以及 Magic xpi 串接 ERP、MES、CRM。服務台灣、中國大陸與東南亞。',
    },
    problem: 'ERP、MES、CRM、電商平台各自獨立，資料要人工搬來搬去；ERP 資料庫越來越肥、越跑越慢。',
    intro:
      '具備 Oracle JD Edwards（JDE）導入與 Magic xpi 系統整合實務經驗。我們協助企業把 ERP 與周邊系統串成一條資料流，並以 JDE 手機 App、AI 代理人與 BI 儀表板補強既有 ERP，以 Klik-IT Purge-it! 規劃 JDE 歷史資料的清除與封存。',
    deliverables: [
      '系統整合架構規劃與介接需求分析',
      'Magic xpi 整合流程設計與建置',
      'JDE 行動化與 AI 輔助作業概念驗證',
      'JDE 資料清除與封存（Purge & Archive）規劃',
    ],
    tools: ['Oracle JD Edwards', 'Magic xpi', 'Ragic', 'Klik-IT Purge-it!', 'REST API'],
    fit: ['使用 Oracle JD Edwards 的企業', '多套系統需要即時同步資料的製造業與流通業', '台灣、中國大陸與東南亞據點需要整合的集團'],
    faqs: [
      {
        q: '只有部分系統有 API，也能整合嗎？',
        a: '可以。有 API 的系統以 Magic xpi 或 n8n 串接，沒有 API 的舊系統可搭配 RPA 處理，再依穩定性與成本決定最終架構。',
      },
      {
        q: 'JDE 系統越跑越慢怎麼辦？',
        a: '常見原因之一是歷史交易資料累積過多。可以先檢查資料量最大的資料表與批次作業時間，再評估用 Purge-it! 做資料清除與封存，不一定要先換硬體。',
      },
      {
        q: '沒有要換 ERP，也能加上 AI 嗎？',
        a: '可以。以 Oracle JDE 為例，AI 代理人、發票比對與 BI 儀表板都能圍繞既有 ERP 運作，交易與主檔仍留在 JDE，可以一次只做一項。',
      },
    ],
  },
  {
    slug: 'zero-trust-security',
    name: '零信任資安與合規',
    short: 'Cisco Duo 多因素驗證、Datawiza 舊系統 SSO，加上 ISO 27001 與 CMMC 合規文件。',
    seo: {
      title: '零信任與 MFA 導入、ISO 27001 輔導顧問',
      desc: '企業零信任架構規劃、Cisco Duo MFA 多因素驗證、Datawiza SSO 單一登入、ERP 加上 MFA，以及 ISO 27001 與 CMMC 輔導，協助通過客戶資安稽核。',
    },
    problem: '帳號密碼外洩、VPN 被入侵的新聞越來越多；客戶與供應鏈開始要求資安稽核與合規證明。',
    intro:
      '從身分驗證做起，是投入最少、效果最明顯的資安強化。我們以 Cisco Duo 為 VPN、雲端與內部系統加上多因素驗證（MFA），以 Datawiza 讓沒有改程式的舊系統也能做 SSO 與 MFA，並依 ISO 27001 與美國國防供應鏈 CMMC 要求，協助建立制度與文件。',
    deliverables: [
      'Cisco Duo MFA 導入規劃、POC 與上線（含 VPN／ASA 整合）',
      'Datawiza 舊系統 SSO／MFA 存取代理建置',
      'ISO 27001 資訊安全管理制度輔導',
      'CMMC 合規文件與差距分析',
      '無人機通訊資安（MAVLink）檢測與教育訓練',
    ],
    tools: ['Cisco Duo', 'Datawiza', 'ISO 27001', 'CMMC', 'NIST'],
    fit: ['使用 VPN 遠端連線的企業', '需要通過客戶資安稽核的供應商', '要進入美國國防供應鏈的廠商'],
    faqs: [
      {
        q: '什麼是零信任（Zero Trust）？',
        a: '零信任的原則是「永不信任、持續驗證」：不因為在公司網路內就預設可信，每次存取都要確認使用者身分與裝置狀態。多因素驗證是最容易起步的第一步。',
      },
      {
        q: 'ISO 27001 輔導費用怎麼算？',
        a: '主要依驗證範圍、員工與據點數量、現有制度完整度而定；第三方驗證機構的驗證費用另計。我們會先做差距分析，列出要補的項目與時程後再報價。',
      },
      {
        q: '舊的 ERP 系統可以加上 MFA 嗎？',
        a: '多數網頁版 ERP 可以，例如 SAP、Oracle EBS、JD Edwards 與 PeopleSoft。透過 Datawiza 這類存取代理，在登入前先完成 SSO 與 MFA，不必修改 ERP 程式碼；系統介接與直接連線的部分則要另外設計。',
      },
    ],
  },
  {
    slug: 'esg-carbon',
    name: 'ESG 碳管理與永續揭露',
    short: 'ISO 14064-1 碳盤查、ISO 14067 碳足跡、CBAM 申報與 IFRS 永續揭露，用 AI 加速數據整理。',
    seo: {
      title: '碳盤查輔導、CBAM 與 ESG 顧問：ISO 14064-1、ISO 14067',
      desc: '中小企業碳盤查輔導、ISO 14064-1 溫室氣體盤查、ISO 14067 產品碳足跡計算、CBAM 碳關稅申報與 IFRS S1/S2 永續揭露，用 AI 加速數據整理。',
    },
    problem: '客戶要求提供碳排數據，歐盟 CBAM 上路，但公司沒有專人，數據散落在電費單與各部門 Excel。',
    intro:
      '具備 ISO 14064-1 與 ISO 14067 主導查證員資格。我們協助企業建立溫室氣體盤查邊界與排放係數、計算產品碳足跡，規劃減量策略與成本效益，並以 AI 與自動化工具整理活動數據，加速 GRI、IFRS S1/S2 與 CBAM 報告撰寫。',
    deliverables: [
      '組織型溫室氣體盤查（ISO 14064-1）輔導',
      '產品碳足跡（ISO 14067）計算',
      'CBAM 申報與 IFRS S1/S2 永續揭露實務',
      'ISO 14068 碳中和規劃與減量成本效益分析',
      'ESG 數據 AI 自動化盤查流程',
    ],
    tools: ['ISO 14064-1', 'ISO 14067', 'ISO 14068', 'CBAM', 'IFRS S1/S2', 'GRI'],
    fit: ['被供應鏈要求提供碳數據的製造業', '產品出口歐盟的企業', '第一次編製永續報告書的公司'],
    faqs: [
      {
        q: '中小企業一定要做碳盤查嗎？',
        a: '不一定是法規強制，但越來越多品牌客戶與出口市場要求供應商提供碳排數據。先完成組織型盤查，能掌握排放熱點，也是後續減量與碳足跡的基礎。',
      },
      {
        q: 'CBAM 碳關稅會影響哪些台灣企業？',
        a: '歐盟 CBAM 自 2026 年起進入正式階段，涵蓋鋼鐵、鋁、水泥、肥料、氫與電力等類別，部分螺絲扣件等下游產品也在範圍內。申報義務在歐盟進口商，但進口商會向台灣供應商索取產品碳含量數據。',
      },
      {
        q: '碳盤查和碳足跡有什麼不同？',
        a: '碳盤查（ISO 14064-1）算的是整個組織一年的溫室氣體排放；碳足跡（ISO 14067）算的是單一產品從原料到廢棄的排放。多數企業會先完成組織盤查，再依客戶要求計算產品碳足跡。',
      },
    ],
  },
  {
    slug: 'training',
    name: '企業內訓與講座',
    short: '到廠內訓與公開班：AI 應用、AI Agent、RPA、地端 AI、AI 短影音、資安與 ESG。',
    seo: {
      title: '企業內訓 AI 講師：AI 課程、n8n、RPA 與 ESG 培訓',
      desc: '到廠企業 AI 內訓與公開班：生成式 AI、AI Agent 課程、n8n 課程、Power Automate Desktop RPA、iPAS AI 應用規劃師輔導、資安與碳盤查課程。服務台中與全台。',
    },
    problem: '員工聽過 AI，但不會用在自己的工作上；一般課程太通用，回到崗位用不上。',
    intro:
      '我們的課程都以學員的真實工作為練習素材，下課就能帶回去用。現為逢甲大學推廣中心兼任講師，長期為中部金屬機械、電子等產業的在職人員授課，也協助企業規劃符合勞動部與經濟部補助的訓練班別。',
    deliverables: [
      'AI 素養與生成式 AI 實務（含 iPAS AI 應用規劃師、AIATCL 認證準備）',
      'AI Agent 與 Vibe Coding、Dify × Ollama 企業自建 AI',
      'Power Automate Desktop RPA、Power Platform、Google Workspace 自動化',
      '企業 AI 短影音創作（Gemini、Google Vids、Flow）',
      'ESG 碳盤查、碳管理、CBAM 與永續揭露',
      '資安、零信任與無人機通訊資安',
    ],
    tools: ['到廠內訓', '公開班', '線上課程', '講座'],
    fit: ['想提升員工 AI 能力的企業', '工業區、公協會、學校單位', '規劃政府補助訓練課程的人資單位'],
    faqs: [
      {
        q: '可以到公司內部上課嗎？',
        a: '可以。課程可依產業與職務客製，並使用公司實際的表單、報表與流程作為練習題材。',
      },
      {
        q: '有 iPAS AI 應用規劃師的輔導課程嗎？',
        a: '有。我們提供 iPAS AI 應用規劃師的準備課程，講師本身持有這張證照，可依學員程度安排觀念講解、考題解析與實作。',
      },
      {
        q: '台中以外的公司也能安排 AI 內訓嗎？',
        a: '可以。公司位於台中，到廠內訓服務全台，也可以改成線上課程或分梯次進行。',
      },
    ],
  },
];

export const subsidyNote = {
  title: '政府補助計畫申請輔導',
  text: '導入 AI、數位轉型與人才培訓，常可搭配經濟部、勞動部等補助資源。我們協助企業評估適用計畫、撰寫計畫書與規劃執行內容，降低導入成本。',
};
