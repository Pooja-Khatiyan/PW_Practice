import { Page, test } from "@playwright/test"

test('get text value test', async ({ page }) => {
    await page.goto('https://naveenautomationlabs.com/opencart/index.php?route=account/register', { waitUntil: 'load' });
    await page.getByRole('textbox', { name: 'First Name' }).fill('Pooja');
    await page.waitForTimeout(1000);
    let inputText: string = await page.getByRole('textbox', { name: 'First Name' }).inputValue();
    console.log(inputText);
})

test('get attribute value test', async ({ page }) => {
    await page.goto('https://naveenautomationlabs.com/opencart/index.php?route=account/register', { waitUntil: 'load' });
    let attValue = await page.getByRole('textbox', { name: 'First Name' }).getAttribute('placeholder');
    await page.waitForTimeout(1000);
    console.log('placeholder : ', attValue);
})

test('get href value test', async ({ page }) => {
    await page.goto('https://naveenautomationlabs.com/opencart/index.php?route=account/register', { waitUntil: 'load' });
    let hrefValue = await page.getByRole('link', { name: 'Login', exact: true }).getAttribute('href');
    console.log('href : ', hrefValue);
    let hrefValue1 = await page.getByRole('link', { name: 'Forgotten Password' }).getAttribute('href');
    console.log('forgot link href : ', hrefValue1);
})