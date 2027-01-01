import { defineCollection } from 'astro:content';
import { z } from 'astro/zod';
import { glob } from 'astro/loaders';

// 最新消息／部落格：每篇文章是 src/content/news/ 裡的一個 Markdown 檔
// 可在 Pages CMS 後台用表單新增，或直接在 GitHub 上新增 .md 檔
// 後台把選填欄位留空時可能存成空字串或 null，一律視為沒有填
const blank = (v: unknown) => (v === '' || v === null ? undefined : v);

const news = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/news' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    date: z.coerce.date(),
    updated: z.preprocess(blank, z.coerce.date().optional()),
    category: z.preprocess(blank, z.enum(['最新消息', 'AI 與自動化', '資安', 'ESG 永續', '系統整合', '課程與講座']).default('最新消息')),
    tags: z.preprocess(blank, z.array(z.string()).default([])),
    cover: z.preprocess(blank, z.string().optional()),
    youtube: z.preprocess(blank, z.string().optional()),
    draft: z.preprocess(blank, z.boolean().default(false)),
  }),
});

// 企業內訓與授課照片：顯示在首頁與關於史特林
const gallery = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/gallery' }),
  schema: z.object({
    caption: z.string(),
    photo: z.string(),
    date: z.preprocess(blank, z.coerce.date().optional()),
    order: z.preprocess(blank, z.coerce.number().default(0)), // 小的排前面；新上傳的預設 0，會排最前
    services: z.preprocess((v) => v || [], z.array(z.string())), // 另外顯示在哪些服務頁
    home: z.preprocess(blank, z.boolean().default(true)),
  }),
});

export const collections = { news, gallery };
