import { test, expect } from './shared';

test('loads the specified remote GLB and initializes WebGL without shader errors', async ({ page }) => {
  test.setTimeout(120_000);
  const errors: string[] = [];
  const modelStatuses: number[] = [];
  page.on('pageerror', error => errors.push(error.message));
  page.on('console', message => {
    if (message.type() === 'error') errors.push(message.text());
  });
  page.on('response', response => {
    if (response.url().endsWith('.glb')) modelStatuses.push(response.status());
  });
  await page.setViewportSize({ width: 1440, height: 806 });
  await page.goto('/');
  await expect(page.locator('#loader')).toHaveClass(/done/, { timeout: 60_000 });
  await expect(page.locator('#loader')).toHaveAttribute('data-model-source', 'remote-glb');
  expect(modelStatuses).toContain(200);
  const canvas = page.locator('#scene');
  expect(await canvas.evaluate(element => ({ width: element.width, height: element.height, webgl: !!element.getContext('webgl2') }))).toEqual({ width: 1440, height: 806, webgl: true });
  await page.evaluate(() => document.fonts.ready);
  expect(await page.evaluate(() => document.fonts.check('800 100px Poppins'))).toBe(true);
  expect(errors).toEqual([]);
});

test('supports drag, arrow controls, dots, keyboard rotation, and portfolio navigation', async ({ page }) => {
  test.setTimeout(120_000);
  const errors: string[] = [];
  page.on('pageerror', error => errors.push(error.message));
  await page.goto('/');
  await expect(page.locator('#loader')).toHaveClass(/done/, { timeout: 60_000 });
  const canvas = page.locator('#scene');
  await canvas.focus();
  await page.keyboard.press('ArrowRight');
  await page.locator('.dot').nth(2).click();
  await expect(page.locator('.dot.active')).toHaveCount(1);
  await expect(page.locator('.dot').nth(2)).toHaveAttribute('aria-pressed', 'true');
  const bounds = await canvas.boundingBox();
  if (!bounds) throw new Error('Canvas bounds are missing');
  const x = bounds.x + bounds.width * 0.5;
  const y = bounds.y + bounds.height * 0.48;
  await page.mouse.move(x, y);
  await page.mouse.down();
  await page.mouse.move(x + 120, y + 45, { steps: 6 });
  await expect(canvas).toHaveClass(/dragging/);
  await page.mouse.up();
  await expect(canvas).not.toHaveClass(/dragging/);
  await page.locator('#next').click();
  await page.getByRole('link', { name: 'Portfolio', exact: true }).click();
  await expect(page).toHaveURL(/#work$/);
  expect(errors).toEqual([]);
});

test('uses the rounded-box fallback when the remote model cannot be loaded', async ({ page }) => {
  test.setTimeout(120_000);
  await page.route('**/*.glb', route => route.abort('failed'));
  await page.goto('/');
  await expect(page.locator('#loader')).toHaveClass(/done/, { timeout: 60_000 });
  await expect(page.locator('#loader')).toHaveAttribute('data-model-source', 'fallback');
  expect(await page.locator('#scene').evaluate(element => element.width)).toBe(1440);
});

test('positions mobile controls as specified without horizontal overflow', async ({ page }) => {
  test.setTimeout(120_000);
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/');
  await expect(page.locator('#loader')).toHaveClass(/done/, { timeout: 60_000 });
  const nav = await page.locator('.nav').boundingBox();
  const arrows = await page.locator('.arrows').boundingBox();
  const cta = await page.locator('.cta-row').boundingBox();
  if (!nav || !arrows || !cta) throw new Error('Mobile control bounds are missing');
  expect(arrows.y).toBeGreaterThan(nav.y + nav.height);
  expect(Math.abs(cta.y + cta.height - 820)).toBeLessThan(2);
  const sizes = await page.evaluate(() => ({ width: document.documentElement.scrollWidth, viewport: window.innerWidth }));
  expect(sizes.width).toBeLessThanOrEqual(sizes.viewport);
  await expect(page.locator('.nav-links li:nth-child(2)')).toBeHidden();
  await page.setViewportSize({ width: 430, height: 844 });
  await expect(page.locator('.nav-links li:nth-child(2)')).toBeVisible();
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(430);
  await page.setViewportSize({ width: 390, height: 844 });
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(390);
});
