import { expect, Frame, Locator, Page, test } from "@playwright/test"
import fs from 'fs'


test('download file test', async ({ page }) => {
    await page.goto('https://the-internet.herokuapp.com/download');
    let [download] = await Promise.all([
        page.waitForEvent('download'),
        page.getByRole('link', { name: 'sample.pdf', exact: true }).click()
    ])

    //make sure download process don't provide any error
    expect(await download.failure()).toBeNull();

    //file name 
    console.log('file name :', download.suggestedFilename());

    //save the file to another location
    let filePath = './downloads/' + download.suggestedFilename();
    await download.saveAs(filePath);

    //verify the file exist
    expect(fs.existsSync(filePath)).toBeTruthy();

    //file size 
    let fileSize = fs.statSync(filePath).size;
    console.log('file size is :', fileSize);
    expect(fileSize).toBeGreaterThan(0);


    await page.pause();
});