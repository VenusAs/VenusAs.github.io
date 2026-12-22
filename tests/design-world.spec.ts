import { test, expect } from './shared';

test('real GLB, local Poppins and WebGL work after portrait and landscape resizes', async ({page}) => {
  test.setTimeout(80_000);
  const errors:string[] = [];
  const statuses:number[] = [];
  page.on('pageerror', error => errors.push(error.message));
  page.on('console', msg => {
    if (msg.type() === 'error' || /GL_INVALID|Shader Error/i.test(msg.text())) errors.push(msg.text());
  });
  page.on('response', response => {
    if (response.url().endsWith('.glb')) statuses.push(response.status());
  });
  await page.setViewportSize({width:390,height:844});
  await page.goto('/');
  await expect(page.locator('#scene-frame')).toHaveAttribute('data-source','remote-glb',{timeout:30000});
  expect(statuses).toContain(200);
  await expect(page.locator('#motion')).toHaveClass(/paused/);
  expect(await page.evaluate(() => document.fonts.check('800 100px Poppins'))).toBeTruthy();
  for (const [width,height] of [[390,844],[844,390],[1440,806],[768,1024],[320,640]]) {
    await page.setViewportSize({width,height});
    const canvas = page.locator('#scene');
    await expect.poll(() => canvas.evaluate(node => {
      const el = node as HTMLCanvasElement;
      return !!el.getContext('webgl2') && el.clientWidth === el.width && el.clientHeight === el.height;
    })).toBeTruthy();
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(width);
    const state = await page.evaluate(() => ({
      nav:document.querySelector('.mast')!.getBoundingClientRect().bottom,
      width:document.querySelector('#scene')!.getBoundingClientRect().width,
      right:document.querySelector('#scene')!.getBoundingClientRect().right,
      controls:document.querySelector('.arrows')!.getBoundingClientRect().top,
      touch:getComputedStyle(document.querySelector('#scene')!).touchAction,
    }));
    expect(state.controls).toBeGreaterThan(state.nav);
    expect(state.width).toBeGreaterThan(width * .4);
    expect(state.right).toBeLessThanOrEqual(width);
    await expect(page.locator('.rail')).toBeHidden();
    expect(state.touch).toContain('pan-y');
  }
  expect(errors).toEqual([]);
});

test('drag, keyboard, presets and motion toggle work together',async({page})=>{
  test.setTimeout(70_000);
  await page.setViewportSize({width: 960,height:720});
  await page.goto('/en/');
  await expect(page.locator('#scene-frame')).toHaveClass(/ready/,{timeout:30000});
  const canvas=page.locator('#scene');
  const active=page.locator('.dot[aria-pressed="true"]');
  await expect(active).toHaveAccessibleName('Cube view 2');
  const initial = await canvas.screenshot();
  await canvas.focus();
  await page.keyboard.press('ArrowRight');
  await expect(active).toHaveAccessibleName('Cube view 3');
  await canvas.blur();
  expect(initial.equals(await canvas.screenshot())).toBeFalsy();
  await page.locator('#next').click();
  await expect(active).toHaveAccessibleName('Cube view 1');
  await page.locator('.dot').nth(1).click();
  await expect(active).toHaveAccessibleName('Cube view 2');
  const bounds=await canvas.boundingBox();
  if (!bounds) throw new Error('Canvas is missing');
  const x = bounds.x + bounds.width * .5;
  const y = bounds.y + bounds.height * .5;
  await page.mouse.move(x,y);
  await page.mouse.down();
  await page.mouse.move(x+80,y+25,{steps:3});
  await expect(canvas).toHaveClass(/dragging/);
  await page.mouse.up();
  await expect(canvas).not.toHaveClass(/dragging/);
  await page.locator('#motion').click();
  await expect(page.locator('#motion')).toHaveAccessibleName('Pause rotation');
  await page.locator('#motion').click();
  await expect(page.locator('#motion')).toHaveAccessibleName('Start rotation');
  await page.locator('.cover-enter').click();
  await page.getByRole('link',{name:'Products', exact:true}).click();
  await expect(page).toHaveURL(/#work$/);
});

test('blocked model requests use the rounded box and keep rotation controls',async({page})=>{
  await page.route('**/*.glb',route=>route.abort('failed'));
  await page.goto('/');
  await expect(page.locator('#scene-frame')).toHaveAttribute('data-source','fallback',{timeout:20000});
  await expect(page.locator('.arrows')).toBeVisible();
  await page.locator('#prev').click();
  await expect(page.locator('.dot').first()).toHaveAttribute('aria-pressed','true');
});

test('WebGL disabled shows just the matching poster without dead controls',async({page})=>{
  await page.addInitScript(()=>Object.defineProperty(window,'WebGL2RenderingContext',{value:undefined}));
  for(const [width,colorScheme,poster] of [
    [1440, 'light', 'venus-day-still.webp'], [390, 'light', 'venus-mobile-day-still.webp'],
    [1440, 'dark', 'venus-still.webp'], [390, 'dark', 'venus-mobile-still.webp'],
  ] as const) {
    await page.emulateMedia({ colorScheme });
    await page.setViewportSize({width,height:850});
    await page.goto('/');
    await expect(page.locator('#scene-frame')).toHaveAttribute('data-source','poster');
    await expect(page.locator('.controls')).toBeHidden();
    const src=await page.locator('.poster').evaluate(async (img:HTMLImageElement)=>{await img.decode();return img.currentSrc});
    expect(src.endsWith(poster)).toBeTruthy();
    await page.locator('.cover-enter').click();
    await page.locator('.rail [data-tab=work]').click();
    await expect(page.locator('#work-title')).toBeInViewport();
  }
});
