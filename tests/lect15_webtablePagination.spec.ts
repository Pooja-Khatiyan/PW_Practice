import { Frame, Locator, Page, test } from "@playwright/test"


test('webtable pagination with single select test', async ({ page }) => {
    await page.goto('https://naveenautomationlabs.com/opencart/ui/webtable-pagination.html');

    while (true) {

        let isUserPresent = await page.getByRole('cell', { name: 'pooja_khatiyan' }).first().isVisible();
        if (isUserPresent) {
            await page.locator('#tableBody tr').filter({ hasText: 'pooja_khatiyan' }).first().
                locator('input[type="checkbox"]').check();
            break;
        } else {
            let nextEle = page.getByRole('button', { name: '›' });
            await nextEle.click();
            let eleDisabled = await nextEle.isDisabled();
            if (eleDisabled) {
                console.log('pagination is over...');
                break;
            }
        }
    }

    await page.pause();
});



test('add user test', async ({ page }) => {
    await page.goto('https://naveenautomationlabs.com/opencart/ui/webtable-pagination.html');

    await page.getByRole('textbox', { name: 'Username' }).fill('Pooja_khatiyan');
    await page.getByRole('textbox', { name: 'Email' }).fill('Pooja.khatiyan@gmail.com');
    await page.getByRole('textbox', { name: 'Company' }).fill('wits innovation lab');
    await page.getByRole('textbox', { name: 'City' }).fill('Mohali');
    await page.getByRole('button', { name: '+ Add Row' }).click();
    await page.waitForTimeout(2000);
    while (true) {
        let isUserPresent = await page.getByRole('cell', { name: 'Pooja_khatiyan' }).first().isVisible();
        if (isUserPresent) {
            await page.locator('#tableBody tr').filter({ hasText: 'Pooja_khatiyan' }).first().
                locator('input[type="checkbox"]').check();
            break;
        }
    }


    await page.pause();
});


test('webtable pagination with multi select test', async ({ page }) => {
    await page.goto('https://naveenautomationlabs.com/opencart/ui/webtable-pagination.html');

    while (true) {
        let allUsers = await page.locator('table#dataTable tr').filter({ hasText: 'john_doe' }).
            locator('input[type="checkbox"]').all();
        if (allUsers.length > 0) {
            for (let e of allUsers) {
                await e.check();
            }
        }
        let nextEle = page.getByRole('button', { name: '›' });
        let eleDisabled = await nextEle.isDisabled();
        if (eleDisabled) {
            console.log('pagination is over...');
            break;
        }

        await page.waitForTimeout(500);
        await nextEle.click();

    }

    await page.pause();
});