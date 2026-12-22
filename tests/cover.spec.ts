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
  await expect(page.locator('#about .decision-case:visible')).toHaveCount(3);
  await expect(page.locator('.decision-case .input .mono')).toHaveText(['INPUT 01','INPUT 02','INPUT 03']);
  await expect(page.locator('.decision-case .output .mono')).toHaveText(['OUTPUT 01','OUTPUT 02','OUTPUT 03']);
  await expect(page.locator('.decision-core')).toContainText('产品定义与决策');
  await expect(page.locator('.decision-node:visible')).toHaveCount(6);
  expect(await page.locator('#about').evaluate(el => el.getAnimations({ subtree: true }).length)).toBe(0);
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
  await page.locator('.product-cta').click();
  await expect(page.locator('[data-location]')).toHaveText('products');
  await expect(page.locator('#seed')).toHaveAttribute('data-offset','0');
  await page.goBack();
  await page.locator('.project-shortcut').click();
  await expect(page.locator('[data-location]')).toHaveText('projects');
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
    await page.locator('.decision-case.seed .output').tap();
    await expect(page.locator('#seed')).toHaveAttribute('data-offset','0');
    await expect(page.locator('.rail')).toBeInViewport();
  });
});

test('PM inputs and deliverables show outcomes and open the relevant examples by pointer or keyboard', async ({page}) => {
  await page.goto('/#about');
  const notes = page.locator('.case-note:visible');
  await expect(notes).toHaveCount(1);
  await expect(notes).toContainText('产品决策的成效');
  await expect(notes).toContainText('少做重复工作');
  await page.locator('.seed .input').hover();
  await expect(notes).toContainText('对照原文改判');
  await page.locator('.biu .input').hover();
  await expect(notes).toContainText('差旅预算');
  await page.locator('.yingwu .output').hover();
  await expect(notes).toContainText('拍摄方案');
  await page.mouse.move(0, 0);
  await expect(notes).toHaveClass(/overview-effect/);
  await page.locator('.writing-shortcut').focus();
  for (const id of ['seed', 'biu', 'yingwu']) {
    await page.keyboard.press('Tab');
    const link = page.locator('.decision-case.' + id);
    await expect(link).toBeFocused();
    await expect(link).toHaveAttribute('href', '#' + id);
    await expect(notes).toHaveId('example-' + id);
  }
  await page.keyboard.press('Enter');
  await expect(page.locator('#work [data-offset="0"]')).toHaveId('yingwu');
});

test('entry animates the decision map once and keeps the next navigation responsive', async ({page}) => {
  await page.emulateMedia({ reducedMotion: 'no-preference' });
  await page.goto('/');
  await page.locator('.cover-enter').click();
  const output = page.locator('.decision-case.yingwu .output');
  await expect.poll(() => output.evaluate(node => node.getAnimations().length)).toBeGreaterThan(0);
  await page.locator('.rail [data-tab=lab]').click();
  await expect(page.locator('#lab')).toBeVisible();
  await page.goBack();
  await expect(page.locator('#about')).toBeVisible();
  await expect.poll(() => output.evaluate(node => node.getAnimations().length)).toBe(0);
  await page.reload();
  await expect(output).toBeVisible();
  expect(await output.evaluate(node => node.getAnimations().length)).toBe(0);
});
