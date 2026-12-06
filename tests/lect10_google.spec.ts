import { Locator, Page, test } from "@playwright/test"

test('google search test', async ({ page }) => {
    await page.goto('https://www.google.com', { waitUntil: 'load' });
    await page.getByRole('combobox', { name: 'Search' }).fill('Naveen automation lab');
    await page.locator('div.wM6W7d span').filter({ hasText: 'github' }).click();

    await page.pause();
})

test('amazon search test', async ({ page }) => {
    await page.goto('https://www.amazon.com/', { waitUntil: 'load' });
    await page.getByRole('searchbox', { name: 'Search Amazon' }).fill('macbook pro');
    //  await page.locator('div.s-suggestion-ellipsis-direction span').filter({ hasText: '16 inch' }).click();
    await page.getByRole('button', { name: 'macbook pro', exact: true }).click();
    await page.pause();
})



test('form test', async ({ page }) => {
    await page.goto('https://www.magupdate.co.uk/magazine-subscription/phrr', { waitUntil: 'load' });
    await page.getByRole('radio', { name: 'I do not wish to receive' }).click();
    await page.waitForTimeout(1000);
    await page.getByRole('textbox', { name: 'Title', exact: true }).fill('Title');
    await page.waitForTimeout(1000);
    await page.getByRole('textbox', { name: 'Initials' }).fill('Hello');
    await page.waitForTimeout(1000);
    await page.locator('#Question-100034').click();
    await page.locator('#Question-100034').selectOption('Paper');
    await page.waitForTimeout(1000);
    await page.locator('#Question-758').click();
    await page.locator('#Question-758').selectOption('Recruitment Director/Manager');
    await page.waitForTimeout(1000);
    await page.getByRole('checkbox', { name: 'Global Mobility' }).click();
    await page.pause();
})