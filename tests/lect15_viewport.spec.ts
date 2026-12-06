import { Locator, Page, test } from "@playwright/test"

// test.use({
//     viewport: { height: 600, width: 1000 }
// })

test('viewport test', async ({ page }) => {
    await page.goto('https://naveenautomationlabs.com/opencart/index.php?route=account/register');
   // page.setViewportSize({ height: 700, width: 500 });



    await page.pause();
});