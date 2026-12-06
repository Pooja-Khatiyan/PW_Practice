import { Page, test } from "@playwright/test"

test('img alt atribute test', async ({ page }) => {
    await page.goto('https://naveenautomationlabs.com/opencart/index.php?route=account/register');
    let flag: boolean = await page.getByAltText('naveenopencart').isVisible();
    console.log(flag);
    await page.waitForTimeout(1000);
    await page.getByRole('img').highlight();
    //await page.getByRole('img',{name : 'naveenopencart'}).highlight();
   // await page.getByAltText('naveenopencart').highlight();
    await page.waitForTimeout(1000);
    await page.getByAltText('naveenopencart').click();
    await page.pause();
})