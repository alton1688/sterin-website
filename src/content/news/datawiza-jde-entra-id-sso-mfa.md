---
title: Oracle JD Edwards 整合 Microsoft Entra ID：用 Datawiza 設定 SSO 與 MFA
slug: datawiza-jde-entra-id-sso-mfa
description: JDE 不改程式，也能用 Microsoft 帳號登入並加上 MFA。整理 Datawiza 部署步驟、HTTP Header 對應與 Server Manager 設定。
date: 2027-01-01
category: 資安
tags: [Datawiza, Oracle JD Edwards, JDE, SSO, MFA, Microsoft Entra ID]
draft: false
---

Oracle JD Edwards EnterpriseOne（JDE）是許多製造業的核心 ERP，但它本身不支援 OIDC、SAML 這類現代登入協定。Datawiza Access Proxy（DAP）的做法是在 JDE 前面放一層反向代理：由它和 Microsoft Entra ID 完成登入，再用 HTTP Header 告訴 JDE「這位使用者是誰」。

## 登入流程怎麼走

1. 使用者開啟 JDE 網址，流量先到 DAP。
2. DAP 檢查有沒有有效的登入狀態，沒有就導向 Microsoft Entra ID。
3. Entra ID 驗證帳號，並套用 MFA 與條件式存取政策。
4. 驗證完成後回到 DAP，DAP 再依自己的存取規則判斷是否放行。
5. DAP 把使用者資訊寫進 HTTP Header，轉送給 JDE，使用者直接進入首頁。

## 開始前要準備

| 項目 | 說明 |
|---|---|
| JDE 版本 | 原廠文件列出支援 v9.0 以上 |
| Microsoft Entra ID | 一個租用戶，以及有應用程式管理權限的帳號 |
| DAP 主機 | 安裝 Docker 與 Docker Compose |
| 帳號 | 使用者已同步或建立在 Entra ID |
| 憑證 | 正式環境使用的 SSL 憑證；測試時可用 Datawiza 自簽憑證 |

## 步驟一：在 Datawiza 管理主控台建立應用程式

登入 Datawiza Cloud Management Console（DCMC），點選 **Getting started**，輸入名稱後新增應用程式：

| 欄位 | 填寫內容 |
|---|---|
| App Type | `WEB` |
| Application URL | 使用者看到的網址，例如 `https://jde.example.com` |
| Listen Port | DAP 監聽的連接埠；沒有負載平衡器時，與對外網址的連接埠相同 |
| Upstream Servers | JDE HTML Server 的位址，例如 `https://10.0.0.122:8080` |

## 步驟二：連接 Microsoft Entra ID

在 **Configure IdP** 畫面填入租用戶資料。DCMC 提供一鍵整合，會透過 Microsoft Graph API 在你的租用戶建立應用程式註冊，不必手動複製 Client ID 與密鑰。

公司用的是 Okta 或 Cisco Duo 也可以，Datawiza 另有對應的身分平台設定文件。帳號還在地端 AD 的公司，請看[JDE 用公司 AD 帳號登入，再加上 Cisco Duo](/news/datawiza-jde-active-directory-cisco-duo-mfa/)。

## 步驟三：部署 Datawiza Access Proxy

建立完成後，畫面會顯示這個環境專用的部署指令，會下載映像檔並產生 Docker Compose 檔。啟動後確認容器狀態：

```bash
docker compose up -d
docker compose ps
```

## 步驟四：設定 JDE 要讀的 HTTP Header

這是最容易漏掉的一步。到 **Applications → Attribute Pass** 新增：

| 欄位 | 值 |
|---|---|
| Field | `email` |
| Expected | `JDE_SSO_UID` |
| Type | `HEADER` |

`JDE_SSO_UID` 的值必須對應得到 JDE 的使用者。如果 JDE 的使用者代碼不是電子郵件，請在 **Mappings** 分頁改用其他身分屬性，並先用幾個測試帳號確認。

## 步驟五：在 JDE Server Manager 開啟單一登入

1. 以管理員登入 EnterpriseOne Server Manager。
2. 在 **Select Instance** 選擇 **EnterpriseOne HTML Server**。
3. 在 **Configuration** 區塊把檢視改成 **Advanced**，點選 **Security**。
4. 勾選 **Enable Oracle Access Manager**。
5. 在 **Oracle Access Manager Sign-Off URL** 填入 `/datawiza/ab-logout`。
6. 在 **Security Server Configuration** 區塊按 **Apply**。
7. 按 **Stop** 停止執行個體；如果提示 `jas.ini` 已過期，先按 **Synchronize Configuration**，再按 **Start**。

這個步驟會重新啟動 HTML Server，請安排在維護時段。

## 步驟六：開啟 MFA

原廠教學示範的是最簡單的做法：在 Entra ID 的 **Properties → Manage security defaults** 啟用安全性預設值。它會影響整個租用戶，不只 JDE。如果公司已經使用條件式存取，應改用條件式存取政策，只針對 JDE 這個應用程式要求多重要素驗證。

## 上線前一定要檢查

- **封鎖直接連線**：JDE 信任 Header 的內容，所以必須只接受來自 DAP 的流量。如果有人能繞過 DAP 直接連到 JDE，就可能偽造 Header 冒用他人身分。
- **換掉自簽憑證**：到應用程式的 **Advanced** 分頁上傳正式憑證。
- **測試登出**：確認登出後，按瀏覽器上一頁不會回到 JDE。
- **準備退回方案**：記錄 Server Manager 原本的設定，並保留管理員的登入方式。

封鎖直接連線與常見錯誤的處理方式，可以接著看 [Datawiza Access Proxy 部署與除錯](/news/datawiza-access-proxy-deployment-troubleshooting/)。

## 參考資料

- [Datawiza：Enable Entra ID SSO and MFA to Oracle JDE](https://docs.datawiza.com/access-proxy/best-practice/microsoft-entra-id-azure-ad-sso-and-mfa-for-oracle-jde-jd-edwards.html)
- [Microsoft Learn：Datawiza 與 Oracle JDE 單一登入](https://learn.microsoft.com/en-us/entra/identity/enterprise-apps/datawiza-sso-oracle-jde)

本文依 2027 年 1 月 1 日的原廠文件整理，畫面與欄位名稱可能隨版本調整。

想評估自家 JDE 是否適合這個做法？歡迎看 [Datawiza 產品介紹](/products/datawiza/)，或[預約諮詢](/contact/)。
