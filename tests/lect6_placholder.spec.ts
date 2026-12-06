import { Page, test } from "@playwright/test"

test('registration placeholder test', async ({ page }) => {
    await page.goto('https://naveenautomationlabs.com/opencart/index.php?route=account/register');
    await page.getByPlaceholder('First Name').fill('Pooja');
    await page.getByPlaceholder('Password', { exact: true }).fill('Pooja');
    await page.getByPlaceholder('Password Confirm').fill('Pooja');

    await page.pause();
})

test('form placeholder test', async ({ page }) => {
    await page.goto('https://naveenautomationlabs.com/opencart/ui/data-testid-page.html');
    await page.getByPlaceholder('Enter your username').fill('Pooja');
    await page.waitForTimeout(1000);
    await page.getByPlaceholder('Enter your email').fill('pooja,khatiyan@opencart.com');
    await page.pause();
})

test('form test-id test', async ({ page }) => {
    await page.goto('https://naveenautomationlabs.com/opencart/ui/data-testid-page.html');
    await page.getByTestId('username-input').fill('Pooja');
    await page.waitForTimeout(1000);
    await page.getByTestId('email-input').fill('pooja.khatiyan@opencart.com');
    await page.pause();
})

test('hubsport testid test', async ({ page }) => {
    //hubspot : data-test-id in the dom ; in his case we have to add a key in the playwright.config.ts
    //file testIdAttribute : 'data-test-id'  as playwright support data-testid
    await page.goto('https://app.hubspot.com/signup-hubspot/crm?step=landing_page');
    await page.waitForTimeout(1000);
    await page.getByTestId('EMAIL').fill('pooja.khatiyan@opencart.com');
    await page.pause();

   // through this we can also map the id attribute as well classic question for interview
})

