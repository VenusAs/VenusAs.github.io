import { expect, test } from './shared';

test.describe('appearance without WebGL', () => {
  test.beforeEach(async ({ page }) => {
    await page.addInitScript(() => Object.defineProperty(window, 'WebGL2RenderingContext', { value: undefined }));
  });

  test('follows system colors until the visitor chooses a mode, including the responsive cover', async ({ page }) => {
    await page.emulateMedia({ colorScheme: 'dark' });
    await page.goto('/');
    const poster = page.locator('.poster');
    const src = () => poster.evaluate((image: HTMLImageElement) => image.currentSrc);
    const root = page.locator('html');
    const toggle = page.locator('.theme-toggle');
    await expect(root).toHaveCSS('color-scheme', 'dark');
    await expect.poll(src).toContain('/venus-still.webp');
    await expect(toggle).toHaveAccessibleName('切换到浅色模式');
    await page.emulateMedia({ colorScheme: 'light' });
    await expect(root).toHaveCSS('color-scheme', 'light');
    await expect.poll(src).toContain('/venus-day-still.webp');
    await expect(toggle).toHaveAccessibleName('切换到深色模式');
    await page.setViewportSize({ width: 390, height: 844 });
    await expect.poll(src).toContain('/venus-mobile-day-still.webp');
    await toggle.focus();
    await page.keyboard.press('Enter');
    await expect(root).toHaveCSS('color-scheme', 'dark');
    await expect.poll(src).toContain('/venus-mobile-still.webp');
    await expect(page.locator('.cover-enter')).toBeVisible();
    await page.emulateMedia({ colorScheme: 'dark' });
    await page.emulateMedia({ colorScheme: 'light' });
    await page.reload();
    await expect(root).toHaveCSS('color-scheme', 'dark');
    await expect(page.locator('meta[name="theme-color"]')).toHaveAttribute('content', '#050607');
    await expect.poll(src).toContain('/venus-mobile-still.webp');
  });

  test('retains case selection and carries a manual choice through translations, reading and the demo', async ({ page }) => {
    await page.emulateMedia({ colorScheme: 'light' });
    await page.goto('/#biu');
    const toggle = page.locator('.theme-toggle');
    const preview = page.locator('#biu .project-visual');
    const color = () => preview.evaluate(el => getComputedStyle(el).backgroundImage);
    const before = await color();
    await toggle.click();
    await expect(toggle).toHaveAccessibleName('切换到浅色模式');
    await expect.poll(color).not.toBe(before);
    await expect(page.locator('#biu .product-thinking')).toBeVisible();
    await expect(page.locator('.product-options [aria-pressed=true]')).toHaveAttribute('data-go', 'biu');
    await page.locator('.language-switch').click();
    await expect(page).toHaveURL(/\/en\/#biu$/);
    await expect(toggle).toHaveAccessibleName('Switch to light mode');
    for (const path of ['/en/writing/', '/writing/rag/', '/projects/seed-studio/', '/en/projects/seed-studio/']) {
      await page.goto(path);
      await expect(page.locator('html')).toHaveCSS('color-scheme', 'dark');
      await expect(toggle).toBeVisible();
    }
    await page.locator('#next').click();
    await toggle.click();
    await expect(page.locator('#position')).toHaveText('2 / 12');
    await expect(toggle).toHaveAccessibleName('Switch to dark mode');
    await page.locator('.back').click();
    await expect(page.locator('html')).toHaveCSS('color-scheme', 'light');
    await expect(page.locator('#work')).toBeVisible();
  });

  test('a slow poster request keeps the previous frame legible and the planet in its own colors', async ({ page }) => {
    await page.emulateMedia({ colorScheme: 'dark' });
    await page.goto('/');
    const poster = page.locator('.poster');
    await expect(poster).toHaveAttribute('data-matte', 'dark');
    const planet = () => page.locator('#scene-frame picture').evaluate(el => getComputedStyle(el, '::after').content);
    let resume!: () => void;
    const gate = new Promise<void>(resolve => { resume = resolve; });
    await page.route('**/venus-day-still.webp', async route => {
      await gate;
      await route.continue();
    });
    try {
      await page.locator('.theme-toggle').click();
      await expect(page.locator('html')).toHaveCSS('color-scheme', 'light');
      await expect(poster).toHaveAttribute('data-matte', 'dark');
      await expect(poster).not.toHaveCSS('filter', 'none');
      await expect.poll(planet).not.toBe('none');
    } finally {
      resume();
    }
    await expect(poster).toHaveAttribute('data-matte', 'light');
    await expect(poster).toHaveCSS('filter', 'none');
    await expect.poll(planet).toBe('none');
  });

  test('open tabs stay in sync without losing the current reading position', async ({ page, context }) => {
    await page.emulateMedia({ colorScheme: 'dark' });
    await page.goto('/writing/rag/');
    const other = await context.newPage();
    await other.emulateMedia({colorScheme: 'light'});
    await other.goto('/en/#yingwu');
    await page.evaluate(async () => {
      await document.fonts.ready;
      window.scrollTo({top: 540, behavior: 'instant'});
    });
    await other.locator('.theme-toggle').click();
    await expect(page.locator('html')).toHaveCSS('color-scheme', 'dark');
    await other.locator('.theme-toggle').click();
    await expect(page.locator('html')).toHaveCSS('color-scheme', 'light');
    expect(await page.evaluate(() => scrollY)).toBe(540);
    await expect(other.locator('#yingwu .demo-link')).toBeVisible();
    await other.close();
  });

  test('manual switching works even if site storage is blocked', async ({ page }) => {
    const errors: string[] = [];
    page.on('pageerror', error => errors.push(error.message));
    await page.addInitScript(() => {
      Object.defineProperty(window, 'localStorage', { get() { throw new DOMException('Blocked', 'SecurityError'); } });
    });
    await page.emulateMedia({ colorScheme: 'dark' });
    await page.goto('/#about');
    await page.locator('.theme-toggle').click();
    await expect(page.locator('html')).toHaveCSS('color-scheme', 'light');
    await page.locator('.product-cta').click();
    await expect(page.locator('#seed .product-problem')).toBeVisible();
    expect(errors).toEqual([]);
  });
});

test('repaints paused 3D glass on a theme change without resetting the selected pose', async ({ page }) => {
  await page.route('**/*.glb', route => route.abort());
  await page.emulateMedia({ colorScheme: 'dark', reducedMotion: 'reduce' });
  await page.goto('/');
  await expect(page.locator('#scene-frame')).toHaveAttribute('data-source', 'fallback', { timeout: 15000 });
  await page.locator('#next').click();
  const scene = page.locator('#scene');
  const before = await scene.screenshot();
  await page.locator('.theme-toggle').click();
  await expect(page.locator('#scene-frame')).toHaveCSS('mix-blend-mode', 'multiply');
  expect((await scene.screenshot()).equals(before)).toBe(false);
  await expect(page.locator('.dot').last()).toHaveAttribute('aria-pressed', 'true');
  await expect(page.locator('#motion')).toHaveClass(/paused/);
  await page.locator('.theme-toggle').click();
  await expect(page.locator('#scene-frame')).toHaveCSS('mix-blend-mode', 'screen');
  expect((await scene.screenshot()).equals(before)).toBe(true);
});
