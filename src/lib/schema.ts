export function faqSchema(items: { q: string; a: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a },
    })),
  };
}

export function breadcrumbSchema(items: { name: string; url: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((it, i) => ({ '@type': 'ListItem', position: i + 1, name: it.name, item: it.url })),
  };
}

export const homeFaqs = [
  {
    q: '史特林有限公司（STERIN）提供哪些服務？',
    a: '我們協助台灣中小企業導入 AI 與自動化，服務包含 AI 轉型顧問與陪跑（SET 技能資產化方法）、AI Agent 與 n8n／RPA 流程自動化、Oracle JD Edwards 與 Magic xpi 系統整合、Cisco Duo 零信任資安、ISO 14064-1 碳盤查與 ESG 永續揭露，以及企業內訓與政府補助計畫申請輔導。',
  },
  {
    q: '服務地區在哪裡？',
    a: '公司位於台灣中部，主要服務中部地區的製造業與中小企業，也提供全台到廠服務與線上諮詢；系統整合與 JDE 相關服務亦可支援中國大陸與東南亞據點。',
  },
  {
    q: '公司規模不大，也適合導入 AI 嗎？',
    a: '適合。我們建議從一兩個重複性高的任務開始，使用公司既有的 Google Workspace 或 Microsoft 365 工具，以低成本做出成果，再逐步擴大。',
  },
  {
    q: '可以協助申請政府補助嗎？',
    a: '可以。我們協助評估 AI 導入、數位轉型與人才培訓相關的補助計畫，並協助撰寫計畫書與規劃執行內容。',
  },
  {
    q: '如何開始諮詢？',
    a: '可以透過網站的諮詢表單、LINE、WhatsApp、Messenger 或 Email 與我們聯絡。初次諮詢會先了解您的產業、流程與目標，再提出建議做法。',
  },
];
