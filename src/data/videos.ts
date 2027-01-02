// YouTube 影片：影音教學頁 /videos/ 依分類列出，並依 on 嵌入對應頁面
// on 可填：home、training（企業內訓）等服務 slug、產品 slug、jde、JDE 方案 slug
// date（YouTube 上傳日期）與 points（影片重點）填了之後，影音教學頁會輸出影片結構化資料並顯示重點
export interface Video { id: string; title: string; len: string; cat: string; on?: string[]; date?: string; points?: string[] }

export const videoCats = [
  { id: 'ai', name: 'AI 導入與流程自動化', d: '中小企業 AI 導入步驟、AI Agent 觀念，以及單據自動入 ERP 的實作。',
    lists: [{ n: '企業 AI 數位轉型', id: 'PLWEZj8THAEEM' }, { n: '老闆的 AI 經營課', id: 'PLdMpm_DKYk0E' }] },
  { id: 'ai-basics', name: 'AI 基礎概論：8 集看懂人工智慧', d: '給老闆、主管與上班族的 AI 入門，每集約 4 分鐘，不需要會寫程式。想馬上動手，可以從 EP7、EP8 開始。',
    lists: [{ n: 'AI 基礎概論 8 集', id: 'PLaGj-vP3wrQc' }] },
  { id: 'erp', name: 'Oracle JDE', d: 'JDE 資料清除與封存的產品介紹。', lists: [] },
  { id: 'security', name: '零信任與 MFA 資安', d: '從老闆看得懂的資安觀念，到 Cisco Duo 與 ERP 多因素驗證實戰。',
    lists: [{ n: '零信任入門 10 集', id: 'PLMD_joewKjVM' }, { n: '老闆的資安帳本', id: 'PLSkWa2vn25LA' }, { n: '企業 Duo 實戰學習', id: 'PLF3B51j6Mens' }] },
  { id: 'esg', name: 'ESG 與碳管理', d: '碳盤查、CBAM 碳關稅、碳費與永續揭露的實務說明。',
    lists: [{ n: 'ESG 企業永續實務', id: 'PLDJGxe0oNBPw' }, { n: '森林碳權與碳費實戰', id: 'PLX9jbtSUK_Kk' }] },
];

export const videos: Video[] = [
  { id: 'gPHg0iE58f4', cat: 'ai', len: '13:14', title: '中小企業如何導入 AI？AI＋RPA 流程自動化 4 大心法與 90 天路線圖', on: ['home', 'ai-transformation', 'training'] },
  { id: '2KS6b5BNLqA', cat: 'ai', len: '12:55', title: 'AI 導入怎麼開始？不必換系統的外掛式導入、知識庫 AI 與地端 AI', on: ['ai-transformation'] },
  { id: 'wrROs4LIFU8', cat: 'ai', len: '6:07', title: 'OCR＋AI 搭配 Power Automate Desktop：單據辨識到 ERP 入帳全自動', on: ['home', 'automation', 'invoice-match'] },
  { id: 'dvSrf7Llv2M', cat: 'ai', len: '11:12', title: 'AI、AI Agent、Agentic AI 差在哪？10 分鐘看懂 AI 代理人', on: ['automation', 'ai-agent'] },
  { id: '92Mzo3czMWE', cat: 'ai', len: '15:09', title: '金屬機電業 AI 轉型怎麼做？行銷、人資、研發、財務 4 大應用' },
  { id: 'OBs2W0Euckg', cat: 'ai', len: '3:28', title: '用 ChatGPT 會不會洩漏公司機密？企業 AI 資安 7 大守則', on: ['training'] },

  { id: 'nqpEwJX1xmE', cat: 'ai-basics', len: '4:16', title: 'EP1｜AI 是什麼？機器怎麼學會思考',
    points: ['AI、機器學習、深度學習與生成式 AI 的關係', 'AI 入門的三個關鍵觀念'] },
  { id: 'ncnqMGERLPY', cat: 'ai-basics', len: '3:21', title: 'EP2｜電腦眼中的世界：資料與特徵',
    points: ['電腦怎麼看圖片與資料', '資料沒整理好，AI 就學不好'] },
  { id: 'XKcC79e8TWo', cat: 'ai-basics', len: '3:23', title: 'EP3｜迴歸與分類：從猜年齡到鐵達尼號',
    points: ['猜數字用迴歸，選類別用分類', '用混淆矩陣看 AI 猜錯在哪裡'] },
  { id: 'NLiGUoOfPss', cat: 'ai-basics', len: '3:58', title: 'EP4｜神經網路、深度學習白話解說',
    points: ['多幾層隱藏層，差別在哪裡', '用互動網站看神經網路怎麼學'] },
  { id: 'DAev9ftgM1c', cat: 'ai-basics', len: '3:49', title: 'EP5｜AI 已經 70 歲？三起兩落看懂 AI 歷史與產業應用',
    points: ['AI 發展史上的三起兩落', '中小企業導入 AI 卡在哪裡'] },
  { id: 'tixx1O09UcQ', cat: 'ai-basics', len: '4:03', title: 'EP6｜ChatGPT 為什麼會說話？LLM 原理一次懂',
    points: ['LLM 像超級文字接龍', '為什麼 AI 會一本正經地講錯'] },
  { id: 's3WbBtNgcWU', cat: 'ai-basics', len: '3:57', title: 'EP7｜生成式 AI 工具怎麼選？ChatGPT、Claude、Gemini、Copilot', on: ['training'],
    points: ['選工具的三個問題', '提問五要素：角色、任務、背景、格式、限制'] },
  { id: 'M3JkskEt_Fo', cat: 'ai-basics', len: '3:47', title: 'EP8｜多模態 AI 與職場應用',
    points: ['AI 能處理文字、圖片、聲音與影片', '一場會議的錄音，變成摘要、簡報與影片'] },

  { id: 'RAFchEZOUx4', cat: 'erp', len: '24:03', title: 'JDE 越跑越慢？JD Edwards 資料庫 Purge & Archive 自動化', on: ['jde', 'system-integration', 'klik-it-purge-it'] },
  { id: 'DGhwe_GTot0', cat: 'erp', len: '16:44', title: 'JDE 標準清檔不夠用？Purge-it! 客製模組：EDI、出貨、客製表歸檔', on: ['klik-it-purge-it'] },

  { id: 'NCIUE56kTwM', cat: 'security', len: '13:52', title: '零信任是什麼？老闆必懂的 Zero Trust 入門', on: ['home', 'zero-trust-security'], date: '2026-11-08',
    points: ['為什麼有防火牆和 VPN 仍會被入侵', 'NIST SP 800-207 七大原則與判斷流程', '企業主可以馬上開始的三個步驟'] },
  { id: 'LVSuQlreIgo', cat: 'security', len: '6:43', title: '不改一行程式，ERP 也能手機驗證：SAP、Oracle EBS 多因素驗證實戰', on: ['zero-trust-security', 'datawiza', 'sso-mfa', 'sap-mfa', 'oracle-ebs-sso-mfa'] },
  { id: 'G4532zROtL0', cat: 'security', len: '6:00', title: '實機示範：SAP 與 Oracle EBS 加上手機驗證，設定、部署到登入', on: ['datawiza', 'sso-mfa', 'jde', 'sap-mfa', 'oracle-ebs-sso-mfa'] },
  { id: 'OmUonNrBvuk', cat: 'security', len: '4:27', title: 'Cisco Duo 版本怎麼選？Essentials、Advantage、Premier 一次看懂', on: ['cisco-duo'], date: '2026-11-22',
    points: ['先盤點要保護的系統，再選版本', '外包與顧問也會占用 Duo 授權', '100 人以下以 10 人為一級，45 人要買 50 人份'] },
  { id: '5Y_vdIzWrQQ', cat: 'security', len: '5:53', title: 'VPN 密碼外洩也進不來：Cisco ASA／FTD 加上 Duo MFA 實戰', on: ['cisco-duo'] },
  { id: 'jOY5RWml5m4', cat: 'security', len: '5:08', title: '供應商資安問卷的 MFA 怎麼答？ISO 27001、SEMI E187、CMMC', date: '2026-11-06',
    points: ['關鍵系統都啟用且能提出證據，才能勾「是」', '還沒完成就如實填寫，並附改善計畫與期限', '舊版 ERP 可在前方加上身分驗證代理'] },

  { id: 'cdQw6MtmzKg', cat: 'esg', len: '', title: 'CBAM 碳關稅 2026 正式上路：產品碳含量計算 5 步驟（螺絲扣件案例）', on: ['esg-carbon'], date: '2026-10-29',
    points: ['計算產品碳含量的五個步驟', '直接、間接排放與前驅物怎麼歸屬', '用螺絲扣件案例實填歐盟官方溝通模板'] },
  { id: 'x5Hip8eelAg', cat: 'esg', len: '1:41', title: '碳盤查不再加班對資料：標準化模板＋RPA＋AI 防呆', on: ['esg-carbon'] },
  { id: 'C9gwFagNoTU', cat: 'esg', len: '', title: 'IFRS S1／S2 永續揭露實作：附 AI 與 RPA 輔助撰寫案例' },
];

export const videosOn = (key: string) => videos.filter((v) => v.on?.includes(key));

// 影片結構化資料：Google 要求上傳日期，所以只輸出已填 date 的影片
export const videoSchema = (items: Video[]) => items.filter((v) => v.date).map((v) => {
  const [m, s] = v.len.split(':');
  return {
    '@context': 'https://schema.org', '@type': 'VideoObject', name: v.title,
    description: v.points?.length ? `${v.points.join('；')}。` : v.title,
    thumbnailUrl: `https://i.ytimg.com/vi/${v.id}/maxresdefault.jpg`,
    uploadDate: `${v.date}T00:00:00+08:00`,
    embedUrl: `https://www.youtube.com/embed/${v.id}`,
    ...(s && { duration: `PT${Number(m)}M${Number(s)}S` }),
  };
});
