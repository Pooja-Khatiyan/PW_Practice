import { Page, test } from "@playwright/test"

test('back and forward btn simulation test', async ({ page }) => {
    await page.goto('https://naveenautomationlabs.com/opencart/index.php?route=account/register', { waitUntil: 'load' });
    console.log(await page.title());
    //page loading state important for interview
    //load : page is loaded completely with all resources (images,element ,css,script),it is by default we don't write it explicitly
    //everything is displayed on the page
    //domcontentloaded : HTML DOM is loaded and parsed,DOM is ready
    //commit : first response byte recieved from the server.
    //networkidle : all network calls are completed, no network activity atleast from past 500ms
})