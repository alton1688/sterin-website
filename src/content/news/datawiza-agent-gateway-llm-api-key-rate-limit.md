---
title: 企業 AI API 金鑰管理：用 Datawiza Agent Gateway 設定虛擬金鑰與用量上限
slug: datawiza-agent-gateway-llm-api-key-rate-limit
description: 避免員工共用同一把 AI API 金鑰。說明如何用 Datawiza Agent Gateway 發放虛擬金鑰、把真正的金鑰留在公司主機，並依使用者設定請求數與 Token 上限。
date: 2027-01-01
category: AI 與自動化
tags: [Datawiza, AI Agent, API 金鑰, Claude, 用量控管, AI 治理]
draft: false
---

公司開始使用 AI API 之後，常見的狀況是：一把金鑰大家共用，寫在程式碼裡，也貼在群組裡。結果沒有人知道是誰用的、用了多少，離職時也不敢更換，怕哪個程式會壞掉。

Datawiza Agent Gateway 的做法是讓所有請求先經過閘道。員工和程式拿到的是**虛擬金鑰**，真正的金鑰只放在閘道。

```text
Claude Desktop／Claude Code／自建程式
  │  虛擬金鑰
  ▼
Datawiza Agent Gateway（驗證、限流、紀錄）
  │  真正的 API 金鑰
  ▼
AI 服務商 API
```

以下以 Anthropic API 為例。

## 步驟一：建立 Service

登入 Datawiza Agent Gateway Console（DAGC），點選 **Getting Started**，設定對外端點：

| 欄位 | 值 |
|---|---|
| Base URL | `https://ai-gateway.example.com` |
| SSL | 啟用，正式環境換成受信任的憑證 |
| Listen Port | `443` |
| Authentication Method | `Datawiza Virtual API Key` |

## 步驟二：建立 Backend，決定金鑰放哪裡

Backend Type 選 `LLM`，AI Provider 選 `Anthropic`，Auth Type 選 `API Key`。金鑰來源有兩種：

| 選項 | 金鑰位置 | 適合 |
|---|---|---|
| Management Console | 存在 DAGC，啟動時送到閘道 | 快速試用 |
| Environment Variable | 只存在公司自己的主機 | 正式環境，原廠建議的較安全做法 |

選擇環境變數時，在閘道主機的 `docker-compose.yml` 加入：

```yaml
services:
  datawiza-agent-gateway:
    image: datawiza/agent-gateway:latest
    ports:
      - "443:443"
    environment:
      - PROVISIONING_KEY=<your-provisioning-key>
      - PROVISIONING_SECRET=<your-provisioning-secret>
      - GATEWAY_BACKEND_KEYS={"ANTHROPIC_API_KEY":"<your-api-key>"}
```

這個檔案含有密鑰，請限制讀取權限，也不要提交到 Git。日後更換金鑰，只要修改這裡並重新啟動容器，員工端不用調整。

## 步驟三：發放虛擬金鑰

到右上角的 **My User Portal**，點選 **Create new Virtual API Key**，填寫名稱、到期日與對應的 Service。金鑰只會顯示一次。

建議一個用途一把金鑰，並設定到期日。某支程式出問題時，只要撤銷那一把，不影響其他人。

## 步驟四：測試連線

```bash
curl https://ai-gateway.example.com/v1/messages \
  --header "Authorization: Bearer <虛擬金鑰>" \
  --header "anthropic-version: 2023-06-01" \
  --header "content-type: application/json" \
  --data '{
    "model": "<模型名稱>",
    "max_tokens": 200,
    "messages": [{"role": "user", "content": "你好"}]
  }'
```

測試成功後，再設定 Claude Desktop：開啟開發者模式，到 **Developer → Configure Third-Party Inference**，填入閘道網址與虛擬金鑰，驗證方式選 `bearer`。

## 步驟五：設定用量上限

到 **Services → Policies → Rate Limit**，點選 **Create Policy**。可以依「使用者」或「虛擬金鑰」設定，也可以計算「請求數」或「Token 數」：

| 名稱 | 類型 | 對象 | 上限 | 頻率 |
|---|---|---|---|---|
| user-rpm | Requests | User | 60 | 每分鐘 |
| user-tpd | Tokens | User | 1000000 | 每天 |
| key-rpm | Requests | Virtual API Key | 20 | 每分鐘 |
| key-tpd | Tokens | Virtual API Key | 200000 | 每天 |

這是原廠文件的示範數字，實際值要依帳戶額度與部門預算調整。

有幾個細節要知道：

- 同時設定使用者與金鑰的上限時，任一項超過就會被拒絕。
- 超過上限會回傳 `429 Too Many Requests`，並用 `Retry-After` 告知要等幾秒。自建程式要處理這個回應，不要立刻重試。
- 上限設為 `0` 代表全部封鎖。
- Token 是在收到回應後才扣除，所以最後一次請求可能略微超出上限。
- 每日額度從第一次使用起算 24 小時，不是每天午夜歸零。

## 導入順序建議

1. 盤點目前有哪些程式和人員在使用 AI API 金鑰。
2. 建立閘道，先讓一個部門試用兩週，觀察實際用量。
3. 依實際用量設定上限，再擴大到其他部門。
4. 全部改接閘道後，更換原本外流的金鑰。

如果 AI 還要連接 CRM 或 ERP，可以接著看[為 MCP Server 加上 Entra ID 登入](/news/datawiza-agent-gateway-mcp-entra-id/)。

## 參考資料

- [Datawiza：Anthropic API Proxy for Claude](https://docs.datawiza.com/agent-gateway/tutorial/agent-gateway-claude.html)
- [Datawiza：LLM API Rate Limiting](https://docs.datawiza.com/agent-gateway/rate-limits.html)

本文依 2027 年 1 月 1 日的原廠文件整理，畫面與欄位名稱可能隨版本調整。

想建立公司的 AI 使用規範？歡迎看 [Datawiza 產品介紹](/products/datawiza/)、[AI 轉型顧問服務](/services/ai-transformation/)，或[預約諮詢](/contact/)。
