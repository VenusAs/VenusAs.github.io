import { test, expect } from './shared';
import catalogue from '../scripts/wechat-profile/articles.json' with { type: 'json' };
import { readFile } from 'node:fs/promises';

for (const lang of ['zh','en'] as const) {
  test(`featured writing and the full index match the public catalogue in ${lang}`, async ({ page }) => {
    const base = lang === 'zh' ? '/' : '/en/';
    await page.goto(base + '#writing');
    const selected = page.locator('#writing .article-title');
    await expect(selected).toHaveCount(catalogue.featured.length);
    for (const [i, slug] of catalogue.featured.entries()) {
      await expect(selected.nth(i)).toHaveAttribute('href', '/writing/' + slug + '/');
    }
    await page.locator('#writing .section-more a').click();
    await expect(page).toHaveURL(new RegExp(base + 'writing/$'));
    await expect(page.locator('.index section')).toHaveCount(new Set(catalogue.articles.map(a => a.group)).size);
    const articles = page.locator('.article-list li');
    await expect(articles).toHaveCount(catalogue.articles.length);
    for (const [i, article] of catalogue.articles.entries()) {
      const post = articles.nth(i);
      await expect(post.locator('time')).toHaveAttribute('datetime', article.date.slice(0,10));
      await expect(post.locator('.article-title')).toHaveText(lang === 'zh' ? article.title : article.english);
      await expect(post.locator('.wechat')).toHaveAttribute('href', article.url);
      await expect(post.locator('.article-title')).toHaveAttribute('hreflang','zh-CN');
    }
    await page.locator('.contents a').last().click();
    await expect(page).toHaveURL(/#models$/);
    await expect(page.locator('#models h2')).toBeInViewport();
    await page.locator('.language-switch').click();
    await expect(page.locator('html')).toHaveAttribute('lang', lang==='zh' ? 'en':'zh-CN');
    await expect(page.locator('.index .article-list li')).toHaveCount(catalogue.articles.length);
  });
}

test('all published articles render once, without GitHub chrome or missing illustrations', async ({page}) => {
  test.setTimeout(100_000);
  const errors: string[] = [];
  page.on('pageerror', err => errors.push(err.message));
  page.on('requestfailed', request => errors.push(request.url()));
  page.on('request', request => {
    if (request.url().startsWith('http') && new URL(request.url()).hostname !== '127.0.0.1') errors.push(request.url());
  });
  for(const article of catalogue.articles) {
    await page.goto('/writing/' + article.slug + '/');
    await expect(page.locator('h1')).toHaveText(article.title);
    await expect(page.locator('meta[property="og:type"]')).toHaveAttribute('content','article');
    await expect(page.locator('.byline a').first()).toHaveAttribute('href', article.url);
    await expect(page.locator('.byline a').last()).toHaveAttribute('href','https://github.com/VenusAs/VenusAs/blob/main/writing/' + article.slug + '.md');
    await expect(page.locator('.prose')).not.toContainText(/\*\*|← 拾级日记|写作目录/);
    const chapters = await page.locator('.chapter-list a').evaluateAll(links => links.map(link => document.getElementById(decodeURIComponent((link as HTMLAnchorElement).hash.slice(1)))?.tagName));
    expect(chapters.length).toBeGreaterThan(0);
    expect(chapters.every(tag => tag === 'H2')).toBeTruthy();
    const images=await page.locator('.prose img').evaluateAll(async images => {
      return Promise.all(images.map(async image => {
        const img = image as HTMLImageElement;
        img.loading = 'eager';
        await img.decode();
        return img.naturalWidth > 0 && img.alt.trim().length > 0;
      }));
    });
    expect(images.every(Boolean), article.slug).toBeTruthy();
    const source = await readFile('github-profile/writing/' + article.slug + '.md', 'utf8');
    expect(source).toContain(article.url);
    expect(images.length).toBe(source.match(/!\[.*?\]\(\.\/images\//g)?.length ?? 0);
    for(const width of [320,390,768,1440]){
      await page.setViewportSize({width,height:844});
      expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),article.slug+' at '+width).toBeTruthy();
    }
  }
  expect(errors).toEqual([]);
});

test('phone reading has a collapsible outline, image viewer, neighbors and a route back to the index',async({page})=>{
  await page.setViewportSize({width:390,height:844});
  await page.goto('/writing/token/');
  const contents = page.locator('.chapter-list');
  await expect(contents.locator('ol')).toBeHidden();
  await contents.locator('summary').click();
  await contents.locator('a').first().click();
  await expect(page.locator('.prose h2').first()).toBeInViewport();
  await page.locator('.prose .expand-photo').first().click();
  const viewer = page.getByRole('dialog');
  await expect(viewer).toBeVisible();
  await viewer.locator('img').evaluate((img:HTMLImageElement)=>img.decode());
  await viewer.locator('.zoom-image').click();
  expect(await viewer.locator('.zoom-viewport').evaluate(el=>el.scrollWidth>el.clientWidth)).toBeTruthy();
  await page.keyboard.press('Enter');
  await expect(viewer.locator('.zoom-image')).toHaveAttribute('aria-pressed','false');
  await page.keyboard.press('Escape');
  await expect(viewer).toBeHidden();
  await page.locator('.next-article').click();
  await expect(page).toHaveURL(/\/writing\/transformer\/$/);
  await page.locator('.reader-header .reader-back').click();
  await expect(page).toHaveURL(/\/writing\/$/);
});

test('RSS links to the Chinese articles and robots.txt lists the sitemap', async ({request}) => {
  const feed = await request.get('/rss.xml');
  expect(feed.ok()).toBeTruthy();
  const xml = await feed.text();
  expect(xml.match(/<item>/g)).toHaveLength(catalogue.articles.length);
  for (const article of catalogue.articles) {
    expect(xml).toContain(`<link>https://venusas.github.io/writing/${article.slug}/</link>`);
  }
  const rules = await request.get('/robots.txt');
  expect(await rules.text()).toContain('Sitemap: https://venusas.github.io/sitemap-index.xml');
});
