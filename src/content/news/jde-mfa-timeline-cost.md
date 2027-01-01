---
title: JDE 加上 MFA 要多久？費用受哪些因素影響
slug: jde-mfa-timeline-cost
description: 客戶或稽核要求 JDE 登入要有 MFA，該抓多少時間與預算？整理導入的五個階段、會拉長時程的原因、五項費用，以及詢價前要準備的資料。
date: 2027-01-02
category: 資安
tags: [Oracle JD Edwards, JDE, MFA, SSO, Datawiza, 導入規劃]
draft: false
---

**先說結論：安裝代理通常不是最花時間的部分，真正影響時程的是帳號對應、測試環境和停機時段。費用則主要看使用人數、環境數量，以及公司是否已經有身分平台。** 沒有看過環境就報出固定天數或總價，並不可靠。這篇說明怎麼自己先估算。

這裡討論的做法，是在 Oracle JD Edwards EnterpriseOne（JDE）前面加上 Datawiza Access Proxy，由 Microsoft Entra ID 或 Cisco Duo 完成驗證，不修改 JDE 程式碼。

## 導入的五個階段

| 階段 | 做什麼 | 完成的標準 |
|---|---|---|
| 1. 盤點 | 確認 JDE 版本、登入網址、帳號與介接 | 有一份系統與帳號清單 |
| 2. 測試環境 | 架設代理、連接身分平台、設定帳號對應 | 測試帳號能登入，角色正確 |
| 3. 安全驗證 | 封鎖直接連線，測試登出與例外情況 | 沒有辦法繞過 MFA |
| 4. 試行 | IT 與少數使用者在正式環境使用 | 問題都有處理方式 |
| 5. 全面上線 | 分批通知、教學與切換 | 每位使用者都完成註冊 |

## 哪些情況會拉長時程

- **JDE 使用者代碼和公司帳號不同**：例如 JDE 是 `AC0012`，公司帳號是電子郵件，需要先整理對照表。
- **多人共用帳號**：MFA 要確認是誰在操作，必須先改成一人一帳號。
- **沒有測試環境**：直接在正式環境設定，風險高，也只能利用停機時段。
- **停機時段很少**：切換時要重新啟動 JDE HTML Server，連續生產的工廠要提早安排。
- **還沒有身分平台**：要先建立 Microsoft Entra ID 或 Cisco Duo，再處理 JDE。
- **有手機 App 或系統介接**：這些不經過瀏覽器登入，要另外設計驗證方式。

反過來說，如果已經使用 Microsoft Entra ID、帳號是一人一組，又有測試環境，時程會明顯縮短。

## 費用由五個部分組成

| 項目 | 受什麼影響 | 可以先確認的事 |
|---|---|---|
| Datawiza 授權 | 由原廠依需求報價 | 實際會登入 JDE 的人數與環境數量 |
| 身分平台授權 | Entra ID 或 Cisco Duo 的版本 | 現有的 Microsoft 365 方案 |
| 主機與憑證 | 是否需要備援、放在機房或雲端 | 能否提供 Linux 虛擬機 |
| 導入服務 | 環境數量、帳號整理與測試範圍 | 測試、正式各有幾個環境 |
| 後續維護 | 升版、憑證更新與支援方式 | 由誰負責日常維護 |

### 先檢查已經付過的錢

Microsoft 365 Business Premium 與 E3 已包含 Entra ID P1，可以使用條件式存取，只針對 JDE 要求 MFA。有這些授權的公司，不一定要再購買另一套 MFA。選擇方式可以看[Cisco Duo 和 Microsoft Entra MFA 怎麼選](/news/cisco-duo-vs-microsoft-entra-mfa/)。

### 不要漏算備援

所有人都要經過代理才能登入 JDE，代理停擺就等於 JDE 無法登入。正式環境如果不能中斷，預算要包含第二台代理與負載平衡。

## 詢價前準備這八項資料

1. JDE 與 Tools Release 版本
2. 需要登入 JDE 的人數，包含外包與海外據點
3. 正式與測試環境各有幾個
4. 目前的身分平台與授權方案
5. JDE 使用者代碼的命名方式
6. 是否有共用帳號
7. 手機 App、系統介接與批次作業清單
8. 稽核或客戶要求的完成期限

資料越完整，報價和時程就越準確。

## 稽核期限快到了，怎麼辦

先保護風險最高的範圍：

1. 先封鎖從網際網路直接連到 JDE 的路徑，要求先經過有 MFA 的 VPN。
2. 優先讓系統管理員、財務與遠端使用者使用 MFA。
3. 把完整計畫、負責人與完成日期寫下來，作為改善計畫的佐證。

回答客戶問卷時，尚未完成的部分請如實填寫，並附上改善計畫，不要先勾選「已實施」。

## 完成後要留下的證據

- MFA 政策的設定畫面
- 一段期間的登入紀錄
- 直接連線已封鎖的測試結果
- 例外帳號清單與核准紀錄

## 參考資料

- [Datawiza：JDE 整合 Microsoft Entra ID 的 SSO 與 MFA](https://docs.datawiza.com/access-proxy/best-practice/microsoft-entra-id-azure-ad-sso-and-mfa-for-oracle-jde-jd-edwards.html)
- [Microsoft Learn：Datawiza 與 Oracle JDE 單一登入](https://learn.microsoft.com/en-us/entra/identity/enterprise-apps/datawiza-sso-oracle-jde)
- [Microsoft Learn：Entra 多重要素驗證的版本與授權](https://learn.microsoft.com/en-us/entra/identity/authentication/concept-mfa-licensing)

技術設定步驟請看[Oracle JD Edwards 整合 Microsoft Entra ID](/news/datawiza-jde-entra-id-sso-mfa/)。本文依 2027 年 1 月 2 日查詢的原廠文件與導入評估重點整理。

想知道貴公司的時程與費用？準備好上面的資料，[預約 JDE 現況評估](/contact/)，也可以先看 [JDE SSO／MFA 方案](/products/jde/sso-mfa/)。
