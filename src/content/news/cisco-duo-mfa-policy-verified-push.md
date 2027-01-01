---
title: Cisco Duo MFA 政策怎麼設：Verified Duo Push、信任裝置與分階段導入
slug: cisco-duo-mfa-policy-verified-push
description: 裝了 MFA 不代表安全，政策設定才是關鍵。說明 Duo 政策的建議值：驗證碼推送防止疲勞攻擊、信任裝置、授權網路、地區限制，以及各方案支援的功能。
date: 2027-01-01
category: 資安
tags: [Cisco Duo, MFA, SSO, 零信任, 資安政策]
draft: false
---

攻擊者拿到密碼後，會連續發送幾十次推送通知，等使用者不耐煩按下「同意」，這叫 MFA 疲勞攻擊。只要政策設定得當，就能大幅降低這類風險。這篇整理 Cisco Duo 最重要的幾項政策。

## 政策套用的層級

| 層級 | 用途 |
|---|---|
| Global Policy | 全公司的基本規則，無法刪除 |
| 應用程式政策 | 某個系統要更嚴格，例如財務系統 |
| 群組政策 | 某個系統中的特定人員，例如外包廠商 |

建議先把 Global Policy 設好，再用自訂政策處理例外。只有 Owner 與 Administrator 角色可以建立或修改政策，而且修改後**立即生效**，請避開上班尖峰時間。

## 一、驗證方式

在 **Authentication Methods** 調整：

| 方式 | 預設 | 建議 |
|---|---|---|
| 通行密鑰與安全金鑰（WebAuthn） | 開啟 | 保留，可防釣魚，優先推廣 |
| Duo Mobile Push | 開啟 | 保留，搭配驗證碼 |
| 簡訊密碼 | 開啟 | 不需要就關閉，原廠也這樣建議 |
| 電話語音 | 關閉 | 維持關閉 |
| Bypass code | 開啟 | 保留給服務台，限制效期與次數 |

關閉某種方式之前，先查看編輯畫面下方最近 30 天的使用數據，確認沒有人只依賴它。

## 二、Verified Duo Push

啟用後，登入畫面會顯示 3 到 6 位數字，使用者要把數字輸入手機才能同意。沒有在登入的人看不到數字，就不會誤按。

1. 在 **Duo Mobile Push** 下勾選 **Require a Verified Duo Push**。
2. 勾選 **Require users to enter a verification code**，設定位數。

Essentials 方案預設已啟用 3 位數；Advantage 與 Premier 預設是關閉的，要自行開啟。

需要的版本：

- Duo Mobile 4.16.0 以上（Android 8 以上），或 4.17.0 以上（iOS 16 以上）。
- 應用程式使用 Duo Universal Prompt，或 Windows Logon 4.3.16 以上、Duo Unix 2.2.0 以上。

透過 Authentication Proxy 的 RADIUS 或 LDAP 應用程式**不支援**，這也是 VPN 建議改用 SAML 的原因之一。

## 三、新使用者政策

| 選項 | 效果 | 使用時機 |
|---|---|---|
| Require enrollment | 登入時引導註冊，預設值 | 網頁應用程式 |
| Allow access without MFA | 未註冊者直接放行 | 只限導入初期 |
| Block access | 未註冊者無法登入 | 全員完成註冊後，以及 Windows Logon |

導入期間使用的「直接放行」，記得訂出結束日期。忘記改回來，是常見的漏洞。

## 四、記住裝置

讓使用者在一段時間內不必重複驗證。原廠建議在 Global Policy 開啟，再對敏感系統另外建立不記住裝置的政策。

例如一般系統記住 7 天，財務、人資與管理後台每次都要驗證。Advantage 與 Premier 還提供依風險判斷的版本，發現 IP 或裝置異常時，會提前要求重新驗證。

## 五、授權網路

**Authorized Networks** 可以設定從辦公室連線時略過 MFA。方便，但不符合零信任的精神：只要有人連上公司網路，就少一道防線。比較穩當的做法是搭配「記住裝置」，減少打擾，但不完全略過。

啟用封鎖選項前，先到驗證紀錄確認每個應用程式都有回報用戶端 IP。沒有回報的會顯示 `0.0.0.0`，可能因此全部被擋。

## 六、信任裝置與地區

- **Trusted Endpoints**：判斷是不是公司管理的裝置。先用預設的「Allow all endpoints」觀察一段時間，再改成封鎖未受信任的裝置。
- **User Location**：依國家設定封鎖或要求 MFA。有海外出差人員時，要先規劃例外。
- **Anonymous Networks**：封鎖來自 Tor、匿名代理或匿名 VPN 的連線。

## 各方案支援的政策

| 政策 | Essentials | Advantage | Premier |
|---|---|---|---|
| 驗證方式、Verified Duo Push | ✓ | ✓ | ✓ |
| 記住裝置、授權網路 | ✓ | ✓ | ✓ |
| Trusted Endpoints | ✓ | ✓ | ✓ |
| User Location、Anonymous Networks | | ✓ | ✓ |
| 風險基礎驗證 | | ✓ | ✓ |

Free 方案只能調整新使用者政策。

## 分階段導入範例

時程依公司規模調整：

1. **第 1 週**：IT 部門先啟用，用 AD 或 Entra ID 同步帳號，設定 Global Policy。
2. **第 2 到 3 週**：選一個部門試行，蒐集問題，完成操作說明。
3. **第 4 到 6 週**：寄送註冊信，分批啟用。
4. **第 7 週**：新使用者政策改為 Block access，關閉簡訊驗證。
5. **之後每季**：檢查 Bypass 使用者、未使用帳號與驗證紀錄。

最常被忽略的是 **Bypass 狀態的使用者**。他們完全不受上述政策限制，應該定期清查，用完就取消。

## 參考資料

- [Duo：Policy & Control](https://duo.com/docs/policy)
- [Duo：Enroll Users](https://duo.com/docs/enrolling-users)

本文依 2027 年 1 月 1 日的原廠文件整理，方案內容與預設值可能調整。表格中的建議是我們的規劃建議，請依公司的風險與法規要求調整。

想檢查現有的 MFA 設定？歡迎看 [Cisco Duo 產品介紹](/products/cisco-duo/)、[零信任資安服務](/services/zero-trust-security/)，或[預約諮詢](/contact/)。
