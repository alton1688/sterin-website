// Datawiza 可加上 SSO／MFA 的企業應用。有 detail 的會自動產生一頁：/products/datawiza/<slug>/
// 內容依 Datawiza 原廠文件整理（2027 年 1 月），版本與限制有變動時請一併更新
export interface AppDetail {
  title: string; // 搜尋結果標題
  desc: string; // 搜尋結果摘要
  lede: string;
  scope: { t: string; d: string }[]; // 適用範圍
  how: { t: string; d: string }[]; // 整合方式（3 步）
  versions: string;
  prep: string; // 應用端要調整的設定
  limits: string; // 不包含的範圍
  faqs: { q: string; a: string }[];
  story?: { t: string; d: string; url: string };
  sources: { t: string; url: string }[];
}
export interface DatawizaApp {
  slug: string;
  name: string;
  vendor: string;
  short: string;
  href?: string; // 已有專頁時直接連過去
  detail?: AppDetail;
}

const docs = 'https://docs.datawiza.com/access-proxy/best-practice/';
const site = 'https://www.datawiza.com/';

export const datawizaApps: DatawizaApp[] = [
  {
    slug: 'sap-mfa', name: 'SAP', vendor: 'SAP', short: 'Fiori、Web GUI、Portal 與供應商入口',
    detail: {
      title: 'SAP MFA 多因素驗證：Fiori、Web GUI、Portal 免改 ABAP',
      desc: '不改 ABAP、不升級 SAP，為 SAP ECC 與 S/4HANA 的 Fiori、Web GUI、Enterprise Portal 加上 MFA。整理適用範圍、驗證順序與限制。',
      lede: '不改 ABAP、不升級 SAP，員工與供應商沿用原本的 SAP 帳號，登入時多一道本人確認。',
      scope: [
        { t: 'SAP Fiori 與 Web GUI', d: 'SAP S/4HANA 的 Fiori Launchpad，以及 SAP ECC 的 SAP GUI for HTML。' },
        { t: 'Portal 與供應商入口', d: 'SAP Enterprise Portal、SAP SRM，以及提供給夥伴與廠商使用的入口網站。' },
        { t: '自行開發的網頁程式', d: 'Web Dynpro、ITS，以及客製的 ABAP、BSP 網頁應用。' },
      ],
      how: [
        { t: '決定驗證順序', d: 'MFA 放在 SAP 登入頁之前，可以連登入頁一起保護；放在密碼驗證之後，使用者的登入習慣不變。' },
        { t: '對應帳號並註冊', d: '把 MFA 紀錄對應到正確的 SAP 帳號，支援驗證 App、安全金鑰、生物辨識、簡訊與 Email 驗證碼。' },
        { t: '流量改走代理', d: '瀏覽器先經過 Datawiza，再到 SAP；同時封鎖直接連線，避免有人繞過 MFA。' },
      ],
      versions: 'SAP ECC 與 SAP S/4HANA 的網頁應用',
      prep: '不需要 ABAP 開發或升級 SAP，但要調整路由、TLS 憑證與防火牆，並逐一測試登入、逾時與登出。',
      limits: 'Windows 版的 SAP GUI 用戶端不在範圍內，需要另外規劃。',
      faqs: [
        { q: '沒有 Microsoft Entra ID 或 AD，也能為 SAP 加上 MFA 嗎？', a: '可以。SAP 仍負責檢查帳號密碼，第二道驗證由 Datawiza 內建的 Independent MFA 處理，不需要另外建置身分平台。' },
        { q: '已經在用 Entra ID、Okta 或 Ping，可以沿用嗎？', a: '可以。Datawiza 能先把使用者導向既有的身分平台完成 SSO 與 MFA，再進入 SAP。' },
        { q: '用 Windows 版 SAP GUI 的同仁怎麼辦？', a: '原廠說明這個做法只涵蓋瀏覽器存取。評估時我們會先盤點有多少人使用 SAP GUI，再分開規劃，例如從 VPN 或遠端桌面那一層加上 MFA。' },
      ],
      sources: [{ t: 'Datawiza：SAP MFA Solution', url: `${site}sap-mfa` }, { t: 'Datawiza：Zero Trust for SAP', url: `${site}zero-trust-for-sap` }],
    },
  },
  {
    slug: 'oracle-ebs-sso-mfa', name: 'Oracle E-Business Suite', vendor: 'Oracle', short: '不必導入 OAM 或 IDCS，含 iSupplier 供應商入口',
    detail: {
      title: 'Oracle EBS SSO 與 MFA：不必導入 OAM 或 IDCS',
      desc: '為 Oracle E-Business Suite 12.0 以上加上 SSO 與 MFA，不需 OAM、IDCS 或修改程式，也能保護 iSupplier 供應商入口。整理整合方式與事前準備。',
      lede: '用公司既有的 Microsoft、Okta 或 Cisco Duo 帳號登入 EBS，不必為了單一登入另外導入 Oracle OAM 或 IDCS。',
      scope: [
        { t: '內部員工登入', d: '串接 Entra ID、Okta、Ping、Cisco Duo、Google、AD FS 等身分平台，登入後直接進入 EBS。' },
        { t: 'iSupplier 供應商入口', d: '廠商不必有公司帳號，可以使用 Datawiza 內建的 MFA。' },
        { t: '分階段上線', d: '先套用在一個 EBS 環境，確認沒問題再擴大。' },
      ],
      how: [
        { t: '在 EBS 建立整合帳號', d: '新增一個 SSO 專用帳號，指派 Apps Schema Connect 角色，並產生 DBC 檔，讓代理可以和 EBS 溝通。' },
        { t: '身分平台完成驗證', d: '使用者開啟 EBS 時，先被導向身分平台登入並完成 MFA。' },
        { t: '建立 EBS 工作階段', d: 'Datawiza 依身分平台回傳的 EBS 帳號建立登入 Cookie，使用者直接進入系統。' },
      ],
      versions: 'Oracle EBS 12.0 以上',
      prep: '不需修改 EBS 程式或安裝外掛，但要由 EBS 管理員建立整合帳號與 DBC 檔。',
      limits: '員工在身分平台上的資料，必須能對應到 EBS 使用者名稱；資料庫直連與系統介接需另外規劃。',
      faqs: [
        { q: '一定要買 Oracle OAM 或 IDCS 才能做 EBS 單一登入嗎？', a: '不一定。Datawiza 以反向代理的方式完成登入與 MFA，原廠說明不需要 OAM 或 IDCS；如果公司已經有這些系統，也可以並存。' },
        { q: '只想保護供應商入口，可以嗎？', a: '可以先從 iSupplier 開始。廠商沿用原本的 EBS 帳號，再加上 Datawiza 內建的 MFA，不必把外部人員加進公司的身分平台。' },
      ],
      story: { t: 'LifeWay', d: '美國出版與非營利機構，用既有的 Microsoft Entra MFA 保護 Oracle EBS，沒有大幅修改系統，並分階段上線。', url: `${site}case-study/enhancing-oracle-ebs-security-with-mfa-a-lifeway-case-study-using-datawiza-access-proxy` },
      sources: [{ t: 'Datawiza：Oracle EBS SSO and MFA', url: `${site}ebs-sso-mfa-e-business-suite` }, { t: '設定文件：Entra ID 與 Oracle EBS', url: `${docs}microsoft-entra-id-azure-ad-sso-and-mfa-for-oracle-ebs.html` }, { t: '設定文件：Cisco Duo SSO 與 Oracle EBS', url: `${docs}enable-duo-sso-for-ebs.html` }],
    },
  },
  { slug: 'jde', name: 'Oracle JD Edwards', vendor: 'Oracle', short: '瀏覽器登入 EnterpriseOne 前先確認是本人', href: '/products/jde/sso-mfa/' },
  {
    slug: 'peoplesoft-sso-mfa', name: 'Oracle PeopleSoft', vendor: 'Oracle', short: 'HCM、薪資與員工自助入口',
    detail: {
      title: 'Oracle PeopleSoft SSO 與 MFA：整合 Entra ID、Okta、Duo',
      desc: '為 PeopleSoft 9.1 以上加上單一登入與多因素驗證，保護 HCM、薪資與員工自助入口。整理 PeopleTools 設定重點、版本與限制。',
      lede: 'PeopleSoft 沒有內建 SAML、OIDC 這類現代登入協定，也沒有內建一次性密碼（OTP）。由 Datawiza 在前面補上這一段。',
      scope: [
        { t: 'HCM 與薪資', d: '人事與薪資資料敏感，適合優先加上 MFA。' },
        { t: '員工自助入口', d: '員工用公司帳號登入，少記一組密碼。' },
        { t: '身分平台', d: '支援 Entra ID、Okta、Ping、Cisco Duo、Google、OneLogin、AD FS 等，也能使用內建 MFA。' },
      ],
      how: [
        { t: '身分平台完成驗證', d: '使用者先在公司的身分平台登入，並套用 MFA 與條件式存取政策。' },
        { t: '以 HTTP Header 傳遞身分', d: 'Datawiza 確認登入後，把使用者帳號放進 Header 轉給 PeopleSoft。' },
        { t: 'PeopleSoft 接手權限', d: 'PeopleSoft 依 Header 辨識使用者，角色與資料權限維持原設定。' },
      ],
      versions: 'PeopleSoft 9.1 以上，或 PeopleTools 8.50 以上',
      prep: '要在 PeopleTools 建立公用存取帳號、調整 Web Profile，並啟用 Signon PeopleCode，也要處理登出與逾時頁面。',
      limits: 'PeopleSoft 會信任 Header 的內容，必須封鎖直接連線，只接受來自代理的流量。',
      faqs: [
        { q: '不改程式，是指 PeopleSoft 完全不用動嗎？', a: '不是。應用邏輯不必改寫，但單一登入需要在 PeopleTools 調整設定，建議先在測試環境完成。如果只要加上 MFA、保留原本登入，調整範圍會比較小。' },
        { q: '可以先試一個環境嗎？', a: '可以。代理放在 PeopleSoft 前面，可以先套用在測試或單一環境，確認後再擴大。' },
      ],
      story: { t: '克萊蒙研究大學（Claremont Graduate University）', d: '讓師生用 Microsoft Entra ID 登入 PeopleSoft 並加上 MFA，不必自行開發連接程式。', url: `${site}case-study/claremont-graduate-university-enable-microsoft-entra-id-sso-mfa-oracle-peoplesoft` },
      sources: [{ t: 'Datawiza：PeopleSoft SSO and MFA', url: `${site}peoplesoft-sso-mfa` }, { t: '設定文件：Entra ID 與 PeopleSoft', url: `${docs}microsoft-entra-id-azure-ad-sso-and-mfa-for-oracle-peoplesoft.html` }],
    },
  },
  {
    slug: 'siebel-sso-mfa', name: 'Oracle Siebel CRM', vendor: 'Oracle', short: '客服與業務的 CRM 登入',
    detail: {
      title: 'Oracle Siebel CRM SSO 與 MFA 整合',
      desc: '為 Oracle Siebel CRM 加上單一登入與多因素驗證，可串接 Entra ID、Okta、Ping、Cisco Duo。整理 Trust Token、LDAP 等前提與設定重點。',
      lede: '客服與業務每天使用的 CRM，改用公司帳號登入並加上 MFA，不必在 Siebel 主機安裝修補或外掛。',
      scope: [
        { t: '客服與業務人員', d: '用同一組公司帳號登入 Siebel 與其他系統。' },
        { t: '離職與異動', d: '在身分平台停用帳號後，就無法再通過代理登入。' },
        { t: '身分平台', d: '支援 Entra ID、Okta、Ping、Cisco Duo、Google 等。' },
      ],
      how: [
        { t: '身分平台完成驗證', d: '使用者開啟 Siebel 時，先導向身分平台登入並完成 MFA。' },
        { t: '傳遞使用者名稱', d: 'Datawiza 把使用者名稱放進 HTTP Header，交給 Siebel Application Interface。' },
        { t: '核對 Trust Token', d: 'Siebel 的安全性轉接器比對 Trust Token，相符才建立工作階段。' },
      ],
      versions: '原廠文件未列出最低版本，評估時需先確認',
      prep: 'Siebel 要先使用 LDAP 或 ADSI 安全性轉接器，再啟用 Web Single Sign-On；舊版需修改 eapps.cfg，完成後要重新啟動服務。',
      limits: 'Trust Token 等同通行密碼，要使用夠長的隨機值並妥善保管，也要封鎖直接連線。',
      faqs: [
        { q: '目前 Siebel 用資料庫帳號驗證，可以直接導入嗎？', a: '原廠文件的做法以 LDAP 或 ADSI 安全性轉接器為前提。還在使用資料庫驗證的環境，需要先規劃轉換，再加上單一登入。' },
        { q: '導入時需要停機嗎？', a: '啟用單一登入後要重新啟動 Siebel 相關服務，建議安排在維護時段，並先在測試環境演練。' },
      ],
      sources: [{ t: 'Datawiza：Oracle Siebel CRM SSO and MFA', url: `${site}enable-sso-mfa-for-oracle-siebel-crm-in-minutes` }, { t: '設定文件：Entra ID 與 Siebel', url: `${docs}microsoft-entra-id-azure-ad-sso-and-mfa-for-oracle-siebel.html` }],
    },
  },
  {
    slug: 'hyperion-sso-mfa', name: 'Oracle Hyperion EPM', vendor: 'Oracle', short: '財務預算與合併報表',
    detail: {
      title: 'Oracle Hyperion EPM SSO 與 MFA 整合',
      desc: '為 Oracle Hyperion EPM 11.2.8 以上加上單一登入與多因素驗證，保護預算與合併報表。整理 Shared Services 設定、版本與限制。',
      lede: '預算、合併與財務報表集中在 Hyperion。用公司帳號登入並加上 MFA，財報期間也能管好誰進得來。',
      scope: [
        { t: '財務與會計人員', d: '用公司帳號登入 EPM Workspace，少記一組密碼。' },
        { t: '地端或雲端主機', d: '原廠說明適用於部署在地端或雲端的 Hyperion EPM 產品。' },
        { t: '身分平台', d: '支援 Entra ID、Okta、Ping、Cisco Duo、Google 等。' },
      ],
      how: [
        { t: '身分平台完成驗證', d: '使用者開啟 EPM Workspace 時，先完成公司帳號登入與 MFA。' },
        { t: '以 HYPLOGIN 傳遞身分', d: 'Datawiza 把使用者名稱放進 HYPLOGIN 這個 HTTP Header。' },
        { t: 'Hyperion 辨識使用者', d: 'Shared Services 啟用 SSO 後，讀取 Header 並套用原本的權限。' },
      ],
      versions: 'Oracle Hyperion 11.2.8.0 以上',
      prep: '管理員要在 Shared Services Console 啟用 SSO，選擇自訂 HTTP Header，並更新 EPM Workspace 的登出網址。',
      limits: '涵蓋瀏覽器登入。Smart View 這類用戶端工具的連線方式不同，需另外測試。',
      faqs: [
        { q: '11.2.8 以前的版本可以使用嗎？', a: '原廠設定文件列出的支援版本是 11.2.8.0 以上。較舊的版本建議先向原廠確認，或併入升級計畫一起評估。' },
        { q: '月結期間可以上線嗎？', a: '不建議。單一登入會改變所有人的登入方式，我們會避開月結、季結與預算編製期間，並準備退回方案。' },
      ],
      sources: [{ t: 'Datawiza：Oracle Hyperion SSO and MFA', url: `${site}sso-and-mfa-for-oracle-hyperion-epm` }, { t: '設定文件：Entra ID 與 Hyperion', url: `${docs}enable-microsoft-entra-id-azure-ad-sso-mfa-for-hyperion.html` }],
    },
  },
  {
    slug: 'owa-mfa', name: 'Outlook Web App（OWA）', vendor: 'Microsoft', short: '地端 Exchange 的網頁信箱',
    detail: {
      title: 'OWA MFA 多因素驗證：保護地端 Exchange 網頁信箱',
      desc: '為地端 Exchange 的 Outlook Web App（OWA）加上 MFA 與單一登入，未驗證的連線到不了登入頁。整理 Kerberos 設定、適用範圍與限制。',
      lede: '網頁信箱的登入頁公開在網路上，任何人都能試密碼。把驗證移到前面，未通過的連線就到不了 Exchange。',
      scope: [
        { t: '地端 Exchange 的網頁信箱', d: '保護從瀏覽器開啟的 OWA，包含信件、行事曆與附件。' },
        { t: '信箱搬遷期間', d: '只讓還沒搬到雲端的同仁使用地端 OWA，搬完就移除權限。' },
        { t: '兩種登入方式', d: '保留原本的 OWA 登入、前面加一道內建 MFA；或改用 Entra ID、Okta 做單一登入。' },
      ],
      how: [
        { t: '先在代理層驗證', d: '使用者先完成 MFA 與群組檢查，匿名連線在這裡就被擋下。' },
        { t: '取得 Kerberos 票證', d: '採用單一登入時，Datawiza 代替使用者向網域控制站取得 Kerberos 票證。' },
        { t: '直接開啟信箱', d: 'Exchange 接受票證後開啟信箱，使用者不必再輸入一次密碼。' },
      ],
      versions: 'IIS 7 以上、支援 Kerberos（整合式 Windows 驗證）的 OWA',
      prep: '單一登入需要建立服務帳號、SPN 與 Kerberos 限制委派。只加 MFA 時，可以保留原本的登入方式。',
      limits: '只涵蓋瀏覽器的 OWA。Outlook 桌面版、手機同步與收發信流程要另外規劃；也不能取代 Exchange 的安全性更新。',
      faqs: [
        { q: 'Exchange 2016、2019 已經停止支援，加上 MFA 就夠了嗎？', a: '不夠。MFA 能減少誰碰得到登入頁，但無法補回微軟的安全性更新。建議把它當作搬遷期間的保護，並排定升級或移轉時程。' },
        { q: 'MFA 放在 OWA 登入之後，可以嗎？', a: '可以，但登入頁仍然公開在網路上。想連登入頁一起保護，要把驗證放在代理層、OWA 之前。' },
      ],
      sources: [{ t: 'Datawiza：SSO and MFA for OWA', url: `${site}sso-and-mfa-for-owa-outlook-web-app` }, { t: 'Datawiza：OWA Security', url: `${site}owa-security` }, { t: '設定文件：Entra ID 與 OWA', url: `${docs}microsoft-entra-id-azure-ad-sso-and-mfa-for-owa-outlook-web-app.html` }],
    },
  },
  {
    slug: 'sharepoint-sso-mfa', name: 'SharePoint Server', vendor: 'Microsoft', short: '地端文件與內部網站，不需 ADFS',
    detail: {
      title: '地端 SharePoint SSO 與 MFA：不需 ADFS',
      desc: '為地端 SharePoint Server 2010 至 2019 加上單一登入與多因素驗證，不需 ADFS，也不必在主機安裝元件。整理 Kerberos 設定與限制。',
      lede: '地端 SharePoint 放著合約、圖面與內部文件。不架 ADFS，也能用公司帳號登入並加上 MFA。',
      scope: [
        { t: '地端 SharePoint Server', d: '原廠設定文件列出 2010、2013、2016 與 2019 版。' },
        { t: '遠端與外部存取', d: '在外面開啟內部網站前，先通過 MFA。' },
        { t: '身分平台', d: '支援 Entra ID、Okta、Cisco Duo、Ping、Google Workspace 等。' },
      ],
      how: [
        { t: '身分平台完成驗證', d: '使用者開啟 SharePoint 時，先導向公司的身分平台登入並完成 MFA。' },
        { t: '取得 Kerberos 票證', d: 'Datawiza 代替使用者向網域控制站取得 Kerberos 票證。' },
        { t: '進入 SharePoint', d: 'SharePoint 接受票證，網站與文件權限維持原設定。' },
      ],
      versions: 'SharePoint Server 2010、2013、2016、2019',
      prep: '需要建立服務帳號、SPN 與 Kerberos 限制委派，並調整 SharePoint 的反向代理與 HTTPS 憑證設定。',
      limits: '雲端的 SharePoint Online 直接使用 Entra ID 的 MFA 即可，不需要這個做法。Office 用戶端直接開檔與同步工具要另外測試。',
      faqs: [
        { q: '我們用的是 Microsoft 365 的 SharePoint，也需要嗎？', a: '不需要。SharePoint Online 本來就使用 Entra ID 登入，直接設定條件式存取與 MFA 即可。這個做法是給自己架設的 SharePoint Server。' },
        { q: '要在 SharePoint 主機上安裝程式嗎？', a: '原廠說明不需要安裝元件或架設 ADFS，但要調整 Kerberos、IIS 與反向代理的設定，需要網域管理員配合。' },
      ],
      sources: [{ t: 'Datawiza：SharePoint On-Premises SSO and MFA', url: `${site}sharepoint-sso-mfa` }, { t: '設定文件：Entra ID 與 SharePoint', url: `${docs}microsoft-entra-id-azure-ad-sso-and-mfa-for-sharepoint.html` }],
    },
  },
];

export const appUrl = (a: DatawizaApp) => a.href ?? `/products/datawiza/${a.slug}/`;
