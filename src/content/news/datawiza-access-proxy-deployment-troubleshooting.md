---
title: Datawiza Access Proxy 部署與除錯：防火牆、存取規則、負載平衡與 502 錯誤
slug: datawiza-access-proxy-deployment-troubleshooting
description: 給 IT 人員的 Datawiza Access Proxy 維運筆記：防火牆要開哪些網域、存取規則怎麼排、負載平衡健康檢查，以及登入迴圈與 502 錯誤的排查方式。
date: 2027-01-01
category: 資安
tags: [Datawiza, SSO, 反向代理, Docker, 負載平衡, 除錯]
draft: false
---

Datawiza Access Proxy（DAP）是放在應用程式前面的身分驗證反向代理，以 Docker 容器執行，設定則集中在雲端的 Datawiza Cloud Management Console（DCMC）。這篇整理部署與維運時最常用到的設定。

## 選擇部署方式

| 方式 | 位置 | 要做的限制 |
|---|---|---|
| Sidecar | 與應用程式同一台主機或同一個 Kubernetes Pod | 應用程式只監聽 localhost |
| Standalone | 獨立主機 | 應用程式只接受 DAP 的 IP |

原廠建議的測試規格是 Ubuntu 20、1 核心、2GB 記憶體、50GB 硬碟。正式環境要依流量評估。

## 防火牆對外連線

運作期間，DAP 至少要能連到：

| 網域 | 連接埠 | 何時需要 |
|---|---|---|
| `console.datawiza.com` | 443 | 取得設定與政策 |
| `logs0.datawiza.com` | 443 | 傳送記錄 |
| `login.microsoftonline.com`、`graph.microsoft.com` | 443 | 使用 Microsoft Entra ID 時 |

安裝期間還需要 `registry.gitlab.com`、`download.docker.com` 等來源，完整清單請看原廠文件。

## 擋住繞過 DAP 的連線

使用 Header 傳遞身分的系統，一定要做這一步。假設應用程式在 `192.168.0.1:7001`，DAP 在 `192.168.0.2`，在應用程式主機執行：

```bash
iptables -A INPUT -p tcp --dport 7001 -s 192.168.0.2 -j ACCEPT
iptables -A INPUT -p tcp --dport 7001 -j DROP
```

規則的順序很重要，先允許再拒絕。執行前請先檢查既有規則，並確認重新開機後規則仍會保留。雲端環境可以改用安全性群組或網路安全性群組。

## 存取規則怎麼排

- **Priority 數字越小越優先**。第一條規則建議從 100 開始，之後才有空間插入其他規則。
- **Prefix 是前段比對**。`/site/` 會符合 `/site/index`；`/site` 則連 `/site123` 也會符合，所以路徑結尾的斜線不要漏掉。
- **Exact 是完全比對**。`/site/` 只符合 `/site/`。
- **沒有符合任何規則的路徑，預設需要登入**。

規則可以依使用者屬性、群組、電子郵件、IP 與時間設定條件。例如人資路徑只允許 `hr` 群組在上班時間存取，其餘一律拒絕。時間條件使用的是伺服器時區，設定前先確認主機時區。

## 多台 DAP 與負載平衡

### 健康檢查

把負載平衡器的健康檢查路徑設為：

```text
/dap-health-check
```

連接埠與通訊協定和 DAP 的 Listen Port 相同，正常時回傳 HTTP 200，不需要登入。請使用 HTTP 或 HTTPS 檢查；只做 TCP 檢查的話，DAP 程式異常時仍可能被判定為正常。

### 連線黏著

預設情況下，每台 DAP 各自保存登入狀態，不會互相共用。負載平衡器必須設定 Session Persistence（Sticky Session），讓同一位使用者固定連到同一台，否則會出現下面的登入迴圈。

## 常見問題排查

### 一直在登入頁之間跳轉

先看是否有多台 DAP 但沒有設定連線黏著。在維護時段暫時只保留一台，如果問題消失，原因就是它。

### 身分平台顯示 Redirect URL 不符

DAP 預設的回呼網址是應用程式網址加上固定路徑，請確認和身分平台登記的完全一致：

```text
https://app.example.com/datawiza/authorization-code/callback
```

### 502 Bad Gateway

代表 DAP 連不到後端。依序檢查後端是否啟動、DNS 是否解析得到、防火牆是否放行，以及 SSL 交握是否成功：

```bash
docker exec -it datawiza-access-proxy nslookup your-service-domain-name
```

如果後端的 IP 改過，重新啟動 DAP 可以更新解析結果。

### 500 錯誤，訊息有 AADSTS7000222 或 AADSTS7000215

原廠文件把這兩個代碼指向 Entra ID 用戶端密鑰過期的處理說明。建議把密鑰到期日記到行事曆，提前更新。

### 後端收不到使用者資料

登入後開啟 `/datawiza/ab-userinfo` 或 `/datawiza/.auth/me`，可以看到 DAP 取得的使用者屬性。除錯時不要使用 `includeToken=true` 的結果截圖給別人，裡面會有存取權杖。

## 升級與退回

正式環境建議指定版本標籤，不要使用 `latest`。先查目前版本：

```bash
docker exec -it datawiza-access-proxy cat DATAWIZA-AB-VERSION
```

修改 `docker-compose.yml` 的映像檔版本後重新啟動：

```bash
docker compose down -v
docker compose up -d
```

`-v` 會一併移除這份 Compose 檔定義的資料卷。如果你在同一份檔案裡放了其他服務，請先確認不會刪到資料。需要退回時，把版本標籤改回舊版再執行一次。

## 參考資料

- [Datawiza：Prerequisites](https://docs.datawiza.com/access-proxy/prerequisites.html)
- [Datawiza：Rules Configuration Guide](https://docs.datawiza.com/access-proxy/best-practice/rule.html)
- [Datawiza：Load Balancer Health Check](https://docs.datawiza.com/access-proxy/best-practice/load-balancer-health-check.html)
- [Datawiza：Sticky Sessions](https://docs.datawiza.com/access-proxy/best-practice/load-balancer-sticky-session.html)
- [Datawiza：General Troubleshooting](https://docs.datawiza.com/access-proxy/troubleshooting/general-troubleshooting.html)

本文依 2027 年 1 月 1 日的原廠文件整理，設定可能隨版本調整。

需要協助規劃或排查？歡迎看 [Datawiza 產品介紹](/products/datawiza/)，或[預約諮詢](/contact/)。
