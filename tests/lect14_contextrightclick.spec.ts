import { Frame, Locator, Page, test } from "@playwright/test"


test('context/ right click test', async ({ page }) => {
    await page.goto('https://swisnl.github.io/jQuery-contextMenu/demo.html');
    await page.getByText('right click me', { exact: true }).click({ button: 'right' });
    await page.getByText('Copy', { exact: true }).click();


    await page.pause();
});




test('menu sub menu test', async ({ page }) => {
    await page.goto('https://www.spicejet.com/');
    await page.getByText('Travel Policies', { exact: true }).hover();
    await page.getByText('Passenger Rights', { exact: true }).waitFor({ state: 'visible' });
    await page.getByText('Passenger Rights', { exact: true }).click();

    await page.pause();
});



test('bigbasket menu test', async ({ page }) => {
    await page.goto('https://www.bigbasket.com/');
    await page.getByText('Shop by', { exact: true }).nth(1).click();
    await page.locator('[id="headlessui-menu-items-:R15d956:"]').getByRole('link', { name: 'Fruits & Vegetables' }).hover();
    await page.locator('[id="headlessui-menu-items-:R15d956:"]').getByRole('link', { name: 'Exotic Fruits & Veggies' }).hover();
    await page.locator('[id="headlessui-menu-items-:R15d956:"]').getByRole('link', { name: 'Exotic Fruits' }).click();

    await page.pause();
});


test('drag and drop test', async ({ page }) => {
    await page.goto('https://jqueryui.com/resources/demos/droppable/default.html');

    let source = page.locator('#draggable');
    let target = page.locator('#droppable');

    await source.dragTo(target);

    await page.pause();
});



