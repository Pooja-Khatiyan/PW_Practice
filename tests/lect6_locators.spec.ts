import { Page, test } from "@playwright/test"

test('radio and checkbox test', async ({ page }) => {
    await page.goto('https://naveenautomationlabs.com/opencart/index.php?route=account/register');
    let flag: boolean = await page.getByRole('heading', { name: 'Register Account', level: 1 }).isVisible();
    console.log(flag);
    await page.waitForTimeout(1000);
    await page.getByRole('textbox', { name: '* Password', exact: true }).fill('Test@1234');
    await page.waitForTimeout(1000);
    await page.getByRole('textbox', { name: '* Password Confirm', exact: true }).fill('Test@1234');
    await page.waitForTimeout(1000);
    await page.getByRole('radio', { name: 'Yes' }).click();
    await page.waitForTimeout(1000);
    await page.getByRole('radio', { name: 'No' }).click();
    await page.waitForTimeout(1000);
    await page.getByRole('checkbox').click();
    await page.pause();
})


test('checkbox test', async ({ page }) => {
    await page.goto('https://testing.qaautomationlabs.com/checkbox.php');
    await page.getByRole('checkbox', { name: 'Check me!' }).click();
    await page.waitForTimeout(1000);
    await page.getByRole('checkbox', { name: 'Enable Checkbox 2' }).click();
    await page.waitForTimeout(1000);
    await page.getByRole('button', { name: 'Check All' }).click();
    await page.pause();
})


test('radio button test', async ({ page }) => {
    await page.goto('https://testing.qaautomationlabs.com/radio-button.php');
    await page.getByRole('radio', { name: 'Female' }).first().click();
    await page.waitForTimeout(1000);
    await page.getByRole('radio', { name: '35+' }).click();
    await page.pause();
})

test('apple cinema test', async ({ page }) => {
    await page.goto('https://naveenautomationlabs.com/opencart/index.php?route=product/product&product_id=42&search=apple');
    await page.getByRole('checkbox', { name: 'Checkbox 3 (+$36.00)' }).click();
    await page.waitForTimeout(1000);
    await page.getByRole('textbox', { name: '* Text', exact: true }).fill('hi');
    await page.waitForTimeout(1000);
    await page.getByRole('textbox', { name: '* Date', exact: true }).fill('2026-08-16');
    await page.waitForTimeout(1000);
    // separate variable can also be created for this purpose
    await page.getByRole('textbox', { name: 'Textarea' }).
        fill(`sunny enclave
kharar
city heart`);
    await page.pause();
})