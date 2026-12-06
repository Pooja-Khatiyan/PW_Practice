import { Page, test } from "@playwright/test"

test('registration test', async ({ page }) => {
    await page.goto('https://naveenautomationlabs.com/opencart/index.php?route=account/register');
    await page.getByRole('textbox', { name: 'First Name' }).fill('Pooja');
    await page.getByRole('textbox', { name: 'Last Name' }).fill('Khatiyan');
    await page.getByRole('textbox', { name: 'E-Mail' }).fill('pooja.khatiyan@opencart.com');
    await page.getByLabel('Telephone').fill('7668034398');
    await page.getByRole('button', { name: 'Continue' }).click();
    await page.pause();
})

test('login test', async ({ page }) => {
    await page.goto('https://naveenautomationlabs.com/opencart/index.php?route=account/login');
    //   await page.getByRole('link', { name: 'Forgotten Password' }).first().click();
    await page.getByRole('link', { name: 'Forgotten Password' }).nth(0).click();
    await page.pause();
})