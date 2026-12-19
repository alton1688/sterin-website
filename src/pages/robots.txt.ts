import type { APIContext } from 'astro';
import { abs } from '../lib/url';

// 允許一般搜尋引擎與 AI 搜尋爬蟲（讓 ChatGPT、Perplexity、Gemini、Claude 等能引用你的網站）
export function GET(context: APIContext) {
  const body = `User-agent: *
Allow: /

# AI 搜尋與助理（被引用＝被找到）
User-agent: GPTBot
Allow: /
User-agent: OAI-SearchBot
Allow: /
User-agent: ChatGPT-User
Allow: /
User-agent: PerplexityBot
Allow: /
User-agent: ClaudeBot
Allow: /
User-agent: Claude-SearchBot
Allow: /
User-agent: Google-Extended
Allow: /
User-agent: Applebot-Extended
Allow: /

Sitemap: ${abs('/sitemap-index.xml', context.site)}
`;
  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
