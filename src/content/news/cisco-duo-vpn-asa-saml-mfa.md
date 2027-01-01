---
title: Cisco VPN 加上 Duo MFA：ASA 與 Secure Client 的 SAML SSO 設定指令
slug: cisco-duo-vpn-asa-saml-mfa
description: Cisco ASA VPN 用 SAML 整合 Duo SSO 的設定指令與版本需求，並比較 RADIUS 做法與 failmode 的選擇。
date: 2027-01-01
updated: 2027-01-02
category: 資安
tags: [Cisco Duo, VPN, Cisco ASA, Secure Client, SAML, RADIUS, MFA]
youtube: https://www.youtube.com/watch?v=5Y_vdIzWrQQ
draft: false
---

VPN 是遠端工作的大門。為 Cisco ASA 的 Secure Client（原 AnyConnect）加上 Duo MFA，主要有兩種做法：

| 比較 | SAML（Duo SSO） | RADIUS（Authentication Proxy） |
|---|---|---|
| 登入畫面 | 網頁式 Duo Universal Prompt | 一般的帳號密碼欄位 |
| 使用者自行註冊 | 支援 | 不支援 |
| 驗證碼推送（Verified Duo Push） | 支援 | 不支援 |
| ASA 版本 | 9.7.1.24、9.8.2.28、9.9.2.1 以上，或 9.10 以後 | 較舊的版本也能使用 |
| 用戶端 | AnyConnect 4.6 以上或 Secure Client | 較舊的版本也能使用 |

設備版本允許的話，建議使用 SAML。上方的架構圖就是 SAML 的流程；RADIUS 做法則是由 VPN 設備先把帳密送到公司內的 Duo Authentication Proxy，再由它通知手機確認。

## 先確認你的設備

| 設備 | 可以用 SAML 的版本 | 較舊的版本 |
|---|---|---|
| Cisco ASA | 9.7.1.24、9.8.2.28、9.9.2.1 以上，或 9.10 以後 | 改用 RADIUS（8.3 以上） |
| Cisco FTD（Firepower） | 6.7.0 以上，並由 6.7.0 以上的 FMC 管理 | 改用 RADIUS（6.3.0 以上，由 FMC 管理） |

下面的指令適用於 ASA。FTD 在 FMC 畫面設定，步驟請看文末的原廠文件。使用 FortiGate 的公司，請看[Fortinet VPN 加上 Duo MFA](/news/cisco-duo-fortinet-fortigate-vpn-mfa/)。

## 做法一：SAML SSO

先完成 Duo SSO 的驗證來源設定，可以參考 [Duo SSO 串接 Active Directory](/news/cisco-duo-sso-active-directory-saml/)。

### 1. 建立 Duo 應用程式

在 Duo Admin Panel 的 **Applications → Application Catalog** 新增標示 SSO 的 **Cisco ASA**，在 **User access** 指定測試群組，並記下 Entity ID、Sign In URL 與 Sign Out URL。

### 2. 匯入 Duo 憑證

```text
configure terminal
crypto ca trustpoint Duo_Single_SignOn
 enrollment terminal
crypto ca authenticate Duo_Single_SignOn
```

貼上從 Duo 複製的憑證，另起一行輸入 `quit`，再輸入 `yes` 接受。接著查詢 ASA 自己的 SSL 憑證名稱，下一步會用到：

```text
show crypto ca trustpoints
```

### 3. 加入 SAML 身分提供者

把網址換成 Duo 後台顯示的值：

```text
webvpn
 saml idp https://sso-xxxx.sso.duosecurity.com/saml2/sp/DIXXXX/metadata
  url sign-in https://sso-xxxx.sso.duosecurity.com/saml2/sp/DIXXXX/sso
  url sign-out https://sso-xxxx.sso.duosecurity.com/saml2/sp/DIXXXX/slo
  base-url https://vpn.example.com
  trustpoint idp Duo_Single_SignOn
  trustpoint sp SSL_Cert_For_Site
  timeout assertion 300
  no force re-authentication
```

### 4. 建立 Tunnel Group

建議新增一個獨立的群組來測試，不要直接修改現有的：

```text
webvpn
 tunnel-group-list enable
tunnel-group duo-sso type remote-access
tunnel-group duo-sso webvpn-attributes
 authentication saml
 group-alias Duo-SSO enable
 saml identity-provider https://sso-xxxx.sso.duosecurity.com/saml2/sp/DIXXXX/metadata
```

位址集區、群組原則等其他設定，請依現有環境補齊。

### 5. 回到 Duo 完成設定

在 **Service Provider** 區塊填入：

- **Base URL**：只填主機名稱，例如 `vpn.example.com`。
- **Tunnel Group**：例如 `duo-sso`，大小寫必須和 ASA 完全一致。

ASA 使用電子郵件屬性識別使用者，請確認 AD 帳號的 `mail` 欄位有值。

### 6. 測試後再切換

用 Secure Client 選擇新的群組，應該會看到 Duo 登入頁。確認正常，再執行 `write memory` 儲存，並安排使用者分批改用。

要使用安全金鑰或 Touch ID，需要 ASA 9.17 以上、啟用外部瀏覽器，以及 AnyConnect 4.10.04065 以上或 Secure Client。

## 做法二：RADIUS

文章開頭的影片（5 分 53 秒）示範的就是 RADIUS 做法，可以搭配下面的設定一起看。

ASA 版本較舊時，可以使用 Duo Authentication Proxy。`authproxy.cfg` 範例：

```ini
[ad_client]
host=10.0.0.10
service_account_username=duoservice
service_account_password=<密碼>
search_dn=DC=example,DC=com

[radius_server_auto]
ikey=DIXXXXXXXXXXXXXXXXXX
skey=<Secret key>
api_host=api-XXXXXXXX.duosecurity.com
radius_ip_1=10.0.0.1
radius_secret_1=<RADIUS 共用密鑰>
client=ad_client
port=1812
failmode=secure
```

密碼與密鑰不要使用 `#` 或 `;`，這兩個符號會被當成註解開頭，造成內容被截斷。

Windows 主機可以把設定檔裡的密碼全部加密。執行前先備份設定檔，並妥善保管備份：

```bat
"C:\Program Files\Duo Security Authentication Proxy\bin\authproxy_passwd.exe" --whole-config
```

另外，原廠建議把 AnyConnect 的驗證逾時調到 60 秒，讓使用者有時間拿手機確認。

### failmode 怎麼選

| 設定 | 連不到 Duo 時 | 考量 |
|---|---|---|
| `safe`（預設） | 密碼正確就放行 | 不中斷工作，但 MFA 暫時失效 |
| `secure` | 全部拒絕 | 較安全，但要準備備援 |

VPN 通往內部網路，建議評估使用 `secure`，並準備第二條對外線路和緊急登入方式。

## 定期維護

- **SSL 憑證更新時**，記得同步更新 ASA 設定中的 `trustpoint sp`，否則 SAML 登入會失敗。
- 每季檢查一次 Duo 的驗證紀錄，停用離職人員與長期未使用的帳號。

## 參考資料

- [Duo：Single Sign-On for Cisco ASA with Secure Client](https://duo.com/docs/sso-ciscoasa)
- [Duo：Cisco AnyConnect／Secure Client 整合方式總覽](https://duo.com/docs/cisco)
- [Duo：Single Sign-On for Cisco Firepower](https://duo.com/docs/sso-ciscofirepower)
- [Duo：Duo for AnyConnect VPN](https://duo.com/product/remote-access/vpn-protection/duo-for-cisco-anyconnect-vpn)
- [Duo：Cisco ASA with RADIUS](https://duo.com/docs/ciscoasa-radius)
- [Duo：Authentication Proxy Reference](https://duo.com/docs/authproxy-reference)

本文依 2027 年 1 月 2 日查詢的原廠文件整理。修改 VPN 設定前，請先備份設定檔並安排維護時段。

想為現有 VPN 加上 MFA？歡迎看 [Cisco Duo 產品介紹](/products/cisco-duo/)，或[預約諮詢](/contact/)。
