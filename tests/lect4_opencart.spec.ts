import { chromium, firefox, test, webkit } from '@playwright/test';
import type { Page, Browser } from '@playwright/test';

test.use({ storageState: 'storageState.json' })
test('opencart home page test', async ({ page }) => {
    await page.goto("https://naveenautomationlabs.com/opencart/index.php?route=account/account");
    await page.waitForTimeout(1000);
})  

test('opencart cart page test', async ({ page }) => {
    await page.goto("https://naveenautomationlabs.com/opencart/index.php?route=checkout/cart");
    await page.waitForTimeout(1000);
})  