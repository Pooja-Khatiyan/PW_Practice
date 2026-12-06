import { Page, test } from "@playwright/test"

test('get by visible text test', async ({ page }) => {
    await page.goto('https://naveenautomationlabs.com/opencart/index.php?route=account/register');
    await page.getByText('First Name').fill('Pooja');
    await page.getByText('Last Name').fill('Khatiyan');
    await page.waitForTimeout(1000);
    await page.getByText('register account').highlight();
    // get by text is case sensitive in case of exact : true
    await page.pause();
})

test('get by label text test', async ({ page }) => {
    await page.goto('https://naveenautomationlabs.com/opencart/index.php?route=account/login');
    await page.getByLabel('E-Mail Address').fill('pooja.khatiyan@gmail.com');
    await page.waitForTimeout(1000);
    await page.getByLabel('Password').fill('Test@12345');
    // work with form based element
    await page.getByText('Login').highlight();
    await page.pause();
})

test('get by title text test', async ({ page }) => {
    //work for element having title attribute
    await page.goto('https://naveenautomationlabs.com/opencart/index.php?route=account/login');
    await page.getByTitle('naveenopencart').highlight();
    await page.pause();
})
