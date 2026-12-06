import { chromium, firefox, test, webkit } from '@playwright/test';
import type { Page, Browser } from '@playwright/test';

test('google test', async ({ page }) => {
    await page.goto("https://www.google.com");
    let pageTitle: string = await page.title();
    console.log(`page titile is ${pageTitle}`);
    let pageUrl: string = page.url();
    console.log(`page url is ${pageUrl}`);
})

test('gooogle test', async ({ browser }) => {
    let page: Page = await browser.newPage();
    await page.goto("https://www.google.com");
    let pageTitle: string = await page.title();
    console.log(`page titile is ${pageTitle}`);
    let pageUrl: string = page.url();
    console.log(`page url is ${pageUrl}`);
})

test('goooogle test', async ({ }) => {
    // let browser: Browser = await chromium.launch({ channel: 'chrome', headless: false });
    // let browser: Browser = await chromium.launch({ channel: 'msedge', headless: false });
    //  let browser: Browser = await chromium.launch({ channel: 'opera', executablePath: "C:\\Users\\pooja\\AppData\\Local\\Programs\\Opera\\Opera.exe" });
    let browser: Browser = await firefox.launch({ headless: false });
    // let browser: Browser = await webkit.launch({ headless: false });
    let page: Page = await browser.newPage();
    await page.goto("https://www.google.com");
    let pageTitle: string = await page.title();
    console.log(`page titile is ${pageTitle}`);
    let pageUrl: string = page.url();
    console.log(`page url is ${pageUrl}`);
    await browser.close();
})