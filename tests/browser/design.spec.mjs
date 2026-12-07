import {test,expect} from '@playwright/test';
const sizes=[{width:320,height:760},{width:390,height:844},{width:768,height:1024},{width:1440,height:900}];
for(const size of sizes)for(const theme of ['light','dark']){
test('layout '+size.width+' '+theme,async({page})=>{
 await page.setViewportSize(size);await page.emulateMedia({colorScheme:theme,reducedMotion:'reduce'});const errors=[];page.on('pageerror',e=>errors.push(e.message));
 await page.goto('/');await expect(page.locator('#stageTitle')).toHaveText('Intake');await expect(page.locator('html')).toHaveAttribute('data-theme',theme);
 const overflow=()=>page.evaluate(()=>document.documentElement.scrollWidth>innerWidth+1);
 expect(await overflow()).toBe(false);
 await page.locator('#demo').click();await expect(page.locator('#summaryAmount')).toContainText('190,000');await expect(page.locator('#fitBranch')).toHaveValue('VMH-CLINICAL');
 for(let n=0;n<5;n++){await page.locator('[data-go="'+n+'"]').click();await expect(page.locator('[data-stage="'+n+'"]')).toBeVisible();expect(await overflow()).toBe(false);}
 await page.locator('#themeToggle').click();await expect(page.locator('html')).toHaveAttribute('data-theme',theme==='dark'?'light':'dark');expect(await overflow()).toBe(false);expect(errors).toEqual([]);
});}
test('budget, dashboard, context and stale state',async({page})=>{
 const errors=[];page.on('pageerror',e=>errors.push(e.message));await page.goto('/');await page.locator('#demo').click();await page.locator('[data-go="1"]').click();
 const lines=page.locator('#rows .line');await expect(lines).toHaveCount(5);
 for(const line of await lines.all())await line.getByLabel('Verified against source').check();
 await page.locator('#complete').check();await expect(page.locator('#finding0')).toHaveText('TRUE');
 await expect(page.locator('#dashExcessPct')).toHaveText('21.05%');
 await page.locator('#dashCategories button').first().click();await expect(page.locator('#dashCategoryRows')).toContainText('Counselor');
 await page.locator('.determination-link[data-target="expenseResult"]').click();await expect(page.locator('#contextRule')).toHaveValue('ELIG-005H');
 await page.locator('#startExpense').click();await expect(page.locator('#expenseRows .review-fold')).toHaveCount(5);
 const fold=page.locator('#expenseRows .review-fold').first();const rationale=fold.locator('textarea').last();await rationale.fill('Synthetic QA note');await fold.locator('summary').click();await fold.locator('summary').click();await expect(rationale).toHaveValue('Synthetic QA note');
 await page.locator('[data-go="1"]').click();await page.locator('#raw').fill('Changed fictional source');await expect(page.locator('#finding0')).toHaveText('Not resolved');await expect(page.locator('#dashExcessPct')).toHaveText('—');await expect(page.locator('#dashBudgetNote')).toContainText('changed');
 await expect(page.locator('#finalWord')).toBeDisabled();expect(errors).toEqual([]);
});
test('keyboard navigation and reduced motion',async({page})=>{
 await page.emulateMedia({reducedMotion:'reduce'});await page.goto('/');await page.keyboard.press('Tab');await expect(page.locator('.skip')).toBeFocused();
 await page.locator('[data-go="2"]').focus();await page.keyboard.press('Enter');await expect(page.locator('#stageTitle')).toBeFocused();
 await expect(page.locator('#stageTitle')).toHaveText('Review');expect(await page.locator('.workspace:not([hidden])').evaluate(el=>getComputedStyle(el).animationName)).toBe('none');
});
