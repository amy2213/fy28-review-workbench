import {test,expect} from '@playwright/test';
test('release onboarding, scope and keyboard operation',async({page})=>{
 await page.setViewportSize({width:390,height:844});await page.goto('/');
 await expect(page.locator('.demo-notice')).toContainText('Fictional data only. Not authorized for operational reviews.');
 const help=page.locator('#releaseHelp');await expect(help).not.toHaveAttribute('open','');
 await help.locator('summary').focus();await page.keyboard.press('Enter');await expect(help).toHaveAttribute('open','');
 await expect(help).toContainText('three of fifteen risks');await expect(help).toContainText('downloaded files remain on your device');await expect(help.locator('li')).toHaveCount(5);
 expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1)).toBe(true);
 await page.keyboard.press('Enter');await expect(help).not.toHaveAttribute('open','');
 await page.locator('#demo').click();await expect(page.locator('#summaryAmount')).toContainText('190,000');await expect(page.locator('#finalEvidence')).toBeDisabled();
});