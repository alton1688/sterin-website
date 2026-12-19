import { defineCollection } from 'astro:content';
import { z } from 'astro/zod';
import { glob } from 'astro/loaders';

// 最新消息／部落格：每篇文章是 src/content/news/ 裡的一個 Markdown 檔
// 可在 Pages CMS 後台用表單新增，或直接在 GitHub 上新增 .md 檔
const news = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/news' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    date: z.coerce.date(),
    updated: z.coerce.date().optional(),
    category: z.enum(['最新消息', 'AI 與自動化', '資安', 'ESG 永續', '系統整合', '課程與講座']).default('最新消息'),
    tags: z.array(z.string()).default([]),
    cover: z.string().optional(),
    youtube: z.string().optional(),
    draft: z.boolean().default(false),
  }),
});

export const collections = { news };
