---
title: AI Agent 存取控管：用 Datawiza Agent Gateway 為 MCP Server 加上 Entra ID 登入
slug: datawiza-agent-gateway-mcp-entra-id
description: 讓 AI 查詢 CRM、ERP 前，先確認是誰在用、能用哪些工具。說明如何為內部 MCP Server 加上 Entra ID 登入與稽核紀錄。
date: 2027-01-01
category: AI 與自動化
tags: [Datawiza, AI Agent, MCP, Microsoft Entra ID, OAuth, AI 治理]
draft: false
---

MCP（Model Context Protocol）讓 Claude、ChatGPT 這類 AI 可以呼叫公司的系統，例如查客戶資料、列訂單、開客服單。問題是，MCP 規格中的授權是選用的，許多內部自建的 MCP Server 根本沒有做登入驗證。

Datawiza Agent Gateway 放在 AI 與 MCP Server 之間，負責四件事：

- 確認使用者身分，支援 Entra ID、Okta 等身分平台。
- 依政策決定允許、拒絕，或送交人工核准。
- 代為處理後端系統的憑證，AI 不會拿到密鑰。
- 記錄誰、透過哪個 Agent、做了什麼動作。

## 架構範例

```text
Claude
  │  https://crm-mcp.example.com/mcp（對外，需要登入）
  ▼
Datawiza Agent Gateway
  │  http://internal-crm-mcp:3000/mcp（只在內網）
  ▼
內部 MCP Server
```

原本的 MCP Server 不需要修改。

## 步驟一：在 Entra ID 註冊兩個應用程式

MCP 授權需要兩個分開的應用程式註冊，各有用途。

**資源應用程式**代表被保護的 MCP 端點：

1. 新增註冊，選擇單一租用戶，Redirect URI 留空。
2. 到 **Expose an API**，把 **Application ID URI** 改成受保護的端點，例如 `https://crm-mcp.example.com/mcp`。網域必須先在 Entra ID 完成驗證。
3. 新增範圍（scope），名稱為 `access`。

**用戶端應用程式**代表 Claude：

1. 新增註冊，平台選 **Mobile and desktop applications**。
2. 加入 Redirect URI：Claude.ai 使用 `https://claude.ai/api/mcp/auth_callback`；Claude Code 使用 `http://localhost:8080/callback`。
3. 到 **API permissions → My APIs**，加入資源應用程式的 `access` 權限。

Application ID URI 如果保留預設的 `api://<client-id>`，登入時會出現 `AADSTS9010010` 錯誤。

## 步驟二：設定 Agent Gateway

登入 Datawiza Agent Gateway Console（DAGC），點選 **Getting Started**。

**Service（對外端點）**

| 欄位 | 值 |
|---|---|
| Base URL | `https://crm-mcp.example.com` |
| Listen Port | `443` |
| Authentication Method | `Entra ID Access Token` |
| Issuer | `https://sts.windows.net/<tenant-id>/` |
| Audience | `https://crm-mcp.example.com/mcp` |
| Authorization Server | `https://login.microsoftonline.com/<tenant-id>/v2.0` |

Issuer 看起來像舊版網址，但這是對的：資源應用程式預設發出 v1.0 的存取權杖，簽發者就是 `sts.windows.net`。

**Backend（內部 MCP Server）**

| 欄位 | 值 |
|---|---|
| Type | `MCP` |
| Backend Servers | `http://internal-crm-mcp:3000` |
| Auth type | `No Auth` |

後端設為 No Auth，代表它完全依賴閘道把關，所以內部 MCP Server 必須只接受閘道的連線。

## 步驟三：部署並更換憑證

依最後一個畫面顯示的指令，在閘道主機上部署。指令會下載並執行原廠腳本，正式環境建議先下載檢查內容再執行。

精靈只提供自簽憑證，Claude 不接受。部署後到 **Services → Advanced → Edit → Update Certificate**，上傳受信任 CA 簽發的 PEM 憑證與私鑰。

## 步驟四：先確認未登入會被擋

```bash
curl -i https://crm-mcp.example.com/mcp
```

正確結果是 `HTTP/1.1 401 Unauthorized`。如果直接回傳資料，代表設定有誤，不要繼續往下做。

## 步驟五：連接 Claude

Claude Code 要指定 Client ID 與固定的回呼連接埠：

```bash
claude mcp add --transport http \
  --client-id <CLIENT_ID> --callback-port 8080 \
  internal-crm https://crm-mcp.example.com/mcp
```

Claude.ai 由組織管理員到 **Settings → Connectors** 新增連接器，在 **Advanced settings** 填入用戶端應用程式的 Client ID，Client Secret 留空。

連線後，使用者會看到公司的 Entra ID 登入頁，登入後才能使用工具。

## 步驟六：檢查稽核紀錄

在 DAGC 的記錄中，應該看得到使用者登入、政策判斷結果，以及每一次工具呼叫和對應的使用者。

## 權限設計建議

技術設定只是一半，更重要的是決定 AI 可以做什麼：

| 動作類型 | 例子 | 建議 |
|---|---|---|
| 查詢一般資料 | 查訂單進度 | 允許，保留紀錄 |
| 查詢敏感資料 | 客戶聯絡方式、成本 | 限定群組 |
| 新增資料 | 建立客服單 | 允許，定期抽查 |
| 修改或刪除 | 改價格、退款、大量匯出 | 人工核准 |

建議從唯讀的查詢工具開始，累積一段時間的紀錄，再逐步開放寫入。

## 參考資料

- [Datawiza：Agent Gateway Introduction](https://docs.datawiza.com/agent-gateway/introduction.html)
- [Datawiza：Entra ID Auth for Claude MCP Servers](https://docs.datawiza.com/agent-gateway/tutorial/enable-entra-id-auth-for-claude-mcp-servers.html)

本文依 2027 年 1 月 1 日的原廠文件整理，畫面與欄位名稱可能隨版本調整。

準備讓 AI 連接公司系統？歡迎看 [Datawiza 產品介紹](/products/datawiza/)、[AI 轉型顧問服務](/services/ai-transformation/)，或[預約諮詢](/contact/)。
