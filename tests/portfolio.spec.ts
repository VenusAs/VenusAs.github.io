import { expect, test } from './shared';

const github = 'https://github.com/VenusAs';

for (const [route, lang, greeting, projects] of [
  ['/', 'zh-CN', '嗨，我是孙启明。', ['Seed Studio', 'Biu-Work', '映物 Studio']],
  ['/en/', 'en', 'Hi, I’m Venus.', ['Seed Studio', 'Biu-Work', 'Yingwu Studio']],
] as const) {
  test(`published profile with the three featured projects and public links in ${lang}`, async ({page}) => {
    await page.goto(route);
    await expect(page.locator('html')).toHaveAttribute('lang', lang);
    await expect(page).toHaveTitle(/Venus/);
    await expect(page.locator('main h1')).toHaveText(greeting);
    await expect(page.locator('main section')).toHaveCount(5);
    await expect(page.locator('main h2')).toHaveCount(4);
    await expect(page.locator('.project h3')).toHaveText([...projects]);
    await expect(page.locator('#writing .note')).toHaveCount(4);
    await expect(page.locator('body')).not.toContainText(/待补充|示例文字|Preview mode|20XX|To be added|Design World|Explore New Ideas/);
    await expect(page.locator('meta[name="robots"][content*="noindex"], a[href="#"], a[href=""]')).toHaveCount(0);
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href', 'https://venusas.github.io' + route);
    await expect(page.locator('link[hreflang="en"]')).toHaveAttribute('href','https://venusas.github.io/en/');
    await expect(page.locator('meta[property="og:image"]')).toHaveAttribute('content','https://venusas.github.io/images/venus.png');
    await expect(page.locator('#seed .demo-link')).toHaveAttribute('href', route + 'projects/seed-studio/#demo');
    await expect(page.locator('#seed .project-links a').last()).toHaveAttribute('href', github + '/PM-dataset-engine');
    await expect(page.locator('#biu .demo-link')).toHaveAttribute('href', github + '/Biu-Work#demo');
    await expect(page.locator('#yingwu .demo-link')).toHaveAttribute('href', github + '/yingwu-product-studio/blob/main/media/demo.gif');
    await expect(page.locator('#knowledge .lab-question')).toContainText(lang === 'en' ? 'cafeteria' : '公司食堂的菜谱是什么？');
    await expect(page.locator('#knowledge .exhibit-actions a').last()).toHaveAttribute('href', github + '/RAG-enterprise-kb/blob/main/eval_set.json');
    await expect(page.locator('.contact-email')).toHaveAttribute('href', 'mailto:sunqmpubg@126.com');
    await expect(page.locator('#contact a[href*="github.com"]')).toHaveAttribute('href', github);
    await expect(page.locator('.command-bar')).toContainText('孙启明');
    await expect(page.locator('.rail a')).toHaveCount(5);
    await expect(page.locator('#about .decision-case')).toHaveCount(3);
    await expect(page.locator('.experiment')).toHaveCount(3);
    const loaded = await page.locator('.project-visual img, .poster').evaluateAll(async images => {
      await Promise.all(images.map(image => {
        const img = image as HTMLImageElement;
        img.loading = 'eager';
        return img.decode();
      }));
      return images.length;
    });
    expect(loaded).toBe(4);
  });

  test(`step-by-step walkthroughs are controllable with keyboard and pointer in ${lang}`, async ({page}) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto(route);
    await page.locator('.cover-enter').click();
    for (const [slug, count] of [['biu', 5], ['yingwu', 4]] as const) {
      await page.locator('.rail a[href="#work"]').click();
      await page.locator(`[data-go="${slug}"]`).click();
      const link = page.locator(`#${slug} .demo-link`);
      await link.click();
      const dialog = page.getByRole('dialog');
      await expect(dialog).toBeVisible();
      await expect(dialog.locator('.step-prev')).toBeDisabled();
      const zoom = dialog.locator('figure:visible .zoom-image');
      await dialog.locator('figure:visible img').evaluate((img:HTMLImageElement) => img.decode());
      await zoom.click();
      await expect(zoom).toHaveAttribute('aria-pressed','true');
      expect(await dialog.locator('figure:visible .zoom-viewport').evaluate(el => el.scrollWidth > el.clientWidth)).toBeTruthy();
      await page.keyboard.press('ArrowRight');
      await expect(dialog.locator('figure:visible')).toContainText(`2 / ${count}`);
      await page.keyboard.press('ArrowLeft');
      await expect(zoom).toHaveAttribute('aria-pressed','false');
      await dialog.locator('.step-next').click();
      await dialog.locator('.step-prev').focus();
      await page.keyboard.press('Enter');
      await expect(dialog.locator('.step-next')).toBeFocused();
      for (let i=1; i<=count; i++) {
        const visible = dialog.locator('figure:visible');
        await expect(visible).toContainText(`${i} / ${count}`);
        await visible.locator('img').evaluate((img: HTMLImageElement) => img.decode());
        if (slug === 'biu' && i === 3) await expect(visible).toContainText('4,650');
        await dialog.locator('.step-next').click();
      }
      await expect(dialog.locator('figure:visible')).toContainText(`1 / ${count}`);
      expect(await dialog.evaluate(el => el.scrollWidth<=el.clientWidth)).toBeTruthy();
      await page.keyboard.press('Escape');
      await expect(dialog).not.toBeVisible();
      await expect(link).toBeFocused();
    }
  });
}

test('keyboard shortcut, language switch, section anchors and Seed Studio round trip', async ({page}) => {
  await page.goto('/');
  await page.keyboard.press('Tab');
  await expect(page.locator('.skip-link')).toBeFocused();
  await page.keyboard.press('Enter');
  await expect(page.locator('#main-content')).toBeFocused();
  await page.locator('.language-switch').click();
  await expect(page).toHaveURL(/\/en\/$/);
  await page.locator('.cover-enter').click();
  await page.locator('.rail [data-tab=work]').click();
  await expect(page).toHaveURL(/\/en\/#work$/);
  await expect(page.locator('#work-title')).toBeInViewport();
  await page.locator('#seed .demo-link').click();
  await expect(page).toHaveURL(/\/en\/projects\/seed-studio\/#demo$/);
  await expect(page.locator('#rate')).toHaveText('83.3%');
  await page.locator('.back').click();
  await expect(page).toHaveURL(/\/en\/#work$/);
  for (const section of ['work','lab','writing','about','contact']) {
    await page.locator(`.rail a[href="#${section}"]`).click();
    await expect(page.locator(`#${section}`)).toBeInViewport();
    await expect(page.locator('.rail a[aria-current]')).toHaveAttribute('href','#'+section);
    await expect(page.locator('[data-panel]:visible')).toHaveCount(1);
  }
  await page.locator('.language-switch').click();
  await expect(page.locator('html')).toHaveAttribute('lang','zh-CN');
});

test('copy the public email and retain the mail link', async ({page,context}) => {
  await context.grantPermissions(['clipboard-write','clipboard-read']);
  await page.goto('/#contact');
  await page.locator('.copy-button').click();
  await expect(page.locator('.copy-button')).toContainText('已复制');
  expect(await page.evaluate(() => navigator.clipboard.readText())).toBe('sunqmpubg@126.com');
  await expect(page.locator('.contact-email')).toHaveAttribute('href','mailto:sunqmpubg@126.com');
});

test('mobile, tablet, desktop and 200% text fit without horizontal scrolling', async ({page}) => {
  for (const route of ['/', '/en/', '/writing/', '/en/writing/', '/writing/rag/']) {
    await page.goto(route);
    for (const width of [1440,1024,834,768,700,641,430,390,360,320]) {
      await page.setViewportSize({width, height: 900});
      expect(await page.evaluate(() => document.documentElement.scrollWidth), route + ' at ' + width).toBeLessThanOrEqual(width);
      if (route === '/en/writing/') {
        const lines = await page.locator('.nav-links a').evaluateAll(links => links.map(link => {
          const range = document.createRange();
          range.selectNodeContents(link);
          return range.getClientRects().length;
        }));
        expect(lines, 'Reading navigation at ' + width).toEqual([1, 1, 1, 1, 1]);
      }
    }
    await page.evaluate(() => { document.documentElement.style.fontSize = '200%'; });
    expect(await page.evaluate(() => document.documentElement.scrollWidth), route + ' at 200%').toBeLessThanOrEqual(320);
    await expect(page.locator(route === '/' || route === '/en/' ? '.cover-enter' : 'footer')).toBeVisible();
  }
});

test('JavaScript-free pages retain the name, project links, articles and email', async ({browser}) => {
  const page = await browser.newPage({ javaScriptEnabled: false, viewport: {width: 360, height: 740} });
  await page.goto('/');
  await expect(page.locator('.poster')).toBeVisible();
  await expect(page.locator('.controls')).toBeHidden();
  await expect(page.locator('.copy-button')).toBeHidden();
  await expect(page.locator('.project-links a')).toHaveCount(6);
  await expect(page.locator('.experiment .exhibit-actions a')).toHaveCount(6);
  await expect(page.locator('.lab-result p').first()).toBeVisible();
  await expect(page.locator('.contact-email')).toBeVisible();
  await page.locator('.article-title').first().click();
  await expect(page.locator('.prose h2').first()).toBeVisible();
  await page.close();
});
