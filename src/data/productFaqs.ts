// 產品頁常見問答；key 為產品 slug，jde 為 JDE 總覽頁
type Faqs = { q: string; a: string }[];
export const productFaqs: Record<string, Faqs> = {
  'cisco-duo': [
    { q: 'Cisco Duo 是什麼？', a: 'Cisco Duo 是身分與存取安全平台。員工輸入密碼後，還要用手機、通行密鑰或安全金鑰確認是本人，才能登入 VPN、Microsoft 365、Windows 伺服器與內部系統。' },
    { q: 'Cisco Duo 費用多少？', a: '依使用人數與版本（Essentials、Advantage、Premier）計算，價格會隨原廠政策調整。提供人數與需求後，我們會向台灣總代理取得最新報價。10 人以下可以先用免費版試用。' },
    { q: 'Duo 授權要買幾人份？', a: '以需要登入受保護系統的人數計算，外包與顧問也要算。原廠線上自助購買時，100 人以下以 10 人為一級，超過 100 人以 25 人為一級，例如 45 人要買 50 人份。透過台灣總代理採購時，以正式報價的級距為準。' },
    { q: '已經有 Microsoft 365 的 MFA，還需要 Duo 嗎？', a: '如果只保護 Microsoft 365 與雲端服務，可以先用 Microsoft Entra MFA。如果還要涵蓋 VPN、Windows 遠端桌面、伺服器與舊系統，並希望用同一套驗證與報表，就適合評估 Duo。兩者也可以一起使用。' },
    { q: 'Cisco Duo 可以保護 Fortinet 或 Cisco VPN 嗎？', a: '可以。Cisco ASA、FTD 搭配 Secure Client（原 AnyConnect），以及 Fortinet FortiGate 搭配 FortiClient，原廠都有整合文件。採用哪一種方式，要先看設備的韌體版本。' },
    { q: 'Cisco Duo 可以保護 Windows 遠端桌面嗎？', a: '可以。Duo Authentication for Windows Logon 能為 Windows 本機登入與遠端桌面（RDP）加上 MFA。' },
    { q: '手機沒有網路時怎麼驗證？', a: '可以使用 Duo Mobile 產生的驗證碼。Windows 登入另有離線存取設定，需要事先啟用並讓使用者完成註冊。' },
  ],
  datawiza: [
    { q: 'Datawiza 是什麼？', a: 'Datawiza 提供放在應用程式前面的存取代理（Access Proxy）。使用者先完成 SSO 與 MFA，通過後才會連到系統，因此不必修改原系統的程式碼。' },
    { q: 'Datawiza 支援哪些 ERP 和系統？', a: '常見的有 SAP、Oracle E-Business Suite、Oracle JD Edwards、PeopleSoft、Siebel、Hyperion、Outlook Web App 與 SharePoint。清單以外的網頁系統也可以評估。' },
    { q: 'Datawiza 一定要搭配 Microsoft Entra ID 嗎？', a: '不一定。也可以串接 Cisco Duo、Okta、Google Workspace 等身分平台；沒有身分平台時，可以評估 Datawiza 的獨立 MFA。' },
    { q: 'Datawiza 安裝在哪裡？', a: 'Access Proxy 以 Docker 容器執行，可以放在公司機房或雲端主機，設定則集中在 Datawiza 的雲端管理主控台。' },
    { q: '使用者可以繞過 Datawiza 直接連到系統嗎？', a: '必須把直接連線封鎖起來。導入時要設定防火牆或安全性群組，讓系統只接受來自代理的流量，這是上線前一定要測試的項目。' },
    { q: 'Datawiza 怎麼計費？', a: '由原廠依需求報價。請提供要保護的系統清單、使用人數與環境數量，我們可以協助取得正式報價。' },
  ],
  'magic-xpi': [
    { q: 'Magic xpi 是什麼？', a: 'Magic xpi 是無程式碼的系統整合平台，用視覺化介面把 ERP、CRM、MES、電商、資料庫與 API 串接起來，讓資料自動交換。' },
    { q: 'Magic xpi 可以串接 Oracle JD Edwards 嗎？', a: '可以。Magic xpi 提供 JD Edwards、SAP、Salesforce、Microsoft Dynamics 365 與 SharePoint 等預建連接器。' },
    { q: 'Magic xpi 和 n8n 怎麼選？', a: '流程輕量、以雲端服務與通知為主時，可以先用 n8n。需要串接 ERP、交易量大，或要求監控與高可用性時，適合評估 Magic xpi。' },
    { q: '一定要放在雲端嗎？', a: '不用。Magic xpi 支援雲端、地端與混合部署。' },
  ],
  ragic: [
    { q: 'Ragic 是什麼？', a: 'Ragic 是台灣立即科技開發的 No Code 雲端資料庫，操作方式像 Excel，可以自己做出表單、簽核、進銷存與 CRM。' },
    { q: 'Ragic 費用多少？', a: '原廠公開的未稅美金定價為每人每月簡易版 $5、專業版 $19，另有免費版與企業版。實際以原廠最新公告為準，建置與導入服務另行報價。' },
    { q: 'Ragic 和 Excel 有什麼差別？', a: 'Ragic 讓多人同時使用同一份資料，可以設定權限、簽核與提醒，每筆修改都有紀錄；Excel 適合個人計算與一次性的分析。' },
    { q: 'Ragic 可以取代 ERP 嗎？', a: '小型公司可以用 Ragic 建立進銷存與訂單管理。已經有 JDE 或 SAP 的公司，通常用 Ragic 補足 ERP 沒有涵蓋的表單與簽核，再視需要串接。' },
    { q: '自己就能做，為什麼還要找顧問？', a: '簡單的表單可以自己做。需要規劃多張表單的關聯、權限、簽核與舊資料匯入時，先請顧問設計好架構，可以避免日後重做。' },
  ],
  'klik-it-purge-it': [
    { q: 'JDE 為什麼會越跑越慢？', a: '常見原因之一是歷史交易持續累積，資料表越來越大，查詢、批次與備份都變慢。也可能和索引、硬體或客製程式有關，所以建議先做資料庫健檢。' },
    { q: '清除與封存有什麼不同？', a: '清除是把不需要的資料從正式環境刪除；封存是先移到另外的資料表保存，需要時仍可查詢。' },
    { q: '客製的資料表也可以處理嗎？', a: '可以。Purge-it! 的 Custom Module 可以自訂規則，處理 EDI、出貨與客製資料表。' },
    { q: '清除前要確認什麼？', a: '要先和財會、稽核確認法定保存年限與查詢需求，並在測試環境核對清除前後的資料與報表，再排入正式環境。' },
  ],
  jde: [
    { q: '還在用 JD Edwards，需要換 ERP 嗎？', a: '不一定。Oracle 承諾 EnterpriseOne 9.2 的 Premier Support 至少提供到 2037 年。如果核心流程仍然適用，可以先補強 AI、報表、行動作業與登入安全，再決定長期方向。' },
    { q: 'JDE 可以加上 AI 嗎？', a: '可以。常見的起點是發票比對，以及用對話查詢單據的 AI 代理人。資料與權限留在 JDE，AI 提出建議，由使用者確認後才執行。' },
    { q: 'JDE 可以加上 SSO 和 MFA 嗎？', a: '可以。在 JDE 前面加上 Datawiza，就能使用 Microsoft Entra ID 或 Cisco Duo 登入，不需要修改 JDE 程式碼。' },
    { q: '七項方案要一次全部導入嗎？', a: '不用。建議先選一項最痛的問題做概念驗證，量測成效後再決定下一項。' },
    { q: '諮詢前要準備什麼？', a: '請準備 JDE 與 Tools Release 版本、最想先解決的一個問題、是否有測試環境，以及業務與 IT 窗口各一位。' },
  ],
};
