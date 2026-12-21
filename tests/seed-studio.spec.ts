import { test, expect } from './shared';
import { readFile } from 'node:fs/promises';

for (const prefix of ['/', '/en/']) {
  const path = prefix+'projects/seed-studio/';
  test('Seed Studio works locally in '+prefix, async ({page}) => {
    const errors:string[]=[];
    const external:string[]=[];
    page.on('pageerror',err=>errors.push(err.message));
    page.on('request',request=>{
      if(request.url().startsWith('http') && new URL(request.url()).hostname!=='127.0.0.1') external.push(request.url());
    });
    await page.goto(path);
    await expect(page.locator('h1')).toHaveText('Seed Studio');
    await expect(page.locator('#rate')).toHaveText('83.3%');
    await expect(page.locator('#items button')).toHaveCount(12);
    await expect(page.locator('#detail mark')).toHaveText('受路况等因素影响');
    await page.locator('[data-filter="pass"]').click();
    await page.locator('#remove').click();
    await expect(page.locator('#approved')).toHaveText('9');
    await page.locator('#refill').click();
    await expect(page.locator('#approved')).toHaveText('10');
    await expect(page.locator('#total')).toHaveText('13');
    await page.locator('#reset').click();
    await page.locator('#inspect').click();
    await expect(page.locator('#detail mark')).toHaveText('未发货的商品暂无运单号');
    await page.locator('#keep').click();
    await expect(page.locator('#replace-panel button')).toHaveCount(4);
    await page.locator('#replace-panel button').first().click();
    await expect(page.locator('#approved')).toHaveText('10');
    const downloaded=page.waitForEvent('download');
    await page.locator('#download').click();
    const csv=await readFile(await (await downloaded).path(),'utf8');
    expect(csv.trim().split('\r\n')).toHaveLength(11);
    expect(csv).toContain('未发货的商品暂无运单号');
    await page.reload();
    await expect(page.locator('#rate')).toHaveText('83.3%');
    await expect(page.locator('#items button')).toHaveCount(12);
    expect(external).toEqual([]);
    expect(errors).toEqual([]);
  });

  test('Seed Studio fits small screens in '+prefix,async({page})=>{
    await page.goto(path);
    for (const width of [320,390,768,1280]) {
      await page.setViewportSize({width,height:844});
      await page.locator('#next').click();
      await expect(page.locator('#position')).toHaveText('2 / 12');
      await page.locator('#prev').click();
      expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBeTruthy();
    }
    await page.locator('.lang').click();
    expect(new URL(page.url()).pathname).toBe((prefix==='/'?'/en/':'/')+'projects/seed-studio/');
  });
}
