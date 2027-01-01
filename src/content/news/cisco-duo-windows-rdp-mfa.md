---
title: Windows 遠端桌面加上 MFA：Cisco Duo for Windows Logon 安裝與設定
slug: cisco-duo-windows-rdp-mfa
description: 遠端桌面是勒索軟體常用的入口。說明如何用 Cisco Duo 為 Windows 登入與 RDP 加上 MFA，包含安裝選項、離線登入、無痛上線步驟與常見限制。
date: 2027-01-01
category: 資安
tags: [Cisco Duo, MFA, RDP, 遠端桌面, Windows Server]
draft: false
---

遠端桌面（RDP）只靠帳號密碼保護時，一旦密碼外洩，攻擊者就能直接登入伺服器。Duo Authentication for Windows Logon 會在輸入 Windows 密碼之後，再要求一次 Duo 驗證。

## 保護範圍

| 有保護 | 沒有保護 |
|---|---|
| 本機登入與 RDP 登入 | PowerShell 遠端工作階段 |
| 網域帳號與本機帳號 | 服務、排程、網路磁碟機等非互動式登入 |
| 需要輸入密碼的 UAC 權限提升 | 「以其他使用者身分執行」 |
| | RDP Restricted Admin 模式 |

它能大幅降低 RDP 的風險，但不是全部。Duo 另有 Windows Command Line Protection，可以保護 PowerShell 與 SSH，需要 Advantage 或 Premier 方案。

## 系統需求

- Windows 10、11，或 Windows Server 2016、2019、2022、2025 的圖形介面版本。
- Windows Server 2016 的原廠支援在 2027 年 1 月結束，Duo 也會同步停止支援，還在使用的公司應盡快升級。
- 能以 TCP 443 連到 Duo 雲端服務，並支援 TLS 1.2。

## 步驟一：先註冊使用者

Windows 登入畫面**不能**讓使用者自行註冊 Duo，所以要先用 AD 同步、CSV 匯入或寄送註冊信完成。Duo 的使用者名稱要和 Windows 帳號一致；名稱正規化預設為 Simple，`DOMAIN\jsmith` 與 `jsmith@example.com` 都會視為 `jsmith`。

## 步驟二：建立 Microsoft RDP 應用程式

1. 到 Duo Admin Panel 的 **Applications → Application Catalog**，新增 **Microsoft RDP**。
2. 記下 Integration key、Secret key 與 API hostname。Secret key 等同密碼，不要用電子郵件傳送。
3. 在 **User access** 指定可以登入的群組。

## 步驟三：用政策安排無痛上線

不要一開始就強制全部人使用。建議分三階段調整政策：

| 階段 | New user policy | Authentication policy | 效果 |
|---|---|---|---|
| 佈署 | Allow access without MFA | Skip MFA | 安裝後登入方式不變 |
| 試行 | Allow access without MFA | Enforce MFA | 已註冊的人要驗證，其他人照常登入 |
| 正式 | Block access | Enforce MFA | 所有人都要驗證，未註冊者無法登入 |

進入正式階段前，先確認每位管理員都已註冊，否則可能把自己鎖在門外。

## 步驟四：安裝

以系統管理員執行安裝程式，填入 API hostname 與兩組金鑰，再選擇選項：

| 選項 | 建議 |
|---|---|
| Bypass Duo authentication when offline (FailOpen) | 要使用離線驗證就關閉；4.3.0 之後的安裝程式預設關閉 |
| Use auto push | 預設開啟，自動推送驗證 |
| Only prompt when logging in via RDP | 伺服器可評估開啟；筆電不要勾，否則本機登入不會驗證 |
| Enable UAC Elevation Protection | 需要控管權限提升時開啟 |

安裝可能需要重新開機，請安排在維護時段。第一台先在測試機操作，並保留一個已登入的管理員工作階段，確認新的連線可以成功登入後再關閉。

## 步驟五：設定離線登入

業務的筆電在飛機上連不到 Duo，怎麼辦？在 Microsoft RDP 應用程式頁面的 **Offline Access Settings** 啟用離線登入，並限制次數，或限制天數（最多 365 天）。

注意事項：

- 需要 Essentials 以上方案。
- 必須關閉 FailOpen，也不能勾選「只在 RDP 時驗證」。
- 每人只能註冊一個離線裝置，可以是 Duo Mobile 或支援的安全金鑰。
- 使用者要先在**連線狀態下**登入一次，完成離線啟用。
- 每台電腦預設最多 5 人可以啟用離線登入。

需要增加人數時，用系統管理員權限新增登錄值：

```bat
reg add "HKLM\SOFTWARE\Duo Security\DuoCredProv" /v OfflineMaxUsers /t REG_DWORD /d 10
```

可設定的範圍是 1 到 50。

## 步驟六：改用驗證碼推送

單純按「同意」的推送，可能被連續轟炸而誤按。在 **Authentication Methods** 政策啟用 **Require a Verified Duo Push** 與 **Require users to enter a verification code**，使用者就必須把畫面上的數字輸入手機。Windows Logon 需要 4.3.16 以上版本，建議 5.0.0 以上。

不要對 Microsoft RDP 應用程式啟用任何藍牙選項，Windows Logon 不支援，會讓使用者無法登入。

## 一定要知道的限制

- 進入 Windows 安全模式可以略過 Duo。這在設定錯誤時是救急方法，但也代表伺服器的實體與主控台存取要另外管制。
- 預先準備好 BitLocker 復原金鑰，需要進入安全模式時會用到。
- MFA 不能取代網路防護，RDP 仍然不應該直接開放到網際網路。

遠端人員要先連 VPN 的話，可以接著看 [Cisco VPN 加上 Duo MFA](/news/cisco-duo-vpn-asa-saml-mfa/)。

## 參考資料

- [Duo：Authentication for Windows Logon and RDP](https://duo.com/docs/rdp)
- [Duo：Policy & Control](https://duo.com/docs/policy)

本文依 2027 年 1 月 1 日的原廠文件整理，版本需求與選項可能調整。

想先從幾台重要伺服器開始？歡迎看 [Cisco Duo 產品介紹](/products/cisco-duo/)，或[預約諮詢](/contact/)。
