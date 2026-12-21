import { expect, test } from './shared';

test.beforeEach(async ({page}) => {
  await page.addInitScript(() => Object.defineProperty(window,'WebGL2RenderingContext',{value:undefined}));
});

test('the root always opens on the cover, and Enter opens a distinct overview', async ({page}) => {
  await page.goto('/');
  const cover = page.locator('#cover');
  await expect(cover).toBeVisible();
  await expect(cover).toContainText('古人把清晨的金星叫作「启明」。');
  await expect(cover).toContainText('孙启明');
  await expect(page.locator('.rail, .window-bar, .command-bar, [data-panel]').filter({visible: true})).toHaveCount(0);
  await expect(page.locator('.cover-enter')).toBeInViewport();
  await page.keyboard.press('Enter');
  await expect(page).toHaveURL(/\/#about$/);
  await expect(cover).toBeHidden();
  await expect(page.locator('.rail a:visible')).toHaveCount(5);
  await expect(page.locator('#about .preview:visible')).toHaveCount(3);
  await expect(page.locator('.preview-copy strong')).toHaveText(['Seed Studio','Biu-Work','映物 Studio']);
  await expect(page.locator('#about .shortcut:visible')).toHaveCount(2);
  await page.goBack();
  await expect(cover).toBeVisible();
  await page.goForward();
  await expect(page.locator('#about')).toBeVisible();
  await page.locator('.mast .logo').click();
  await expect(page).toHaveURL(/\/$/);
  await page.reload();
  await expect(cover).toBeVisible();
  await expect(page.locator('.rail')).toBeHidden();
});

test('overview shortcuts, deep links and translations keep the requested view', async ({page}) => {
  await page.goto('/#about');
  await expect(page.locator('#cover')).toBeHidden();
  await page.locator('.experiment-shortcut').click();
  await expect(page.locator('#knowledge')).toHaveAttribute('data-offset','0');
  await page.goBack();
  await page.locator('.writing-shortcut').click();
  await expect(page.locator('#writing')).toBeVisible();
  await page.locator('.language-switch').click();
  await expect(page).toHaveURL(/\/en\/#writing$/);
  await page.locator('.mast .logo').click();
  await expect(page.locator('#cover')).toBeVisible();
  await expect(page.locator('.cover-story')).toContainText('Qiming');
  await page.locator('.language-switch').click();
  await expect(page.locator('.cover-enter')).toHaveText('进入主页');
  await page.goto('/#seed');
  await expect(page.locator('#cover')).toBeHidden();
  await expect(page.locator('#seed')).toBeInViewport();
});

test('direct project visits leave the 3D cover dormant until it is requested', async ({page}) => {
  await page.goto('/#biu');
  await expect(page.locator('#biu')).toHaveAttribute('data-offset','0');
  await expect(page.locator('#scene-frame')).not.toHaveAttribute('data-source', 'poster');
  await page.locator('.mast .logo').click();
  await expect(page.locator('#scene-frame')).toHaveAttribute('data-source', 'poster');
});

test.describe('touch cover', () => {
  test.use({ isMobile: true, hasTouch: true, viewport: {width: 390, height: 844} });
  test('the main action remains in view in both orientations and opens the selected project', async ({page}) => {
    await page.goto('/');
    for(const [width,height] of [[390,844],[844,390],[768,1024],[820,700],[320,568]]){
      await page.setViewportSize({width,height});
      await expect(page.locator('.cover-enter')).toBeInViewport({ratio:.99});
      await expect(page.locator('#scene-frame')).toBeInViewport({ratio:.99});
      expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBeLessThanOrEqual(width);
    }
    await page.locator('.cover-enter').tap();
    await page.locator('.preview.seed').tap();
    await expect(page.locator('#seed')).toHaveAttribute('data-offset','0');
    await expect(page.locator('.rail')).toBeInViewport();
  });
});
