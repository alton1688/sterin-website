// ============================================================
// 網站全域設定：改這一個檔案，就能更新全站的公司資訊與串接設定
// ============================================================

export const SITE = {
  name: '史特林有限公司',
  brand: 'STERIN',
  fullName: '史特林有限公司 STERIN',
  // 在 Facebook、LINE 貼上官網首頁網址時顯示的標題
  shareTitle: '史特林 AI 與系統整合顧問服務',
  tagline: '把企業的經驗，變成會做事的 AI',
  description:
    '史特林有限公司（STERIN）協助台灣中小企業導入 AI Agent、RPA 流程自動化、ERP 系統整合、零信任資安與 ESG 碳管理，提供企業內訓、顧問陪跑與政府補助計畫申請輔導。',
  locale: 'zh-TW',
  founder: '鄭迦聲 (Alton)',
  founderName: '鄭迦聲',
  founderEnglish: 'Alton Cheng',
  taxId: '50835420',
  address: '台中市大里區德芳南路 201 號 22 樓之 3',
  region: '台中市',
  country: 'TW',
  areaServed: ['台灣', '中國大陸', '東南亞'],
  defaultOgImage: '/og-default.png',
};

// 聯絡與即時通訊（右下角浮動按鈕、聯絡頁、頁尾會自動使用）
export const CONTACT = {
  email: 'alton.zheng@gmail.com',
  phone: '+886 972 231 881',
  lineId: 'twalton',
  // 建議日後改用 LINE 官方帳號連結，例如 https://lin.ee/xxxxxx
  lineUrl: 'https://line.me/ti/p/~twalton',
  whatsappUrl: 'https://wa.me/886972231881',
  wechatId: 'alton1688',
  messengerUrl: 'https://m.me/alton1688',
  facebookUrl: 'https://www.facebook.com/alton1688/',
  youtubeUrl: 'https://www.youtube.com/@altoncheng1688',
  linkedinUrl: 'https://www.linkedin.com/in/altonzheng1688',
};

// 自動化與客戶追蹤
export const INTEGRATIONS = {
  // n8n Webhook 的 Production URL（聯絡表單會 POST JSON 到這裡）
  // 例：https://n8n.your-domain.com/webhook/sterin-lead
  // 空白時，表單會改為開啟 Email 草稿，網站仍可正常運作
  n8nLeadWebhook: '',
  // Web3Forms Access Key（https://web3forms.com 申請，可公開）：表單內容直接寄到申請時填的信箱
  // 已填 n8nLeadWebhook 時以 n8n 優先；兩者都空白時，表單改為開啟 Email 草稿
  web3formsKey: '536a1ab4-1395-4d07-8734-6e319faa2fe1',
  // HubSpot Portal ID（Settings → Account details），填入後會載入 HubSpot 訪客追蹤碼
  hubspotPortalId: '',
  // Google Analytics 4 評估 ID，例：G-XXXXXXX（選填）
  ga4Id: 'G-1F5WG2X2RB',
  // Google Search Console 驗證碼（HTML 標記裡 content="..." 的內容）
  googleSiteVerification: '',
};

// GitHub 儲存庫（文章管理頁 /admin/ 使用）
export const REPO = 'alton1688/sterin-website';
