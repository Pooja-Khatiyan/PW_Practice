import { Locator, Page, test } from "@playwright/test"

test('total links test', async ({ page }) => {
    await page.goto('https://naveenautomationlabs.com/opencart/index.php?route=account/register', { waitUntil: 'load' });
    let allLinks: Locator[] = await page.locator("//a[@href]").all();
    let count = allLinks.length;
    console.log('total links :', count);
    for (let e of allLinks) {
        let text = await e.innerText();
        let href = await e.getAttribute('href');
        console.log(text, ' : ', href);
    }

})

test('total images test', async ({ page }) => {
    await page.goto('https://flipkart.com', { waitUntil: 'load' });
    let allLinks: Locator[] = await page.locator("//img").all();
    let count = allLinks.length;
    console.log('total links :', count);
    for (let e of allLinks) {
        let alt = await e.getAttribute('alt');
        let src = await e.getAttribute('src');
        console.log(alt, ' : ', src);
    }

})

test('total count test', async ({ page }) => {
    await page.goto('https://flipkart.com', { waitUntil: 'load' });
    let count = await page.locator("//img").count();
    console.log('total count is : ', count);

})


test('fetch inner text test', async ({ page }) => {
    await page.goto('https://naveenautomationlabs.com/opencart/index.php?route=account/register', { waitUntil: 'load' });
    let allLinks: string[] = await page.locator("//a[@href]").allInnerTexts();
    //  let allLinks: string[] = await page.locator("//a[@href]").allTextContents(); gie extra spaces as well
    let count = allLinks.length;
    console.log('total links :', count);
    for (let e of allLinks) {
        console.log(e);
    }

})


test('iterate specific element test', async ({ page }) => {
    await page.goto('https://naveenautomationlabs.com/opencart/index.php?route=account/register', { waitUntil: 'load' });
    let allLinks: Locator[] = await page.locator("//a[@class='list-group-item']").all();
    console.log('total count is : ', allLinks.length);
    for (let e of allLinks) {
        let text = await e.innerText();
        console.log(text);
        if (text === 'Forgotten Password') {
            e.click();
        }
    }
    await page.pause();
})