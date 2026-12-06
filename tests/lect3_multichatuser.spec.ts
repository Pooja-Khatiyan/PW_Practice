import { chromium, test, Browser, BrowserContext, Page } from "@playwright/test";

test('chatbot test', async ({ }) => {
    let browser: Browser = await chromium.launch({ channel: 'chrome', headless: false, slowMo: 1000 });
    let cxt1: BrowserContext = await browser.newContext();
    let cxt2: BrowserContext = await browser.newContext();

    let page1: Page = await cxt1.newPage();
    let page2: Page = await cxt1.newPage();

    await page1.goto('http://localhost:3000/');
    await page2.goto('http://localhost:3000/');

    await page1.locator('[data-testid="username-input"]').fill('Diya');
    await page1.locator('[data-testid="join-btn"]').click();

    await page2.locator('[data-testid="username-input"]').fill('Siya');
    await page2.locator('[data-testid="join-btn"]').click();

    await page1.locator('[data-testid="message-input"]').fill('how are you Siya?');
    await page1.locator('[data-testid="send-btn"]').click();

    await page2.locator('[data-testid="message-input"]').fill('I am good Diya');
    await page2.locator('[data-testid="send-btn"]').click();
})