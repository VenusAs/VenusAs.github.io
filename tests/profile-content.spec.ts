import { expect, test } from './shared';
import catalogue from '../scripts/wechat-profile/articles.json' with { type: 'json' };

const github = 'https://github.com/VenusAs';
const role = 'AI Builder | AI Product Manager';
const featured = ['agent-evaluation', 'rag', 'lora', 'token'];
const evidence = [
  'RAG-enterprise-kb/blob/main/eval_set.json',
  'Multi-Agent-Customer-Service/blob/main/media/demo.mp4',
  'FactoryGuard/blob/main/DECISIONS.md',
];

for (const prefix of ['/', '/en/']) {
  const zh = prefix === '/';
  test(`the cover and profile use the published identity in ${prefix}`, async ({ page }) => {
    await page.addInitScript(() => Object.defineProperty(window, 'WebGL2RenderingContext', { value: undefined }));
    await page.goto(prefix);
    await expect(page.locator('.cover-identity')).toContainText(role);
    await expect(page.locator('.cover-story p')).toHaveText(zh ? [
      '古人把清晨的金星叫作「启明」。',
      '只凭一点澄澈的微光，便替人间轻轻推开黎明。',
    ] : [
      'Qiming (启明) is an old Chinese name for Venus at dawn.',
      'One clear point of light gently opens the door to dawn.',
    ]);
    await page.locator('.cover-enter').click();
    await expect(page.locator('#about .profession')).toHaveText(role);
    await expect(page.locator('#about .statement')).toHaveText(zh
      ? '我想迎着风，做一名无畏的AI弄潮儿。'
      : 'I’ll ride the AI wave into the wind, unafraid.', { useInnerText: !zh });
    await expect(page.locator('#about .intro-detail')).toContainText(zh
      ? '我愿一直深耕，与这个时代热烈相拥。'
      : 'I’ll keep going deeper into this work and embrace this moment with all my heart.');
    await expect(page.locator('#about')).not.toContainText(/[★☆⭐*]|Orca/);
    const links = page.locator('#about .intro-detail a');
    await expect(links.first()).toHaveAttribute('href', '/writing/model-selection/');
    await expect(links.last()).toHaveAttribute('href', '/writing/rag/');
    await page.locator('.intro-links a[href="#contact"]').click();
    await expect(page.locator('.contact-email')).toHaveText('sunqmpubg@126.com');
    await expect(page.locator('#contact a.contact-item')).toHaveText([
      'GitHub@VenusAs', zh ? '微信公众号拾级日记' : 'WeChat articles拾级日记', zh ? '订阅文章RSS' : 'SubscribeRSS',
    ]);
    await expect(page.locator('#contact a.contact-item').nth(1)).toHaveAttribute('href', prefix + 'writing/');
  });

  test(`project examples, lab sources and featured articles in ${prefix}`, async ({ page }) => {
    await page.goto(prefix + '#work');
    const cards = page.locator('#work .project');
    await expect(cards.locator('h3')).toHaveText(['Seed Studio', 'Biu-Work', zh ? '映物 Studio' : 'Yingwu Studio']);
    await expect(cards.locator('.project-description')).toContainText(zh
      ? ['未发货的商品暂无运单号', '4,650 元', '可颂']
      : ['tracking number', '¥4,650', 'croissant']);
    await expect(page.locator('#biu figcaption').nth(2)).toContainText(/3,000.*1,200.*450.*4,650/);
    await expect(page.locator('#biu figcaption').last()).toContainText(zh ? '拒绝' : 'declined');
    const sources = page.locator('#lab .experiment .exhibit-actions a:last-child');
    for (const [i, path] of evidence.entries()) {
      await expect(sources.nth(i)).toHaveAttribute('href', github + '/' + path);
    }

    expect(catalogue.featured).toEqual(featured);
    const articles = page.locator('#writing .article-title');
    await expect(articles).toHaveCount(featured.length);
    for (const [i, slug] of featured.entries()) {
      const article = catalogue.articles.find(entry => entry.slug === slug)!;
      await expect(articles.nth(i)).toHaveText(zh ? article.title : article.english);
      await expect(articles.nth(i)).toHaveAttribute('href', '/writing/' + slug + '/');
    }
    await expect(page.locator('#writing .section-more a')).toHaveAttribute('href', prefix + 'writing/');
    await expect(page.locator('#writing .section-more a')).toContainText('11');
  });
}
