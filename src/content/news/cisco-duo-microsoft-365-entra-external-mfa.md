---
title: Microsoft 365 使用 Cisco Duo MFA：Entra ID External MFA 設定步驟
slug: cisco-duo-microsoft-365-entra-external-mfa
description: Microsoft 已把外部驗證方法（EAM）改名為 External MFA。說明如何把 Cisco Duo 設為 Entra ID 的 MFA 提供者、建立條件式存取政策，並避免管理員被鎖住。
date: 2027-01-01
category: 資安
tags: [Cisco Duo, Microsoft 365, Microsoft Entra ID, MFA, 條件式存取]
draft: false
---

公司已經用 Cisco Duo 保護 VPN 和伺服器，Microsoft 365 卻要用另一個驗證 App，員工容易混淆，IT 也要維護兩套規則。透過 Microsoft Entra ID 的 External MFA，可以讓 Microsoft 365 登入也使用 Duo。

## 名稱變更說明

| 時間 | 變化 |
|---|---|
| 2017 年起 | 自訂控制項（custom controls），無法滿足 Entra ID 的 MFA 要求 |
| 2024 年 5 月 | 外部驗證方法（EAM）預覽版 |
| 2026 年初 | 正式推出，改名為 External MFA |

新的 External MFA 會被 Entra ID 視為有效的多重要素驗證。如果還在使用舊的自訂控制項，建議規劃轉移。

## 開始前要準備

- **Entra ID P1 或 P2 授權**，每位使用 Duo 的使用者都要有。Microsoft 365 E3、E5、F3 與 Business Premium 已包含。
- 一個專用的 Entra ID 管理帳號，設定時需要 Global Administrator 或 Privileged Role Administrator 角色，完成後可以降低權限。
- 一個**緊急管理員帳號**，排除在 Duo 政策之外，使用高強度密碼，並以其他條件保護，例如限制信任的網路。

第三項不要省略。政策設錯時，它是唯一能進去修正的方法。

## 步驟一：在 Duo 建立應用程式

1. 到 Duo Admin Panel 的 **Applications → Application Catalog**，新增 **Microsoft Entra ID: External MFA**。
2. 點選 **Authorize**，用專用管理帳號登入 Microsoft。
3. 勾選 **Consent on behalf of your organization**，按 **Accept**。
4. 在 **User access** 開放測試群組。
5. 保留這個頁面，下一步要複製三個值。

## 步驟二：在 Entra ID 新增 External MFA

到 Microsoft Entra 系統管理中心的 **Authentication Methods → Policies**，點選 **+ Add External MFA**：

| Entra ID 欄位 | 從 Duo 複製 |
|---|---|
| Name | 自訂，例如 Cisco Duo；建立後不能修改，使用者會看到 |
| Client ID | Client ID；需要支援來賓時，改用 Client ID (Guest/Cross-Tenant) |
| Discovery Endpoint | Discovery Endpoint |
| App ID | App ID |

把 **Enable** 切換為 On，並用 **+ Add Target** 只套用到測試群組。預設是所有使用者，不要直接儲存。

## 步驟三：建立條件式存取政策

1. 到 **Conditional Access**，點選 **+ Create new policy**。
2. **Users**：選擇同一個測試群組。
3. **Target resources**：先選 Office 365，不要選擇所有雲端應用程式。
4. **Grant**：選 **Grant access**，勾選 **Require multifactor authentication**。
5. 把 **Enable policy** 切換為 On，按 **Create**。

原廠也提醒，一開始不要套用到所有使用者或所有雲端應用程式，以免管理員無法進入 Entra ID。

## 步驟四：減少混淆的驗證選項

使用者如果同時看到 Microsoft Authenticator 和 Duo，會不知道該選哪一個。測試完成後可以調整：

- 在 **Registration campaign** 停用註冊活動，或排除使用 Duo 的群組。
- 在 **Settings** 停用 **System preferred multifactor authentication**。
- 在 **Policies** 中，讓 Microsoft Authenticator 只適用於管理員群組，作為備援。

如果公司開放員工自助重設密碼（SSPR），目前還不能只保留 Duo，至少要留一種 Microsoft 內建的驗證方式。

## 常見問題

### 登入時出現「Looks like something went wrong」

新設定可能還沒生效，先等幾分鐘。如果持續出現，檢查這位使用者在 Duo 是否會略過驗證。

### 為什麼 Bypass 的使用者反而不能登入

使用者在 Duo 設為 Bypass，或政策設定為 Skip MFA 時，Duo 沒有實際完成驗證，Entra ID 就不會接受。請調整 Duo 政策，或把這些人排除在條件式存取政策之外。

使用者選擇「記住此裝置」則沒有問題，仍然會被視為有效的 MFA。

### 和 Duo SSO 有什麼不同

External MFA 是由 Entra ID 驗證密碼，Duo 負責第二道驗證。Duo SSO 則是由 Duo 擔任登入入口。已經以 Entra ID 為主的公司，通常從 External MFA 開始比較單純。

## 上線檢查表

- [ ] 緊急管理員帳號已建立，並實際登入測試過
- [ ] 測試群組在電腦、手機、Outlook 與 Teams 都能登入
- [ ] 已確認 Duo 沒有使用者處於 Bypass 狀態
- [ ] 服務台知道如何協助更換手機
- [ ] 已分批排定其他部門的啟用時間

## 參考資料

- [Duo：Two-Factor Authentication for Microsoft Entra ID External MFA](https://duo.com/docs/microsoft-mfa)

本文依 2027 年 1 月 1 日的原廠文件整理，Microsoft 後台的選單位置可能調整。

想統一公司的登入驗證？歡迎看 [Cisco Duo 產品介紹](/products/cisco-duo/)，或[預約諮詢](/contact/)。
