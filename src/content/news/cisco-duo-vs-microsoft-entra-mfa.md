---
title: Cisco Duo 和 Microsoft Entra MFA 怎麼選？用五個問題決定
slug: cisco-duo-vs-microsoft-entra-mfa
description: 已經有 Microsoft 365，還需要 Cisco Duo 嗎？從保護範圍、授權費用、VPN 與遠端桌面、舊系統和管理方式比較兩者，並說明什麼情況可以一起使用。
date: 2027-01-02
category: 資安
tags: [Cisco Duo, Microsoft Entra ID, Microsoft 365, MFA, 產品比較]
draft: false
---

**先說結論：只需要保護 Microsoft 365 與雲端服務，先把已經付費的 Microsoft Entra MFA 用好。還要涵蓋 VPN、Windows 遠端桌面、伺服器和舊系統，並希望員工只用一種驗證方式，就適合評估 Cisco Duo。** 兩者不是只能選一個，也可以一起使用。

先說明立場：史特林代理與導入 Cisco Duo。這篇會把適合用 Microsoft 的情況也寫清楚，避免花不必要的錢。

## 一張表看差異

| 比較項目 | Microsoft Entra MFA | Cisco Duo |
|---|---|---|
| 最適合 | 以 Microsoft 365 與雲端服務為主 | 雲端、VPN、Windows 與地端系統混合 |
| 基本版 | 安全性預設值，所有租用戶都能使用 | Duo Free，最多 10 位使用者 |
| 依條件控管 | 需要 Entra ID P1，使用條件式存取 | Essentials 起，用 Duo 政策設定 |
| 依風險調整驗證 | 需要 Entra ID P2 | 需要 Advantage 以上 |
| VPN | 支援 SAML 的 VPN 可直接整合；RADIUS 可用 NPS 擴充功能 | 支援多種 VPN，包含 Cisco ASA／FTD 與 Fortinet FortiGate |
| Windows 遠端桌面 | 可用 RD Gateway 搭配 NPS 擴充功能 | 有專用的 Windows Logon 程式 |
| 舊 ERP 網頁登入 | 搭配 Datawiza 等存取代理 | 搭配 Datawiza 等存取代理 |

## 問題一：現在的授權已經包含什麼

很多公司已經付了 Microsoft 的授權，卻沒有使用。請先確認手上是哪一種：

| 你目前有的授權 | 可以使用的 MFA |
|---|---|
| 任何 Microsoft 365 方案 | 安全性預設值，一鍵開啟，但無法細部設定適用的人員與情境 |
| Microsoft 365 Business Premium、E3 | 包含 Entra ID P1，可以使用條件式存取 |
| Microsoft 365 E5 | 包含 Entra ID P2，增加風險型條件式存取 |

如果已經有 Business Premium，而且公司沒有 VPN 和地端伺服器，通常不需要再買 Duo。

## 問題二：要保護的系統有哪些

把所有需要登入的系統列出來，再標記位置：

1. **雲端服務**：Microsoft 365、Google Workspace、Salesforce。
2. **遠端存取**：VPN、遠端桌面、跳板機。
3. **Windows**：伺服器與重要電腦的登入。
4. **地端系統**：ERP、MES、內部網站。

只有第 1 類，Entra MFA 就夠用。第 2 到 4 類越多，Duo 的整合優勢越明顯。

## 問題三：VPN 和遠端桌面怎麼處理

這是實務上差異最大的地方。

- **Entra ID**：VPN 支援 SAML 時，可以直接使用 Entra ID 登入。只支援 RADIUS 時，要架設 Windows NPS 伺服器並安裝擴充功能，需要 P1 或 P2 授權。NPS 擴充功能不支援數字比對，使用者要改輸入一次性驗證碼。
- **Cisco Duo**：VPN 可以用 SAML 或 RADIUS 方式整合；Windows 有專用程式，能保護本機登入與遠端桌面，並支援提升權限時的驗證。

Duo 的 Windows 程式也有範圍限制，例如 PowerShell 遠端連線與排程工作不會出現驗證。實際做法可以看[遠端桌面加上 Duo MFA](/news/cisco-duo-windows-rdp-mfa/)、[Cisco VPN 加上 Duo MFA](/news/cisco-duo-vpn-asa-saml-mfa/)與[Fortinet VPN 加上 Duo MFA](/news/cisco-duo-fortinet-fortigate-vpn-mfa/)。

## 問題四：費用怎麼算

兩者都是依人數和版本計費，價格會隨原廠政策調整，所以請以最新的正式報價為準：

| 項目 | Microsoft Entra MFA | Cisco Duo |
|---|---|---|
| 先確認 | 目前的 Microsoft 授權已包含什麼 | 需要 Essentials、Advantage 還是 Premier |
| 計算人數 | 需要條件式存取的人數 | 所有登入受保護系統的人，包含外包與顧問 |
| 取得報價 | 目前的 Microsoft 授權經銷商 | 透過台灣總代理取得最新報價，我們可以協助 |

比較時不要只看單價，還要把導入、員工教學和日後維護的時間算進去。

## 問題五：誰來維護

- 公司的帳號與裝置都在 Microsoft 管理，IT 也熟悉條件式存取：留在 Entra ID，維護最單純。
- 有多種品牌的 VPN、伺服器和系統，或同時使用 Google 與 Microsoft：用 Duo 統一政策與報表，較容易管理。

## 可以一起使用嗎

可以。Microsoft Entra ID 支援 External MFA，能把 Duo 設成 Microsoft 365 的驗證方式，員工在所有系統都用同一個 App。這個做法需要 **Entra ID P1 或 P2** 授權，步驟請看[Microsoft 365 使用 Cisco Duo MFA](/news/cisco-duo-microsoft-365-entra-external-mfa/)。

## 依情況快速選擇

| 公司狀況 | 建議 |
|---|---|
| 20 人，只用 Microsoft 365 | 先開啟安全性預設值 |
| 有 Business Premium，沒有地端系統 | 用 Entra 條件式存取 |
| 有 VPN、Windows 伺服器，員工需要遠端連線 | 評估 Duo Essentials |
| 有 JDE、SAP 等舊 ERP，稽核要求 MFA | Entra 或 Duo，加上 Datawiza |
| 需要防範被盜帳號與異常登入 | 比較 Entra ID P2 與 Duo Advantage |

## 決定前先做一件事

挑一個風險最高的系統試用，例如 VPN。Duo 提供 30 天免費試用，用 5 到 10 位同事實際操作，比看規格表更容易做出決定。

## 參考資料

- [Microsoft Learn：Entra 多重要素驗證的版本與授權](https://learn.microsoft.com/en-us/entra/identity/authentication/concept-mfa-licensing)
- [Microsoft Learn：NPS 擴充功能](https://learn.microsoft.com/en-us/entra/identity/authentication/howto-mfa-nps-extension)
- [Cisco Duo：版本比較](https://duo.com/editions-and-pricing)
- [Cisco Duo：Windows Logon 與 RDP](https://duo.com/docs/rdp)

本文依 2027 年 1 月 2 日查詢的原廠文件整理，功能請以原廠最新公告為準。

不確定自己的系統適合哪一種？把系統清單傳給我們，協助你先做盤點。看 [Cisco Duo 產品介紹](/products/cisco-duo/)，或[預約諮詢](/contact/)。
