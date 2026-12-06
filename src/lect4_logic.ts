import { chromium } from "@playwright/test";
import type { Browser, Page } from "@playwright/test";

(async () => {
    let browser: Browser = await chromium.launch({ channel: 'chrome', headless: false });
    let page: Page = await browser.newPage();
    await page.goto("https://naveenautomationlabs.com/opencart/index.php?route=account/login");
    await page.getByRole('textbox', { name: 'E-Mail Address' }).fill('poojakhatiyan@opencart.com');
    await page.getByRole('textbox', { name: 'Password' }).fill('Test@1234');
    await page.getByRole('button', { name: 'Login' }).click();
    await page.waitForSelector('img[title="naveenopencart"]');
    await page.context().storageState({ path: 'storageState.json' });
    await browser.close();
})();