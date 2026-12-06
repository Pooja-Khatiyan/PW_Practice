import { Locator, Page, test } from "@playwright/test"

test('select single or multiple element test', async ({ page }) => {
    await page.goto('https://www.jqueryscript.net/demo/Drop-Down-Combo-Tree/#google_vignette', { waitUntil: 'load' });
    await page.locator('#justAnInputBox').click();
    //await page.locator('span.comboTreeItemTitle').filter({ hasText: 'choice 5' }).first().click();
    // selectChoice(page, ['choice 5', 'choice 6 2 2', 'choice 4'])
    await page.pause();
})

async function selectChoice(page: Page, choices: string[]): Promise<void> {
    for (let ch of choices) {
        await page.locator('span.comboTreeItemTitle').filter({ hasText: `${ch}` }).first().click();
        await page.waitForTimeout(1000);
    }
}


test('select all element test', async ({ page }) => {
    await page.goto('https://www.jqueryscript.net/demo/Drop-Down-Combo-Tree/#google_vignette',{ waitUntil: 'load' });

    await page.locator('#justAnInputBox').click();

    const options = page.locator('.ComboTreeItemChlid span');

    for (let i = 0; i < 12; i++) {
        await options.nth(i).click();
        await page.waitForTimeout(500);
    }
});