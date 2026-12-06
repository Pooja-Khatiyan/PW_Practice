import { Frame, Locator, Page, test } from "@playwright/test"
//regular xpath won't work : local-name() or name()
test('flipkart svg element test', async ({ page }) => {
    await page.goto('https://www.flipkart.com/', { waitUntil: 'load' });
    await page.getByRole('textbox', { name: 'Search for Products, Brands and More' }).fill('macbook pro');
    await page.getByRole('button', { name: 'Search for Products, Brands and More' })
        .locator("//*[local-name()='svg' and @fill='none']").click();
    //   await page.getByRole('button',{name : 'Search for Products, Brands and More'}).locator("svg[fill='none']").click();

    await page.pause();
})

test('petdiseasealerts svg test', async ({ page }) => {
    await page.goto('https://petdiseasealerts.org/forecast-map#/', { waitUntil: 'load' });
    await page.waitForTimeout(5000);
    let allState = await page.frameLocator('iframe[id*="map-instance"]').locator('g.region').all();
    console.log('regions count : ', allState.length)
    //*[name()='g' and @id='regions']//*[name()='g' and @class='region'] =>xpath
    for (let reg of allState) {
        let box = await reg.boundingBox();
        let corX = box!.x + box!.width / 2;
        let corY = box!.y + box!.height / 2;
        page.mouse.move(corX, corY);
        let text = await reg.getAttribute('id');
        console.log(text);
    }

    await page.pause();
})