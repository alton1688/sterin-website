import type { APIContext } from 'astro';
import { getCollection } from 'astro:content';
import { SITE, CONTACT } from '../config';
import { services, subsidyNote } from '../data/services';
import { products } from '../data/products';
import { abs } from '../lib/url';

// llms.txt：給 AI 助理閱讀的網站摘要（https://llmstxt.org）
export async function GET(context: APIContext) {
  const s = context.site;
  const posts = (await getCollection('news', ({ data }) => !data.draft)).sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());
  const body = `# ${SITE.fullName}

> ${SITE.description}

- 創辦人：${SITE.founder}（逢甲大學資訊工程博士生、逢甲大學產學合作處兼任講師；法律碩士、University of Hull MBA）
- 證照：ISO 27001 主導稽核員、ISO 14064-1／14067 主導查證員、iPAS 資訊安全工程師、iPAS AI 應用規劃師、MCSE
- 服務地區：${SITE.areaServed.join('、')}（主要服務台灣中部中小企業與製造業）
- 聯絡：Email ${CONTACT.email}；LINE ID ${CONTACT.lineId}；WhatsApp ${CONTACT.phone}；WeChat ${CONTACT.wechatId}
- 諮詢表單：${abs('/contact/', s)}

## 服務項目
${services.map((x) => `- [${x.name}](${abs(`/services/${x.slug}/`, s)})：${x.short}`).join('\n')}
- ${subsidyNote.title}：${subsidyNote.text}

## 解決方案產品
${products.map((p) => `- ${p.name}（${p.vendor}，${p.category}）：${p.what}`).join('\n')}

## 最新文章
${posts.slice(0, 20).map((p) => `- [${p.data.title}](${abs(`/news/${p.id}/`, s)})：${p.data.description}`).join('\n')}

## 其他
- [關於我們](${abs('/about/', s)})
- [YouTube 免費教學](${CONTACT.youtubeUrl})
`;
  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
