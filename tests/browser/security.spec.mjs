import {test,expect} from '@playwright/test';
test('untrusted source remains inert; no network or application persistence',async({page})=>{
 const errors=[],outside=[];page.on('pageerror',e=>errors.push(e.message));page.on('request',r=>{if(!r.url().startsWith('http://127.0.0.1:4173/')&&!r.url().startsWith('blob:'))outside.push(r.url())});
 await page.goto('/');await page.locator('#demo').click();const payload='<img src="https://example.invalid/fictional" onerror="window.__fixtureExecuted=true">';
 await page.locator('#proposed').fill(payload);await page.locator('#contextRule').selectOption('ELIG-005I');
 await expect(page.locator('#contextContent')).toContainText(payload);expect(await page.locator('#contextContent img').count()).toBe(0);
 await page.locator('[data-go="1"]').click();await page.locator('#raw').fill('Supplies|'+payload+'|190000');await page.locator('#parse').click();await expect(page.locator('#rows')).toContainText(payload);
 expect(await page.evaluate(()=>({executed:window.__fixtureExecuted===true,local:localStorage.length,session:sessionStorage.length}))).toEqual({executed:false,local:0,session:0});
 await expect(page.locator('#finalWord')).toBeDisabled();expect(errors).toEqual([]);expect(outside).toEqual([]);
});
