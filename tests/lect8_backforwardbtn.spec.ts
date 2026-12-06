import { Page, test } from "@playwright/test"

test('back and forward btn simulation test', async ({ page }) => {
    await page.goto('https://naveenautomationlabs.com/opencart/index.php?route=account/register');
    console.log(await page.title());
    await page.waitForTimeout(1000);

    page.goto('https://www.google.com');
    console.log(await page.title());
    await page.waitForTimeout(1000);

    await page.goBack();
    console.log(await page.title());
    await page.waitForTimeout(1000);

    await page.goForward();
    console.log(await page.title());
    await page.waitForTimeout(1000);

    await page.reload(); //refresh the page
    await page.pause();

})