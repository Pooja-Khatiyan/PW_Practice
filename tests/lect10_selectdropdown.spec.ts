import { Locator, Page, test } from "@playwright/test"

test('single select dropdown test', async ({ page }) => {
    await page.goto('https://orangehrm.com/30-day-free-trial', { waitUntil: 'load' });
    //label key similar to visible text
    //to use value attribute we use the key as value
    // to select via index we use index key
    await page.getByRole('combobox', { name: 'Country' }).selectOption('India');//direct method
    await page.waitForTimeout(1000);
    await page.getByRole('combobox', { name: 'Country' }).selectOption({ label: 'Angola' });
    await page.waitForTimeout(1000);
    await page.getByRole('combobox', { name: 'Country' }).selectOption({ value: 'Bahamas' });
    await page.waitForTimeout(1000);
    await page.getByRole('combobox', { name: 'Country' }).selectOption({ index: 21 });
    await page.waitForTimeout(1000);
    let selectCountry: string = await page.getByRole('combobox', { name: 'Country' }).inputValue();
    console.log('selected country is : ', selectCountry);
    await page.pause();
})


test('multi select dropdown test', async ({ page }) => {
    await page.goto('https://selenium08.blogspot.com/2019/11/dropdown.html', { waitUntil: 'load' });
    await page.locator("[name='Month']").selectOption(['January', 'July', 'December']);

    await page.pause();
})



