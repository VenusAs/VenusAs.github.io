import { test, expect } from './shared';
import { mkdir, readFile } from 'node:fs/promises';

test('Chinese page has the expected structure and preview safeguards', async ({ page }) => {
  await page.goto('/');
  await expect(page).toHaveTitle('Design World — Explore New Ideas');
  await expect(page.locator('html')).toHaveAttribute('lang', 'zh-CN');
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Explore New Ideas');
  await expect(page.locator('main section')).toHaveCount(4);
  await expect(page.locator('.project')).toHaveCount(1);
  await expect(page.locator('.project h3')).toHaveText('Seed Studio');
  await expect(page.locator('.project .pending-link')).toHaveCount(0);
  await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', 'noindex, nofollow');
  await expect(page.locator('a[href="#"]')).toHaveCount(0);
  await expect(page.locator('link[hreflang="en"]')).toHaveAttribute('href', '/en/');
});

test('English content is a complete localized page, not browser translation', async ({ page }) => {
  await page.goto('/en/');
  await expect(page).toHaveTitle('Design World — Explore New Ideas');
  await expect(page.locator('html')).toHaveAttribute('lang', 'en');
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Explore New Ideas');
  await expect(page.getByRole('heading', { level: 2, name: 'Work worth caring about.' })).toBeVisible();
  await expect(page.locator('.project-summary').first()).not.toHaveText('用一句话说清楚这个项目，以及它为什么值得被看见。');
});

test('provided identity and contact links are used without inventing missing details', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('.footer-bottom')).toContainText('孙启明 · Venus');
  await expect(page.locator('.wordmark-symbol').first()).toHaveText('v.');
  await expect(page.locator('.personal-details dd').first()).toHaveText('AI Builder · AI Product Manager');
  await expect(page.getByRole('link', { name: 'sunqmpubg@126.com', exact: true })).toHaveAttribute('href', 'mailto:sunqmpubg@126.com');
  await expect(page.locator('.social-links a')).toHaveAttribute('href', 'https://github.com/VenusAs');
  await expect(page.locator('.social-links li')).toHaveCount(1);
  await expect(page.locator('.timeline')).toHaveCount(0);
  await page.goto('/en/');
  await expect(page.locator('.footer-bottom')).toContainText('Venus');
  await expect(page.locator('.social-links a')).toHaveAttribute('href', 'https://github.com/VenusAs');

  for (const file of ['github-profile/README.md', 'github-profile/README.en.md']) {
    const markdown = await readFile(file, 'utf8');
    expect(markdown).toContain('Venus');
    expect(markdown).toContain('https://github.com/VenusAs');
    expect(markdown).toContain('mailto:sunqmpubg@126.com');
  }
});

test('language switch and section navigation work', async ({ page }) => {
  await page.goto('/');
  await page.locator('.language-switch').click();
  await expect(page).toHaveURL(/\/en\/$/);
  await expect(page.locator('html')).toHaveAttribute('lang', 'en');
  await page.getByRole('link', { name: 'Explore Now' }).click();
  await expect(page).toHaveURL(/\/en\/#work$/);
  await expect(page.locator('#work')).toBeInViewport({ ratio: 0.05 });
  await page.locator('.language-switch').click();
  await expect(page).toHaveURL(/127\.0\.0\.1:4321\/$/);
});

test('keyboard navigation, headings, and image loading work', async ({ page }) => {
  const errors: string[] = [];
  page.on('pageerror', error => errors.push(error.message));
  await page.goto('/');
  await page.keyboard.press('Tab');
  await expect(page.locator('.skip-link')).toBeFocused();
  await page.keyboard.press('Enter');
  await expect(page).toHaveURL(/#main-content$/);
  await expect(page.locator('main h1')).toHaveCount(1);
  await expect(page.locator('main h2')).toHaveCount(3);
  for (const image of await page.locator('main img').all()) {
    await image.scrollIntoViewIfNeeded();
  }
  await expect.poll(() => page.locator('main img').evaluateAll(images => images.every(image => image.complete && image.naturalWidth > 0))).toBe(true);
  expect(errors).toEqual([]);
});

test('neither language overflows on mobile, tablet, or desktop', async ({ page }) => {
  for (const width of [360, 768, 1440]) {
    await page.setViewportSize({ width, height: 900 });
    for (const route of ['/', '/en/']) {
      await page.goto(route);
      await expect(page.getByRole('heading', { level: 1 })).toHaveText('Explore New Ideas');
      const sizes = await page.evaluate(() => ({ document: document.documentElement.scrollWidth, viewport: window.innerWidth }));
      expect(sizes.document, `${route} at ${width}px should not overflow`).toBeLessThanOrEqual(sizes.viewport);
    }
  }
});

test('content remains usable at 320px with 200% text size', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 900 });
  for (const route of ['/', '/en/']) {
    await page.goto(route);
    await page.evaluate(() => { document.documentElement.style.fontSize = '200%'; });
    const sizes = await page.evaluate(() => ({ document: document.documentElement.scrollWidth, viewport: window.innerWidth }));
    expect(sizes.document, `${route} at 200% text size should not overflow`).toBeLessThanOrEqual(sizes.viewport);
    await expect(page.getByRole('heading', { level: 1 })).toHaveText('Explore New Ideas');
    await expect(page.locator('.site-footer')).toBeVisible();
  }
});

test('capture desktop, mobile, and bilingual visual previews', async ({ page }, testInfo) => {
  test.setTimeout(120_000);
  await mkdir('artifacts', { recursive: true });
  await page.setViewportSize({ width: 1440, height: 806 });
  await page.goto('/');
  await expect(page.locator('#loader')).toHaveClass(/done/, { timeout: 75_000 });
  await page.evaluate(() => document.fonts.ready);
  await page.evaluate(() => new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve))));
  await page.screenshot({ path: 'artifacts/design-world-desktop.png' });
  await page.screenshot({ path: 'artifacts/home-zh-desktop.png', fullPage: true });
  await page.goto('/en/');
  await expect(page.locator('#loader')).toHaveClass(/done/, { timeout: 45_000 });
  await page.screenshot({ path: 'artifacts/home-en-desktop.png', fullPage: true });
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/');
  await expect(page.locator('#loader')).toHaveClass(/done/, { timeout: 45_000 });
  await page.screenshot({ path: 'artifacts/design-world-mobile.png' });
  await page.screenshot({ path: 'artifacts/home-zh-mobile.png', fullPage: true });
  await testInfo.attach('design-world-desktop', { path: 'artifacts/design-world-desktop.png', contentType: 'image/png' });
});
