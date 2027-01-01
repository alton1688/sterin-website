// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { readdirSync, readFileSync } from 'node:fs';

// GitHub Actions 會自動帶入 SITE_URL 與 BASE_PATH
// - 使用自訂網域（例如 https://www.sterin.com.tw）時：BASE_PATH 為空
// - 使用 https://帳號.github.io/儲存庫名稱 時：BASE_PATH 為 /儲存庫名稱
const site = process.env.SITE_URL || 'https://example.github.io';
const base = process.env.BASE_PATH || '/';

// 網站地圖的更新日期：只標文章（取 updated，沒有就用 date），其他頁面沒有可靠日期就不標
const newsDir = new URL('./src/content/news/', import.meta.url);
const newsDates = Object.fromEntries(readdirSync(newsDir).filter((f) => f.endsWith('.md')).map((f) => {
  const fm = readFileSync(new URL(f, newsDir), 'utf8').split(/^---\s*$/m)[1] ?? '';
  const get = (/** @type {string} */ k) => fm.match(new RegExp(`^${k}:\\s*['"]?([^'"\\s]+)`, 'm'))?.[1];
  return [get('slug') ?? f.replace(/\.md$/, ''), get('updated') ?? get('date')];
}));

export default defineConfig({
  site,
  base,
  trailingSlash: 'ignore',
  // 已下架的產品頁轉到新頁
  redirects: { '/products/magictouch': `${base.replace(/\/$/, '')}/products/ragic/` },
  integrations: [sitemap({
    filter: (page) => !page.includes('/admin/'),
    serialize(item) {
      const d = newsDates[item.url.match(/\/news\/([^/]+)\/$/)?.[1] ?? ''];
      if (d && !Number.isNaN(Date.parse(d))) item.lastmod = new Date(d).toISOString();
      return item;
    },
  })],
  build: { format: 'directory' },
});
