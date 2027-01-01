---
title: JDE 用公司 AD 帳號登入，再加上 Cisco Duo 手機驗證
slug: datawiza-jde-active-directory-cisco-duo-mfa
description: 公司帳號還在地端 Active Directory、沒有使用 Microsoft Entra ID，也能為 JDE 加上 SSO 與 MFA。用一張架構圖說明運作方式，並整理設定步驟。
date: 2027-01-02
category: 資安
tags: [Datawiza, Cisco Duo, Oracle JD Edwards, JDE, Active Directory, SSO, MFA]
draft: false
---

**先說結論：公司帳號放在地端 Active Directory（AD），不必先搬到雲端，也可以為 JDE 加上手機驗證。** 員工用原本的 AD 帳號密碼登入，在手機上按確認，就能進入 JDE，不需要修改 JDE 程式碼。

如果公司已經使用 Microsoft 365，建議先看[JDE 整合 Microsoft Entra ID](/news/datawiza-jde-entra-id-sso-mfa/)，可能不需要另外購買 Duo。

## 每個元件負責什麼

| 元件 | 負責的事 | 放在哪裡 |
|---|---|---|
| Datawiza Access Proxy | 擋在 JDE 前面，沒登入就不放行 | 公司機房或雲端主機 |
| Cisco Duo Single Sign-On | 顯示登入畫面，並要求手機確認 | Duo 雲端 |
| Duo Authentication Proxy | 讓 Duo 能向公司 AD 核對帳密 | 公司內部的 Windows 或 Linux 主機 |
| Active Directory | 保存原有的員工帳號 | 公司內部 |
| Oracle JDE | 依原本的角色與權限運作 | 維持現狀 |

名稱很像的兩個代理不要搞混：**Datawiza 的代理面對使用者，Duo 的代理面對 AD。**

## 開始前要準備

- Duo 管理員帳號，以及 Datawiza 管理主控台帳號
- 一台可以連到 AD 的主機，安裝 Duo Authentication Proxy
- 一台安裝 Docker 與 Docker Compose 的主機，執行 Datawiza
- 公司電子郵件網域的 DNS 管理權限
- JDE 9.0 以上，以及 Server Manager 管理權限
- AD 帳號與 JDE 使用者代碼的對照表

## 步驟一：讓 Duo 連上公司 AD

1. 在 Duo Admin Panel 啟用 **Single Sign-On**，驗證來源選擇 **Active Directory**。
2. 安裝 Duo Authentication Proxy。原廠文件要求 5.5.1 以上，建議直接使用最新版。
3. 確認這台主機能以 LDAP／LDAPS 連到網域控制站（通常是 389／636），並能對外連線 443。
4. 依畫面指示更新 `authproxy.cfg`，執行連線指令，再按 **Run test** 確認。

`authproxy.cfg` 可能包含服務帳號密碼，請限制檔案的讀取權限。

## 步驟二：驗證公司的電子郵件網域

在 Duo 加入公司網域，再到 DNS 新增畫面提供的 TXT 紀錄，最後按 **Verify**。

這一步不能省略。網域沒有通過驗證時，Duo 會拒絕登入，也不會把帳密送去 AD 核對。

## 步驟三：在 Duo 建立應用程式

1. 在 **Applications** 搜尋 **Generic OIDC Relying Party**，選擇由 Duo 提供 SSO 的版本。
2. 記下 **Client ID**、**Client Secret** 與 **Issuer**。
3. 填入登入後的導回網址：

```text
https://jde.example.com/datawiza/authorization-code/callback
```

原廠教學用 `localhost:9772` 測試，正式環境要換成員工實際使用的 JDE 網址。下一步要用電子郵件辨識使用者，所以 scope 也要包含 `email`。

## 步驟四：在 Datawiza 連接 Duo 與 JDE

| 欄位 | 填寫內容 |
|---|---|
| App Type | `WEB` |
| Application URL | 員工使用的 JDE 網址 |
| Upstream Servers | JDE HTML Server 的內部位址 |
| Protocol | `OIDC` |
| Identity Provider | `Generic` |
| Client ID、Client Secret、Issuer | 步驟三取得的資料 |

接著依畫面提供的指令啟動 Datawiza Access Proxy。

## 步驟五：讓 JDE 認得登入的人

1. 在 Datawiza 的 **Attribute Pass**，把電子郵件對應到 `JDE_SSO_UID`，類型選 `HEADER`。
2. 在 JDE Server Manager 開啟單一登入，並重新啟動 HTML Server。

這兩項和使用 Entra ID 時相同，詳細畫面請看[JDE 整合 Microsoft Entra ID](/news/datawiza-jde-entra-id-sso-mfa/)的步驟四與步驟五。JDE 使用者代碼不是電子郵件時，要改用其他屬性對應。

## 上線前檢查

- **直接連線已封鎖**：不經過 Datawiza 就打不開 JDE。
- **密碼正確但手機拒絕**：確認無法登入。
- **離職帳號**：在 AD 停用後，確認無法重新登入。
- **驗證代理停機**：Duo Authentication Proxy 停止時，員工就無法登入。正式環境建議至少兩台。
- **手機 App 與系統介接**：不經過瀏覽器登入，要另外設計驗證方式。

## 參考資料

- [Datawiza：Duo 2FA 搭配地端 AD 單一登入](https://docs.datawiza.com/access-proxy/best-practice/cisco-duo-mfa-active-directory-ad-for-web-apps.html)
- [Datawiza：Entra ID SSO 與 MFA 整合 Oracle JDE](https://docs.datawiza.com/access-proxy/best-practice/microsoft-entra-id-azure-ad-sso-and-mfa-for-oracle-jde-jd-edwards.html)

本文依 2027 年 1 月 2 日查詢的兩份原廠文件整理。Duo 與 AD 的部分，原廠以一般網頁應用程式示範；JDE 的部分依 JDE 專屬文件。兩者合併使用時，請先在測試環境完成驗證。

想確認哪一種架構適合貴公司？看 [JDE SSO／MFA 方案](/products/jde/sso-mfa/)，或[預約諮詢](/contact/)。
