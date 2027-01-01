import rss from '@astrojs/rss';
import { getCollection } from 'astro:content';
import type { APIContext } from 'astro';
import { SITE } from '../config';
import { u, excerpt } from '../lib/url';

export async function GET(context: APIContext) {
  const posts = (await getCollection('news', ({ data }) => !data.draft)).sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());
  return rss({
    title: `${SITE.fullName} 最新消息`,
    description: SITE.description,
    site: context.site!,
    items: posts.map((p) => ({
      title: p.data.title,
      description: excerpt(p.data.description),
      pubDate: p.data.date,
      link: u(`/news/${p.id}/`),
      categories: [p.data.category, ...p.data.tags],
    })),
    customData: '<language>zh-TW</language>',
  });
}
