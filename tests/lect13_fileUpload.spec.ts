import { Frame, Locator, Page, test } from "@playwright/test"


test('file Upload with file type test', async ({ page }) => {
    await page.goto('https://naveenautomationlabs.com/opencart/ui/file-upload.html');
    await page.locator('#single-file').setInputFiles('C:\\Users\\pooja\\OneDrive\\Desktop\\PoojaKResume.pdf');

    await page.waitForTimeout(500);
    // to remove the uploaded file
    await page.locator('#single-file').setInputFiles([]);

    await page.pause();
});


test('multiple file Upload test', async ({ page }) => {
    await page.goto('https://naveenautomationlabs.com/opencart/ui/file-upload.html');
    await page.locator('#multi-file').setInputFiles(["C:\\Users\\pooja\\OneDrive\\Desktop\\PoojaKResume.pdf",
        "C:\\Users\\pooja\\OneDrive\\Desktop\\april.pdf"
    ]);

    await page.pause();
});


test('without type file Upload test', async ({ page }) => {
    await page.goto('https://naveenautomationlabs.com/opencart/ui/file-upload.html');
    let [fileupload] = await Promise.all([
        page.waitForEvent('filechooser'),
        page.locator('#custom-upload-btn').click()
    ])
    //can also upload multiple files in a array
    await fileupload.setFiles("C:\\Users\\pooja\\OneDrive\\Desktop\\april.pdf");

    await page.pause();
});