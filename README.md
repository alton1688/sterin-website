# 史特林有限公司 STERIN 官網

**官方網站：<https://www.sterin.tw>**

史特林有限公司（STERIN）提供 AI 與系統整合顧問服務：AI 轉型、流程自動化、Oracle JD Edwards 與 Magic xpi 系統整合、Cisco Duo／Datawiza 零信任資安、ESG 碳管理與企業內訓。這個儲存庫存放官網原始碼，以下是維護說明。

Astro 靜態網站 + Pages CMS 後台 + GitHub Pages 免費託管 + n8n／HubSpot 名單自動化。

| 功能 | 做法 |
|---|---|
| 網站 | Astro（靜態 HTML，速度快、幾乎不需維護、無外掛資安問題） |
| 託管 | GitHub Pages，推送到 `main` 由 GitHub Actions 自動發布 |
| 部落格／最新消息 | `src/content/news/*.md`，用 Pages CMS 網頁後台發文 |
| 即時通訊 | 右下角浮動按鈕：LINE、WhatsApp、Messenger、WeChat、表單 |
| 名單自動化 | 表單 → n8n Webhook → HubSpot 建立聯絡人 → LINE 通知你 → 自動回信給客戶 |
| SEO | 每頁標題與描述、canonical、Open Graph、sitemap、RSS、麵包屑 |
| AI 搜尋（GEO） | JSON-LD 結構化資料（公司、創辦人、服務、FAQ、文章）、`/llms.txt`、`robots.txt` 允許 AI 爬蟲 |

---

## 一、第一次上線（約 15 分鐘）

1. 在 GitHub 建立新儲存庫，例如 `sterin-website`（Public）。
2. 把整個資料夾上傳（或 `git push`）到 `main` 分支。
3. 儲存庫 → **Settings → Pages → Build and deployment → Source** 選 **GitHub Actions**。
4. 到 **Actions** 分頁等「Deploy to GitHub Pages」跑完（綠勾），網站就上線在 `https://你的帳號.github.io/sterin-website/`。

### 綁定自訂網域（強烈建議，例如 `www.sterin.tw`）
1. 到網域商的 DNS 新增 `CNAME`：`www` → `你的帳號.github.io`。
2. GitHub → Settings → Pages → **Custom domain** 填入 `www.sterin.tw`，勾選 **Enforce HTTPS**。
3. 到 Actions 手動重跑一次部署（Run workflow），網址就會自動改成自訂網域。
4. 自訂網域對 SEO 與品牌信任都比較好，文章內插入的圖片路徑也最單純。

---

## 二、修改公司資訊

幾乎所有資訊都集中在三個檔案，直接在 GitHub 網頁上按鉛筆圖示就能改：

- `src/config.ts`：公司名稱、聯絡方式、LINE／WhatsApp／WeChat、n8n Webhook、HubSpot ID、GA4
- `src/data/services.ts`：服務項目內容與 FAQ
- `src/data/products.ts`：代理產品（有 `detail` 的產品會自動產生介紹頁 `/products/<slug>/`）
- `src/data/videos.ts`：YouTube 影片清單，以及每支影片要嵌入哪些頁面
- 培訓照片：在 Pages CMS「培訓照片」上傳，首頁與關於頁會自動出現
- `src/data/solutions.ts`：JDE 解決方案（每項自動產生 `/products/jde/<slug>/`），畫面圖片放在 `public/images/solutions/`
- `public/images/logo-2027.png`、`logo-white-2027.png`（更換 logo 時請換新檔名，訪客才不會看到暫存的舊圖）：網站 logo（淺色底／深色底）

創辦人照片：首頁頭像替換 `public/images/alton.webp`（正方形），關於頁替換 `public/images/alton-about.webp`（直式 4:5）。

---

## 三、用後台發布最新消息（Pages CMS）

1. 打開網站的 `/admin/` 頁（或 <https://app.pagescms.org>），用 GitHub 帳號登入並授權這個儲存庫。
2. 左側選「最新消息／文章」→ **Add an entry**。
3. 填標題、網址代稱（英文，例如 `jde-ai-ocr-demo`）、摘要、分類、內文，可上傳封面圖、貼 YouTube 網址。
4. 按 **Save**，系統會自動 commit 到 GitHub，約 1–2 分鐘後網站更新。
5. 想先存著不公開，勾選「草稿」。

> 也可以直接在 GitHub 的 `src/content/news/` 新增 `.md` 檔，格式參考現有文章。

---

## 四、n8n + HubSpot 名單自動化

### 4-1 HubSpot
1. 註冊 HubSpot 免費版（Free CRM）。
2. **Settings → Integrations → Private Apps → Create**，權限勾選 `crm.objects.contacts.read`、`crm.objects.contacts.write`，複製 Access token。
3. （選用）**Settings → Account details** 複製 Portal ID，填到 `src/config.ts` 的 `hubspotPortalId`，可追蹤訪客瀏覽了哪些頁面。

### 4-2 n8n
1. 匯入 `n8n/sterin-lead-to-hubspot.json`（Workflows → Import from file）。
2. 建立憑證：
   - **HubSpot App Token**：貼上 Private App token，套用到「HubSpot 建立／更新聯絡人」。
   - **Header Auth**（LINE）：Name `Authorization`，Value `Bearer 你的 LINE Channel Access Token`，套用到「LINE 通知 Alton」。
   - **SMTP**：套用到「自動回信給客戶」（Gmail 需使用應用程式密碼）。
3. 把 `YOUR_LINE_USER_ID` 換成你的 LINE User ID（LINE Developers 後台的 Messaging API channel → Basic settings 可看到 Your user ID）。
4. 「官網表單 Webhook」節點的 Allowed Origins 建議從 `*` 改成你的網址，例如 `https://www.sterin.tw`。
5. 啟用（Active）後，複製 **Production URL** 貼到 `src/config.ts` 的 `n8nLeadWebhook`。
6. 推送到 GitHub，表單就會開始寫入 HubSpot。

> LINE Notify 已於 2025 年停止服務，所以這裡用 LINE Messaging API 推播。建議同時申請一個 **LINE 官方帳號**，把 `config.ts` 的 `lineUrl` 改成官方帳號連結（`https://lin.ee/...`），客戶對話、自動回覆與群發都會比個人帳號好管理。

`n8n/sterin-new-post-notify.json`：每小時檢查官網 RSS，有新文章就傳 LINE 給你，附上可轉貼到 Facebook／LINE 群組的文案。把 `https://YOUR-SITE/rss.xml` 改成 `https://www.sterin.tw/rss.xml`即可。

### 沒有設定 n8n 時
表單會自動改為開啟訪客的 Email 草稿，網站仍可正常使用。

---

## 五、讓客戶與 AI 找得到你（上線後必做）

1. **Google Search Console**：新增網站 → 提交 `sitemap-index.xml`。
2. **Bing Webmaster Tools**：可直接從 Search Console 匯入（ChatGPT 搜尋大量使用 Bing 索引）。
3. **Google 商家檔案**：建立「史特林有限公司」，網址填官網，服務地區填台中與中部縣市。
4. 在 YouTube 影片說明、Facebook、LinkedIn 個人簡介都放官網連結；文章也嵌入你的 YouTube 影片，互相導流。
5. 每月至少發 2 篇文章，主題用客戶真的會搜尋的問題當標題，例如「中小企業導入 AI 要多少錢」「JDE 資料庫太大怎麼辦」。
6. 每篇文章用清楚的小標題、條列與 FAQ，AI 搜尋最容易引用這種格式。

---

## 本機開發（選用）

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # 輸出到 dist/
```
