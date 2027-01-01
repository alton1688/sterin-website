---
title: Fortinet FortiGate VPN 加上 Cisco Duo MFA：先看 FortiOS 版本再選做法
slug: cisco-duo-fortinet-fortigate-vpn-mfa
description: FortiGate VPN 只靠密碼並不安全。用一張架構圖說明如何加上 Cisco Duo 手機確認，並比較 IPsec 搭配 SAML 與 SSL VPN 搭配 RADIUS 兩種做法。
date: 2027-01-02
category: 資安
tags: [Cisco Duo, Fortinet, FortiGate, FortiClient, VPN, SAML, RADIUS, MFA]
draft: false
---

**先說結論：選擇哪一種做法，要先看 FortiOS 版本。7.6.3 以上用 IPsec VPN 搭配 Duo SSO（SAML）；較舊版本仍在使用 SSL VPN，就用 RADIUS。** 兩種做法都能讓員工輸入密碼後，再用手機確認是本人。

## 為什麼版本這麼重要

Fortinet 從 **FortiOS 7.6.3 起，移除了 SSL VPN 的通道模式**，改用 IPsec VPN，而且舊設定不會自動轉換。如果公司還在用 SSL VPN，直接升級後員工會無法連線。

所以規劃 MFA 時，請把 VPN 遷移一起考慮，不要先花時間設定一套即將淘汰的做法。

| 比較 | IPsec＋Duo SSO（SAML） | SSL VPN＋RADIUS |
|---|---|---|
| FortiOS 版本 | Duo 文件要求 7.6.3 以上 | 仍支援 SSL VPN 通道模式的舊版 |
| 登入畫面 | 網頁式 Duo 登入 | FortiClient 的帳號密碼欄位 |
| 使用者自行註冊 | 支援 | 不支援，要事先建立 |
| 公司內要架設 | 帳號在 AD 時，需要 Duo Authentication Proxy | 一定要有 Duo Authentication Proxy |
| 適合 | 新導入，或準備升級的公司 | 暫時不能升級的公司 |

上方的架構圖是建議的 SAML 做法。

## 做法一：IPsec VPN＋Duo SSO

### 開始前要準備

- FortiOS 7.6.3 以上，並已建立可以連線的 IPsec 遠端存取通道
- FortiClient：Fortinet 文件說明 SAML 需要 7.2.4 以上，而且只支援 IKEv2
- Duo Essentials 以上的版本，並已[設定好 Duo SSO 驗證來源](/news/cisco-duo-sso-active-directory-saml/)
- AD 帳號的 `mail` 欄位有值

### 1. 在 Duo 建立應用程式

到 **Applications → Application Catalog**，新增標示 SSO 的 **Fortinet FortiGate**。在 **User access** 指定測試群組，並下載憑證。

### 2. 在 FortiGate 匯入憑證

到 **System → Certificates**，選擇 **Create/Import → Remote Certificate**，上傳剛才下載的 Duo 憑證。

### 3. 建立單一登入設定

到 **User & Authentication → Single Sign-On** 新增設定，再和 Duo 後台互相填入資料：

| 方向 | 要複製的欄位 |
|---|---|
| Duo → FortiGate | Entity ID、Assertion consumer service URL、Single logout service URL |
| FortiGate → Duo | Entity ID、Assertion consumer service URL |

另外填入兩個屬性，**大小寫必須完全一致**：

- 識別使用者的屬性：`Username`
- 識別群組的屬性：`groups`

### 4. 把 SAML 綁定到對外介面

這一步只能用指令完成。把介面名稱和設定名稱換成自己的：

```text
config system interface
    edit "wan1"
        set ike-saml-server "duo-sso"
    next
end
```

`wan1` 是 FortiClient 連線進來的介面，`duo-sso` 是步驟 3 取的名稱。漏掉這一步時，常見的錯誤訊息是「No SAML method found」。

### 5. 對應群組

這是必要步驟。在 FortiGate 的 **User Groups** 加入剛才建立的單一登入伺服器，再回到 Duo，把 FortiGate 群組名稱對應到 Duo 群組。

### 6. 測試

在 FortiClient 選擇這條 VPN，按 **SAML Login**，完成 Duo 登入與手機確認。

要使用安全金鑰或指紋等驗證方式，建議設定成以外部瀏覽器登入，並使用 FortiClient 7.0.1 以上。

## 做法二：SSL VPN＋RADIUS

暫時無法升級時使用。在公司內安裝 Duo Authentication Proxy，`authproxy.cfg` 範例：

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
force_message_authenticator=true
```

最後一行適用於 FortiOS 7.2.10、7.4.5，或準備升級到這些版本的設備。

接著在 FortiGate 新增 RADIUS 伺服器，驗證協定選 **PAP**，再加入 VPN 的使用者群組與防火牆政策。

### 一定要調整逾時

FortiGate 預設只等 5 秒，員工來不及拿手機確認。Duo 建議至少設為 60 秒：

```text
config system global
    set remoteauthtimeout 60
end
```

### failmode 怎麼選

原廠預設是 `safe`：連不到 Duo 時，密碼正確就放行。改成 `secure` 會全部拒絕，較安全，但要準備備援線路和緊急登入方式。

## 上線前檢查

- 密碼正確，但在手機上按拒絕，確認無法連線。
- 沒有加入 Duo 群組的帳號，確認無法連線。
- 停用舊的、只靠密碼的 VPN 群組，避免留下後門。
- 本機管理員與緊急帳號，要有保管與使用紀錄。
- 修改前備份 FortiGate 設定，並安排維護時段。

FortiGate 的**管理後台登入**是另一項設定，VPN 加上 MFA 不會自動保護管理後台，建議一併規劃。

## 參考資料

- [Duo：Single Sign-On for Fortinet FortiGate VPN IPsec and FortiClient](https://duo.com/docs/sso-fortinet-fortigate)
- [Duo：Fortinet FortiGate SSL VPN with RADIUS](https://duo.com/docs/fortinet)
- [Fortinet：SSL VPN tunnel mode replaced with IPsec VPN](https://docs.fortinet.com/document/fortigate/7.6.3/fortios-release-notes/173430/ssl-vpn-tunnel-mode-no-longer-supported)
- [Fortinet：SAML-based authentication for FortiClient remote access](https://docs.fortinet.com/document/fortigate/7.6.4/administration-guide/951346/saml-based-authentication-for-forticlient-remote-access-dialup-ipsec-vpn-clients)

本文依 2027 年 1 月 2 日查詢的原廠文件整理，畫面與欄位名稱可能隨版本調整。

使用 Cisco VPN 的公司，請看[Cisco VPN 加上 Duo MFA](/news/cisco-duo-vpn-asa-saml-mfa/)。不確定自己的版本適合哪一種？看 [Cisco Duo 產品介紹](/products/cisco-duo/)，或[預約諮詢](/contact/)。
