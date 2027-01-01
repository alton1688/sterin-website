---
title: 舊系統不改程式加上 MFA：Datawiza 多因素驗證設定教學
slug: datawiza-mfa-legacy-web-app
description: 自建系統、舊版 ERP 沒有 SSO，也沒有原始碼可以改，仍然能加上 MFA。一步步說明 Datawiza MFA 的設定、使用者匯入、驗證器綁定與重設方式。
date: 2027-01-01
category: 資安
tags: [Datawiza, MFA, 2FA, 舊系統, ERP]
draft: false
---

很多內部系統是十年前委外開發的，原廠已經不維護，也沒有人敢改登入程式。但客戶稽核、網路保險或 ISO 27001 都可能要求加上多因素驗證（MFA）。

Datawiza 有兩種做法，差別在於公司有沒有統一的身分平台：

| 做法 | 適合的情況 | 使用者體驗 |
|---|---|---|
| SSO 加 MFA | 已有 Microsoft Entra ID、Okta 或 Cisco Duo | 用公司帳號登入，MFA 由身分平台執行 |
| Datawiza MFA | 沒有身分平台，或想保留系統原本的帳號密碼 | 照原本方式登入，之後多一道驗證 |

這篇說明第二種做法。

## 運作方式

Datawiza Access Proxy（DAP）放在系統前面。使用者照常輸入原系統的帳號密碼，登入成功後，DAP 會要求完成 MFA，通過才能繼續使用。原系統的程式與資料庫都不需要修改。

## 第一部分：管理主控台設定

### 1. 建立 Deployment 與應用程式

登入 Datawiza Cloud Management Console（DCMC），在 **Deployments** 點選 **+ CREATE DEPLOYMENT**，再到 **Applications** 點選 **Create Application**：

| 欄位 | 範例 |
|---|---|
| App Type | `WEB` |
| Application URL | `https://erp.example.com` |
| SSL | 啟用；測試時可先用 Datawiza 自簽憑證 |
| Listen Port | `443` |
| Upstream Servers | `Custom Upstream` |
| Custom Upstream Server Address | 原系統位址，例如 `http://10.0.1.85:8000` |

### 2. 調整存取規則

到 **Rules** 分頁編輯預設規則，把 **Rule Type** 改成 **Not Protected**。

這一步常讓人疑惑：不是要加強保護嗎？這裡的 Protected 是指「先到身分平台登入」。這個做法沒有身分平台，所以要讓使用者先看到原系統的登入頁，MFA 則由下一步負責。

### 3. 啟用 Datawiza MFA

到 **Advanced** 分頁，在 **Advanced Settings** 選 **MFA**，點選 **Create MFA Configuration**，輸入名稱，提供者選 **DATAWIZA**。

### 4. 產生金鑰並啟動

1. 在 **Deployment Detail** 的 **Provisioning Keys** 分頁點選 **Create Provisioning Key**。
2. 保存 `PROVISIONING_KEY` 與 `PROVISIONING_SECRET`，當成密碼管理，不要放進程式庫或群組聊天。
3. 到 **Quick Start** 分頁，依畫面指令安裝 Docker、產生 `docker-compose.yaml` 並啟動。

## 第二部分：建立 MFA 使用者

有三種方式，可以搭配使用：

- **手動新增**：在 **Users** 點選 **+ CREATE USER**，適合試行階段。
- **CSV 匯入**：`username` 與 `email` 必填，`groups` 選填。
- **JIT 自動建立**：使用者第一次登入時自動建立資料，並直接進入綁定畫面。

CSV 格式如下：

```csv
username,email,groups
amy.chen,amy.chen@example.com,finance
ben.lin,ben.lin@example.com,warehouse
```

如果啟用「Automatically send an authenticator setup link via email」，使用者會收到含 QR Code 的信，用 Google Authenticator 或 Microsoft Authenticator 掃描就能完成綁定。沒有啟用的話，使用者會在第一次登入時完成綁定。

## 員工換手機怎麼辦

這是上線後最常遇到的狀況，建議先寫進 IT 服務流程：

1. 到 **MFA → Users** 找到使用者，點選 **⋮** 再選 **Edit**。
2. 在 **Authentication Methods** 分頁勾選舊的驗證方式，按 **Delete**。
3. 使用者下次登入會自動進入重新綁定畫面；也可以由管理員按 **Register Authenticator** 寄出設定信，或按 **Register Email OTP** 改用電子郵件驗證碼。

重設之前，務必用電話或當面確認是本人。假冒員工要求重設 MFA，是常見的社交工程手法。

## 導入建議

1. 先選一個使用人數少、但資料敏感的系統試行。
2. 確認原系統只接受來自 DAP 的連線，否則使用者可以繞過 MFA。
3. 列出非人員登入的程式，例如排程、API、條碼機，先測試它們會不會被擋。
4. 全面啟用前一週，寄出附截圖的操作說明。

## 參考資料

- [Datawiza：Add Datawiza MFA (2FA) to a web app](https://docs.datawiza.com/access-proxy/tutorial/datawiza-mfa-for-web-app.html)
- [Datawiza：Reset Multifactor Authentication for Users](https://docs.datawiza.com/access-proxy/datawiza-mfa/reset-multifactor-authentication-for-users.html)

本文依 2027 年 1 月 1 日的原廠文件整理，畫面與欄位名稱可能隨版本調整。

不確定自家系統適合哪一種做法？歡迎看 [Datawiza 產品介紹](/products/datawiza/)，或[預約諮詢](/contact/)。
