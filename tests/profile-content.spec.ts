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
    const planet = page.locator('.mast img.logo-mark');
    await expect(planet).toHaveAttribute('src', '/images/venus-avatar.png');
    await expect(page.locator('link[rel="icon"]')).toHaveAttribute('href', '/images/venus-avatar.png');
    await planet.evaluate((image: HTMLImageElement) => image.decode());
    await expect(page.locator('.poster')).toHaveAttribute('alt', /金星|planet/);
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
      ? '我想迎着风，做一名无畏的 AI 弄潮儿。'
      : 'I’ll ride the AI wave into the wind, unafraid.', { useInnerText: !zh });
    await expect(page.locator('#about .intro-detail')).toHaveText(zh
      ? '我愿一直深耕，与这个时代热烈相拥。'
      : 'I’ll keep going deeper into this work and embrace this moment with all my heart.');
    await expect(page.locator('#about')).not.toContainText(/[★☆⭐*]|Orca/);
    await expect(page.locator('#about .motto p')).toHaveCount(2);
    await expect(page.locator('#about .product-cta')).toHaveAttribute('href', '#work');
    await expect(page.locator('.portfolio-counts a')).toHaveText(zh
      ? ['3 款产品', '3 个项目', '11 篇笔记'] : ['3 products', '3 projects', '11 notes']);
    await expect(page.locator('#about .input strong')).toHaveText(zh
      ? ['用户需求', '业务目标', '技术边界'] : ['User needs', 'Business goals', 'AI limits']);
    await expect(page.locator('#about .output strong')).toHaveText(zh
      ? ['问题定义', '需求优先级', '验收标准'] : ['Problem brief', 'Priorities', 'Test criteria']);
    await expect(page.locator('#about .overview-effect')).toContainText(zh ? '如何验收' : 'how to test it');
    await expect(page.locator('.rail [data-tab=work]')).toHaveAccessibleName(zh ? '产品' : 'Products');
    await expect(page.locator('.rail [data-tab=lab]')).toHaveAccessibleName(zh ? '项目' : 'Projects');
    const notes = zh ? '笔记' : 'Notes';
    await expect(page.locator('.rail [data-tab=writing]')).toHaveAccessibleName(notes);
    await expect(page.locator('.writing-shortcut')).toHaveAttribute('href', '#writing');
    await page.locator('.writing-shortcut').click();
    await expect(page.locator('#writing-title')).toHaveText(notes);
  });

  test(`contact channels and links to public work in ${prefix}`, async ({ page }) => {
    await page.goto(prefix + '#contact');
    await expect(page.locator('#contact-title')).toHaveText(zh
      ? '联系我，或继续查看公开作品。'
      : 'Get in touch or explore my work.', { useInnerText: !zh });
    await expect(page.locator('#contact .contact-kind')).toHaveText(zh
      ? ['邮箱', '电话', 'GitHub', '微信公众号']
      : ['Email', 'Phone', 'GitHub', 'WeChat Official Account']);
    await expect(page.locator('.contact-email')).toHaveText('sunqmpubg@126.com');
    await expect(page.locator('#contact a[href="tel:+8613292213567"]')).toContainText('+8613292213567');
    await expect(page.locator(`#contact a[href="${github}"]`)).toContainText('@VenusAs');
    await expect(page.locator('#contact a[href="#knowledge"]')).toHaveCount(0);
    await page.evaluate(() => document.fonts.ready);
    for (const width of [1440, 881, 390, 360, 320]) {
      await page.setViewportSize({ width, height: 844 });
      const layout = await page.locator('#contact').evaluate(panel => {
        const row = panel.querySelector('.contact-item')!;
        const title = panel.querySelector('h2')!;
        return {
          titleLines: Math.round(title.clientHeight / parseFloat(getComputedStyle(title).lineHeight)),
          emailLines: panel.querySelector('.contact-email')!.getClientRects().length,
          fits: row.scrollWidth <= row.clientWidth,
        };
      });
      expect(layout, `Contact at ${width}px`).toEqual({ titleLines: 2, emailLines: 1, fits: true });
    }
    await page.locator('#contact-title a').click();
    await expect(page.locator('#work-title')).toBeInViewport();
    await page.locator('.rail [data-tab=contact]').click();
    await page.locator('#contact a').filter({ hasText: '拾级日记' }).click();
    await expect(page).toHaveURL(prefix + 'writing/');
    await expect(page.locator('.nav img.logo-mark')).toHaveAttribute('src', '/images/venus-avatar.png');
    await expect(page.locator('.back')).toContainText(zh ? '返回笔记' : 'Back to notes');
    await expect(page.locator('.article-list a[href^="https://mp.weixin.qq.com/"]')).toHaveCount(11);
  });

  test(`project examples, lab sources and featured articles in ${prefix}`, async ({ page }) => {
    await page.goto(prefix + '#work');
    await expect(page.locator('#work-title')).toHaveText(zh ? '产品案例' : 'Product cases');
    await expect(page.locator('#lab-title')).toHaveText(zh ? '精选项目' : 'Selected projects');
    const cards = page.locator('#work .project');
    await expect(cards.locator('h3')).toHaveText(['Seed Studio', 'Biu-Work', zh ? '映物 Studio' : 'Yingwu Studio']);
    await expect(cards.locator('.product-problem')).toContainText(zh
      ? ['好样本', '差旅申请', '少返工']
      : ['valid answer', 'travel request', 'reshoots']);
    await expect(cards.locator('.product-thinking p')).toContainText(zh
      ? ['业务规则', '单独授权', '确认环节']
      : ['policy', 'separated drafting', 'review ahead']);
    await expect(cards.locator('.product-preview figcaption')).toContainText(zh
      ? ['缺口', '拒绝授权', '其余七张']
      : ['gaps', 'declines', 'other seven']);
    await expect(cards.locator('.project-description')).toContainText(zh
      ? ['未发货的商品暂无运单号', '4,650 元', '可颂']
      : ['tracking number', '¥4,650', 'croissant']);
    await expect(page.locator('#biu .slides figcaption').nth(2)).toContainText(/3,000.*1,200.*450.*4,650/);
    await expect(page.locator('#biu .slides figcaption').last()).toContainText(zh ? '拒绝' : 'declined');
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
