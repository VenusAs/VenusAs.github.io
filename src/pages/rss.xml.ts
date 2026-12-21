import rss from '@astrojs/rss';
import type { APIRoute } from 'astro';
import catalogue from '../../scripts/wechat-profile/articles.json';

export const GET: APIRoute = ({ site }) => {
  const archive = new URL(import.meta.env.BASE_URL + 'writing/', site);
  return rss({
    site: archive,
    title: '拾级日记 · 孙启明',
    description: '我做过的 AI 实验、产品复盘和大模型原理。',
    customData: '<language>zh-CN</language>',
    items: catalogue.articles.map(entry => ({
      title: entry.title,
      link: new URL(entry.slug + '/', archive).href,
      pubDate: new Date(entry.date + '+08:00'),
      description: entry.summary,
      categories: [entry.group, entry.tag],
    })).sort((a, b) => b.pubDate.getTime() - a.pubDate.getTime()),
  });
};
