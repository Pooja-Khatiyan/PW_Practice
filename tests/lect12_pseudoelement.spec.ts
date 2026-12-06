import { Frame, Locator, Page, test } from "@playwright/test"
//xpath won't work only css 
test('pseudo element test', async ({ page }) => {
    await page.goto('https://naveenautomationlabs.com/opencart/index.php?route=account/register', { waitUntil: 'load' });
    let content = await page.evaluate(() => {
        return window.getComputedStyle(
            document.querySelector('label[for= "input-firstname"]')!, '::before')
            .getPropertyValue('color');
    });
    console.log(content);

    let tit = await page.evaluate(() => {
        return document.title;
    })
    console.log(tit);

    let url = await page.evaluate(() => {
        return document.URL;
    })
    console.log(url);
    await page.pause();
})