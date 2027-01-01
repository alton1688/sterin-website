---
title: Cisco Duo SSO 設定教學：串接 Active Directory 與 SAML 應用程式
slug: cisco-duo-sso-active-directory-saml
description: 用公司的 AD 帳號登入雲端服務並加上 MFA。說明 Duo SSO 的 Authentication Proxy、網域驗證、LDAPS 與 SAML 欄位設定。
date: 2027-01-01
category: 資安
tags: [Cisco Duo, SSO, SAML, Active Directory, MFA]
draft: false
---

Duo Single Sign-On（Duo SSO）是雲端的身分提供者。員工用原本的 Active Directory（AD）帳號登入一次，通過 Duo 的多因素驗證，就能使用多個支援 SAML 2.0 或 OIDC 的應用程式。Duo Essentials、Advantage 與 Premier 方案都包含這項功能。

## 開始前要準備

- Duo 管理員帳號。SSO 設定頁需要 **Owner** 角色。
- 至少一台 Windows 或 Linux 伺服器安裝 Duo Authentication Proxy；原廠建議三台做備援。
- 可以新增 DNS TXT 紀錄的權限，用來驗證公司的信箱網域。
- 伺服器能連到網域控制站，並能以 443 連接埠連外。

不建議把 Authentication Proxy 裝在網域控制站或 NPS 伺服器上，容易發生連接埠衝突。

## 步驟一：安裝 Authentication Proxy

Duo SSO 要求 6.5.1 以上版本。Windows 可以用靜默安裝：

```bat
duoauthproxy-version.exe /S
```

設定檔 `authproxy.cfg` 的位置：

| 系統 | 路徑 |
|---|---|
| Windows | `C:\Program Files\Duo Security Authentication Proxy\conf` |
| Linux | `/opt/duoauthproxy/conf` |

## 步驟二：連接 Duo SSO

1. 在 Duo Admin Panel 進入 **Applications → SSO Settings**，新增 Active Directory 驗證來源。
2. 點選 **Add Authentication Proxy**，複製畫面提供的 SSO 區段，貼到 `authproxy.cfg`。
3. 執行畫面產生的連線指令，再按 **Run test** 確認連線成功。

修改設定檔後要重新啟動服務：

```bat
authproxyctl restart
```

```bash
/opt/duoauthproxy/bin/authproxyctl restart
```

## 步驟三：設定 Active Directory

| 欄位 | 說明 |
|---|---|
| Domain Controller(s) | 單一網域用 389（LDAP／STARTTLS）或 636（LDAPS）；整個樹系用 Global Catalog 3268 或 3269 |
| Base DN | 使用者所在的位置，例如 `DC=example,DC=com` |
| Authentication type | Integrated、NTLMv2 或 Plain |
| Transport type | 建議選 LDAPS 或 STARTTLS |

幾個選擇重點：

- **Integrated** 不需要服務帳號，但 Proxy 必須是已加入網域的 Windows 主機。
- **Plain** 相容性最高，但一定要搭配 LDAPS 或 STARTTLS，避免密碼以明文傳輸。
- Transport type 的預設值是未加密的 Clear，記得修改。
- 想讓員工在登入時重設過期密碼，必須使用 LDAPS 或 STARTTLS，而且不能使用 Global Catalog 連接埠。

填完後按 **Run tests**，再儲存。

## 步驟四：驗證信箱網域

在 SSO 設定頁的 **Permitted Domains** 點選 **Add Email Domain**，把畫面提供的 TXT 紀錄加到公司的公開 DNS，再按 **Verify**。子網域要分別驗證。

沒有驗證的網域，員工登入會直接被拒絕。

## 步驟五：新增 SAML 應用程式

到 **Applications → Application Catalog**。常見的雲端服務多半有現成項目；找不到時，選標示 SSO 的 **Generic SAML Service Provider**。

把 Duo 的資料提供給應用程式：Entity ID、Single Sign-On URL 與憑證，或直接提供 Metadata URL。再把應用程式的資料填回 Duo：

| Duo 欄位 | 填寫內容 |
|---|---|
| Entity ID | 應用程式的識別碼 |
| Assertion Consumer Service (ACS) URL | 應用程式接收 SAML 回應的網址 |
| NameID format／attribute | 通常是電子郵件 |
| Signature Algorithm | 預設 SHA-256 |
| Map attributes | 應用程式要求的欄位，例如姓名、部門 |

Duo 預設會對應這些 AD 屬性：

| Duo 屬性 | Active Directory |
|---|---|
| Username | `sAMAccountName` |
| Email Address | `mail` |
| Display Name | `displayName` |
| First Name | `givenName` |
| Last Name | `sn` |

## 步驟六：開放使用者存取

這一步很容易漏掉。新建立的應用程式預設**沒有任何使用者可以登入**，要在 **User access** 指定群組或全部使用者。建議先指定一個測試群組。

## 登入失敗時先檢查

1. 使用者是否在 **User access** 允許的群組裡。
2. 信箱網域是否顯示 Verified。
3. AD 帳號的 `mail` 屬性是否有值，而且沒有重複。
4. 應用程式要求的屬性名稱，大小寫是否完全一致。
5. Authentication Proxy 是否正常，可以執行連線檢查工具：

```bat
"C:\Program Files\Duo Security Authentication Proxy\bin\authproxy_connectivity_tool.exe"
```

```bash
sudo /opt/duoauthproxy/bin/authproxy_connectivity_tool
```

## 參考資料

- [Duo：Duo Single Sign-On](https://duo.com/docs/sso)
- [Duo：Generic SAML Service Provider](https://duo.com/docs/sso-generic)
- [Duo：Authentication Proxy Reference](https://duo.com/docs/authproxy-reference)

本文依 2027 年 1 月 1 日的原廠文件整理，畫面與欄位名稱可能隨版本調整。

系統不支援 SAML？可以看[舊系統不改程式加上 MFA](/news/datawiza-mfa-legacy-web-app/)。想了解方案與導入方式，歡迎看 [Cisco Duo 產品介紹](/products/cisco-duo/)，或[預約諮詢](/contact/)。
