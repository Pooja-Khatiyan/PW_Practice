import { Locator, Page, test } from "@playwright/test"

test('locator chain test', async ({ page }) => {
    await page.goto('https://naveenautomationlabs.com/opencart/index.php?route=account/register', { waitUntil: 'load' });
    await page.locator('form').getByRole('textbox', { name: 'First Name' }).fill('Pooja');
    await page.locator('form').getByRole('checkbox').click();
    await page.locator('#column-right').getByRole('link', { name: 'Login' }).click();

    await page.pause();
})


test('webtable checkbox test', async ({ page }) => {
    await page.goto('https://qavbox.github.io/demo/webtable/', { waitUntil: 'load' });
    await page.locator('#table01 tr').filter({ hasText: 'Selenium' })
        .getByRole('checkbox').click();
    await page.waitForTimeout(1000);
    await page.locator('#table01 tr').filter({ hasText: 'Coded UI' })
        .getByRole('button', { name: 'Delete' }).click();

    await page.pause();
})


test('webtable column value test', async ({ page }) => {
    await page.goto('https://qavbox.github.io/demo/webtable/', { waitUntil: 'load' });
    let text: string = await page.locator('#table02 tr').filter({ hasText: 'Ashton Cox' }).locator('td').nth(3).innerText();
    console.log(text);
    await page.pause();
})

test('webtable fetch all column value test', async ({ page }) => {
    await page.goto('https://qavbox.github.io/demo/webtable/', { waitUntil: 'load' });
    let text: string[] = await page.locator('#table02 tr').filter({ hasText: 'Ashton Cox' }).locator('td').allInnerTexts();
    console.log('total column: ', text.length);
    for (let e of text) {
        console.log(e)
    }
    let rowCount = await page.locator('#table02 tr').count();
    let colCount = await page.locator('#table02 th').count();
    console.log('row count ', rowCount, ' column count : ', colCount);

    await page.pause();
})

test('print table value test', async ({ page }) => {
    await page.goto('https://www.w3schools.com/html/html_tables.asp', { waitUntil: 'load' });
    let text: string[] = await page.locator('#customers tr').allInnerTexts();
    console.log('total column: ', text.length);
    for (let e of text) {
        console.log(e)
    }
    let rowCount = await page.locator('#customers tr').count();
    let colCount = await page.locator('#customers th').count();
    console.log('row count ', rowCount, ' column count : ', colCount);

    await page.pause();
})