import { Frame, Locator, Page, test } from "@playwright/test"

test('alert test', async ({ page }) => {

    page.once('dialog', async (popup) => {
        if (popup.type() === 'alert') {
            await popup.accept();
            console.log(popup.message());
        }
    })

    page.on('dialog', async (popup) => {
        if (popup.type() === 'confirm') {
            await popup.accept();
            //    await popup.dismiss();
            console.log(popup.message());
        }
    })

    page.on('dialog', async (popup) => {
        if (popup.type() === 'prompt') {
            await popup.accept('hey!');
            // await popup.dismiss();
            console.log(popup.message());
        }
    })

    // if we don't add any listen the Pw by default accept the popup.



    await page.goto('https://the-internet.herokuapp.com/javascript_alerts', { waitUntil: 'load' });
    await page.getByRole('button', { name: 'Click for JS Alert' }).click(); // once -handled
    await page.getByRole('button', { name: 'Click for JS Confirm' }).click();//always- handled
    await page.getByRole('button', { name: 'Click for JS Prompt' }).click();//always-handled
    await page.waitForTimeout(3000);
    await page.getByRole('button', { name: 'Click for JS Alert' }).click();// as mentioned once now it will not be handled
//if we have written our own listener then pw default listener get deactivated.
    await page.pause();
})