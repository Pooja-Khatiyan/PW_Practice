import { expect, Frame, Locator, Page, test } from "@playwright/test"

test('keyboard enter test', async ({ page }) => {
    await page.goto('https://naveenautomationlabs.com/opencart/index.php?route=account/login');
    let searchBox = page.getByRole('textbox', { name: 'Search' });
    searchBox.fill('macbook');

    //to press enter
    searchBox.press('Enter');

    await page.pause();
});


test('login enter test', async ({ page }) => {
    await page.goto('https://naveenautomationlabs.com/opencart/index.php?route=account/login');
    await page.getByRole('textbox', { name: 'E-Mail Address' }).fill('41235$@4556');
    let password = page.getByRole('textbox', { name: 'Password' });
    password.fill('Test123');
    //to press enter
    password.press('Enter');

    await page.pause();
});



test('Accessibility form test', async ({ page }) => {
    await page.goto('https://naveenautomationlabs.com/opencart/index.php?route=account/register');
    let firstName = page.getByRole('textbox', { name: 'First Name' });
    await firstName.fill('Pooja');

    await firstName.press('Tab');
    await page.keyboard.type('Khatiyan');

    await page.keyboard.press('Tab');
    await page.keyboard.type('pooja.khatiyan@thh');

    await page.keyboard.press('Tab');
    await page.keyboard.type('1234567890');

    await page.keyboard.press('Tab');
    await page.keyboard.type('Test@1234');

    await page.keyboard.press('Tab');
    await page.keyboard.type('Test@1234');

    await page.keyboard.press('Tab');
    await page.keyboard.press('Tab');
    await page.keyboard.press('Tab');

    await page.keyboard.press('Space');
    await page.keyboard.press('Tab');
    await page.keyboard.press('Enter');


    await page.pause();
});


test('keyboard Copy Paste test', async ({ page }) => {
    await page.goto('https://naveenautomationlabs.com/opencart/index.php?route=account/register');
    let firstName = page.getByRole('textbox', { name: 'First Name' });
    await firstName.fill('Pooja');
    // Control+A -- windows
    //Meta+A --- mac
    //ControlOrMeta+A -- for both
    await firstName.press('ControlOrMeta+A');
    await firstName.press('ControlOrMeta+C');
    let lastName = page.getByRole('textbox', { name: 'Last Name' });
    await lastName.press('ControlOrMeta+V');
    await page.waitForTimeout(500);
    await firstName.press('ControlOrMeta+A');
    await firstName.press('Backspace');

    //hard refresh
    await page.keyboard.press('ControlOrMeta+Shift+R');

    //open in the new tab 
    await page.getByRole('link', { name: 'Forgotten Password', exact: true })
        .click({ modifiers: ['ControlOrMeta'] });

    await page.pause();
});