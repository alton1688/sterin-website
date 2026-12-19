export interface Product {
  name: string;
  vendor: string;
  category: string;
  what: string;
  useCases: string[];
  service: string; // 對應的服務 slug
}

export const products: Product[] = [
  {
    name: 'Magic xpi',
    vendor: 'Magic Software',
    category: '系統整合平台',
    what: '以視覺化方式設計整合流程，連接 ERP、CRM、資料庫與雲端應用，減少客製程式。',
    useCases: ['ERP 與 MES、電商、WMS 資料同步', 'Oracle JD Edwards 與周邊系統串接', '集團多據點系統整合'],
    service: 'system-integration',
  },
  {
    name: 'MagicTouch',
    vendor: 'Magic Software',
    category: 'ERP 行動化',
    what: '讓 Oracle JD Edwards 等 ERP 作業延伸到手機與平板，現場人員不必回到電腦前操作。',
    useCases: ['倉儲盤點與收發料', '主管行動簽核', '業務現場查詢庫存與訂單'],
    service: 'system-integration',
  },
  {
    name: 'Klik-IT Purge-it!',
    vendor: 'Klik-IT',
    category: 'JDE 資料清除與封存',
    what: '針對 Oracle JD Edwards 的歷史資料清除與封存工具，協助控制資料庫成長、改善效能。',
    useCases: ['JDE 資料庫過大、批次作業變慢', '升級前的資料瘦身', '歷史資料保存與查詢需求'],
    service: 'system-integration',
  },
  {
    name: 'Cisco Duo',
    vendor: 'Cisco',
    category: '多因素驗證與零信任存取',
    what: '為 VPN、雲端服務與內部系統加上多因素驗證，並檢查裝置狀態，是零信任架構的起點。',
    useCases: ['Cisco VPN（ASA）登入加上 MFA', 'Microsoft 365、Google Workspace 登入保護', '遠端與外包人員存取控管'],
    service: 'zero-trust-security',
  },
  {
    name: 'Datawiza',
    vendor: 'Datawiza',
    category: '舊系統 SSO／MFA 存取代理',
    what: '不需修改舊系統程式碼，就能為既有網頁應用程式加上單一登入（SSO）與多因素驗證。',
    useCases: ['自建或老舊 Web 系統加上 MFA', '整合 Microsoft Entra ID、Okta 等身分平台', '降低帳密外洩風險'],
    service: 'zero-trust-security',
  },
];
