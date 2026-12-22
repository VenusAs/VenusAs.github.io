import { expect, test } from './shared';

test('project shortcuts, adjacent cards, history, language and reload retain a shareable selection', async ({page}) => {
  await page.goto('/');
  await page.locator('.cover-enter').click();
  await page.locator('.decision-case.biu .output').click();
  const active = page.locator('#work [data-offset="0"]');
  await expect(active).toHaveId('biu');
  await expect(page).toHaveURL(/\/#biu$/);
  await page.keyboard.press('ArrowRight');
  await expect(active).toHaveId('yingwu');
  await expect(page.locator('.language-switch')).toHaveAttribute('href','/en/#yingwu');
  await page.locator('.language-switch').click();
  await expect(page).toHaveURL(/\/en\/#yingwu$/);
  await expect(active).toHaveId('yingwu');
  await page.reload();
  await expect(active).toHaveId('yingwu');
  await page.locator('#work .deck-next').click();
  await expect(active).toHaveId('seed');
  await page.locator('#work .deck-prev').click();
  await expect(active).toHaveId('yingwu');
  await page.keyboard.press('Home');
  await expect(active).toHaveId('seed');
  await page.keyboard.press('End');
  await expect(active).toHaveId('yingwu');
  await page.locator('.rail a[href="#contact"]').click();
  await page.goBack();
  await expect(active).toHaveId('yingwu');
  await expect(page.locator('.rail [aria-current]')).toHaveAttribute('href','#work');
  await page.goForward();
  await expect(page.locator('#contact')).toBeVisible();
});

test('named product controls, keyboard selection and list view expose each product story', async ({page}) => {
  await page.goto('/#work');
  const deck = page.locator('#work');
  const options = deck.getByRole('group', { name: '选择产品' });
  const biu = options.getByRole('button', { name: 'Biu-Work' });
  await biu.click();
  await expect(biu).toHaveAttribute('aria-pressed', 'true');
  await expect(deck.locator('#biu .product-thinking')).toBeVisible();
  await expect(deck.locator('#seed .product-thinking')).toBeHidden();
  await page.keyboard.press('ArrowRight');
  await expect(options.getByRole('button', { name: '映物 Studio' })).toBeFocused();
  await page.keyboard.press('ArrowLeft');
  await expect(biu).toBeFocused();
  await expect(deck.locator('[data-offset="0"]')).toHaveId('biu');
  await expect(deck.getByRole('article')).toHaveCount(1);
  await deck.locator('[data-mode="list"]').click();
  await expect(deck.getByRole('article')).toHaveCount(3);
  await expect(deck.locator('.deck-controls')).toBeHidden();
  await deck.locator('#yingwu .demo-link').click();
  await expect(page.getByRole('dialog')).toBeVisible();
  await page.keyboard.press('Escape');
  await deck.locator('[data-mode="stack"]').click();
  await expect(deck.locator('[data-offset="0"]')).toHaveId('biu');
  await page.locator('.window-resize').click();
  await expect(page.locator('.rail')).toBeHidden();
  await expect(page.locator('#main-content')).toBeInViewport();
  await page.keyboard.press('Escape');
  await expect(page.locator('.rail')).toBeVisible();
});

test('each lab shows feedback on both answers without sending visitor choices anywhere', async ({page}) => {
  await page.goto('/#lab');
  const calls:string[] = [];
  page.on('request', r=>{ if(r.method() !== 'GET') calls.push(r.url()); });
  for(const [id,right] of [['knowledge',1],['support',0],['guard',1]] as const){
    await page.locator(`[data-go="${id}"]`).click();
    const card = page.locator('#'+id);
    const options = card.locator('.lab-choices button');
    await options.nth(1-right).click();
    await expect(card.locator('[data-wrong]')).toBeVisible();
    await options.nth(right).click();
    await expect(card.locator('[data-right]')).toBeVisible();
    await expect(options.nth(right)).toHaveAttribute('aria-pressed','true');
    await expect(card.locator('.exhibit-actions a')).toHaveCount(2);
  }
  expect(calls).toEqual([]);
});

test('the command bar searches all notes and opens sections or individual projects', async ({page}) => {
  await page.goto('/');
  const finder = page.locator('.finder');
  await page.keyboard.press('Control+k');
  await expect(finder).toBeVisible();
  await expect(finder.locator('a[href^="/writing/"]')).toHaveCount(11);
  const query = finder.getByRole('searchbox');
  await query.fill('无匹配内容测试');
  await expect(finder.getByRole('status')).toBeVisible();
  await query.fill('biu work');
  await page.keyboard.press('Enter');
  await expect(finder).toBeHidden();
  await expect(page.locator('#work [data-offset="0"]')).toHaveId('biu');
  await page.keyboard.press('/');
  await query.fill('rag');
  await expect(finder.locator('a:visible')).toHaveCount(2);
  await page.keyboard.press('ArrowDown');
  await page.keyboard.press('Enter');
  await expect(page).toHaveURL(/\/writing\/rag\/$/);
  await page.goBack();
  await page.locator('.quick-trigger').click();
  await page.keyboard.press('Escape');
  await expect(finder).not.toBeVisible();
  await expect(page.locator('.quick-trigger')).toBeFocused();
});

test('touch gestures switch cards but leave scrolling and modal image panning intact', async ({browser}) => {
  const page = await browser.newPage({hasTouch: true, isMobile: true, viewport: { width: 390, height: 844 }, reducedMotion: 'reduce' });
  const session = await page.context().newCDPSession(page);
  const swipe = async (x: number, y: number, dx: number, dy: number) => {
    const touch = (type: 'touchStart'|'touchMove'|'touchEnd', t: number) =>
      session.send('Input.dispatchTouchEvent', { type, touchPoints: type === 'touchEnd' ? [] : [{ x: x + dx*t, y: y + dy*t }] });
    await touch('touchStart', 0);
    for(let step = 1; step <= 10; step++) await touch('touchMove', step / 10);
    await touch('touchEnd', 1);
  };
  await page.goto('/#work');
  const active = page.locator('#work [data-offset="0"]');
  await expect(active).toHaveId('seed');
  const image=await active.locator('.project-visual').boundingBox();
  if(!image) throw new Error('Missing project visual');
  await swipe(266, image.y + 58, -140, 0);
  await expect(active).toHaveId('biu');
  await expect(page.locator('dialog[open]')).toHaveCount(0);
  await active.locator('.demo-link').tap();
  const dialog = page.locator('dialog[open]');
  await expect(dialog).toBeVisible();
  const zoom = dialog.locator('figure:visible .zoom-image');
  await zoom.locator('img').evaluate((img: HTMLImageElement) => img.decode());
  await zoom.tap();
  await expect(zoom).toHaveAttribute('aria-pressed','true');
  const viewport = dialog.locator('figure:visible .zoom-viewport');
  const left = await viewport.evaluate(el=>el.scrollLeft);
  const bounds = await viewport.boundingBox();
  if(!bounds) throw new Error('No zoom window');
  // A tap during native momentum scrolling stops the pan instead of closing the dialog.
  const settled = viewport.evaluate((el, start) => new Promise<number>(resolve => {
    function finish() {
      if (el.scrollLeft <= start) return;
      el.removeEventListener('scrollend', finish);
      resolve(el.scrollLeft);
    }
    el.addEventListener('scrollend', finish);
  }), left);
  await swipe(250, bounds.y + 65, -112, 6);
  expect(await settled).toBeGreaterThan(left);
  await expect(active).toHaveId('biu');
  await dialog.locator('.icon-button').tap();
  await expect(dialog).toBeHidden();
  await page.locator('.rail a[href="#writing"]').tap();
  const note = page.locator('#writing [data-offset="0"]');
  await expect(note).toHaveId('note-agent-evaluation');
  await swipe(252, 384, -125, 0);
  await expect(note).toHaveId('note-rag');
  await note.locator('.article-title').tap();
  await expect(page).toHaveURL(/\/writing\/rag\/$/);
  await page.goBack();
  await expect(note).toHaveId('note-rag');
  await page.locator('.rail a[href="#work"]').tap();
  await page.locator('#work [data-mode="list"]').tap();
  await swipe(175, 465, 1, -195);
  await expect.poll(() => page.evaluate(() => scrollY)).toBeGreaterThan(60);
  await expect(page.locator('.rail')).toBeInViewport();
  await page.close();
});

test('mobile deep links select the requested card without hiding the navigation', async ({page}) => {
  await page.setViewportSize({width:360, height:740});
  for (const [id, section] of [['seed','work'],['guard','lab'],['note-lora','writing'],['hero','about'],['contact','contact']]) {
    await page.goto('/#' + id);
    await expect(page.locator('.rail [aria-current]')).toHaveAttribute('data-tab',section);
    await expect(page.locator('.rail [aria-current]')).toBeInViewport();
    await expect(page.locator('#' + id)).toBeInViewport();
    if (id!=='hero' && id!=='contact') await expect(page.locator('#' + id)).toHaveAttribute('data-offset','0');
  }
});
