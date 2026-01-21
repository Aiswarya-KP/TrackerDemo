
import {test, expect} from '@playwright/test'

test('Open Asset Tracking', async ({ page }) => {
await page.goto('http://localhost:5173/asset-tracking');
await page.locator("//input[@id='username']").fill('admin');
await page.locator("//input[@id='password']").fill('AdminPass123!');
await page.locator("//span[@class='button-text']").click('Sign In');
await expect(page.locator("//span[normalize-space()='Dashboard']")).toBeVisible();
await page.locator("//div[contains(@class,'sidebar-content')]//div[2]//button[1]").click();
await expect(page.locator("//h1[normalize-space()='Asset Tracking']")).toBeVisible();


await page.waitForTimeout(5000);





});
