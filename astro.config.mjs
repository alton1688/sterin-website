// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// GitHub Actions 會自動帶入 SITE_URL 與 BASE_PATH
// - 使用自訂網域（例如 https://www.sterin.com.tw）時：BASE_PATH 為空
// - 使用 https://帳號.github.io/儲存庫名稱 時：BASE_PATH 為 /儲存庫名稱
const site = process.env.SITE_URL || 'https://example.github.io';
const base = process.env.BASE_PATH || '/';

export default defineConfig({
  site,
  base,
  trailingSlash: 'ignore',
  // 已下架的產品頁轉到新頁
  redirects: { '/products/magictouch': `${base.replace(/\/$/, '')}/products/ragic/` },
  integrations: [sitemap({ filter: (page) => !page.includes('/admin/') })],
  build: { format: 'directory' },
});
