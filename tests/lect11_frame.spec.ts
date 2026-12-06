import { Frame, Locator, Page, test } from "@playwright/test"

test('iframe form test', async ({ page }) => {
    await page.goto('https://www.formsite.com/templates/registration-form-templates/vehicle-registration-form/', { waitUntil: 'load' });
    await page.getByTitle('Vehicle-Registration-Forms-and-Examples').click();
    await page.waitForTimeout(1000);
    await page.frameLocator('#frame-one748593425').
        getByRole('textbox', { name: 'Proposal title *', exact: true }).fill('inside iframe');
    await page.frameLocator('#frame-one748593425').getByRole('textbox', { name: 'Location', exact: true }).fill('Muzaffarnagar');
    await page.frameLocator('#frame-one748593425').getByRole('textbox', { name: 'Description *', exact: true }).
        fill('Hello Pw');
    await page.frameLocator('#frame-one748593425').getByRole('textbox', { name: 'Proposed date *', exact: true }).
        fill('05/21/1990');
    await page.waitForTimeout(1000);
    await page.frameLocator('#frame-one748593425').getByRole('textbox', { name: 'City *', exact: true }).
        fill('UP');
    await page.waitForTimeout(1000);
    await page.frameLocator('#frame-one748593425').getByRole('textbox', { name: 'Email Address *', exact: true }).
        fill('pooja.khatiyan@thewitslab.com');

    await page.waitForTimeout(1000);
    await page.frameLocator('#frame-one748593425').getByRole('combobox', { name: 'State *', exact: true }).click();
    await page.frameLocator('#frame-one748593425').getByRole('combobox', { name: 'State *', exact: true }).selectOption('Florida');

    let text: string = await page.locator('.details__form-preview-title').innerText();
    console.log('text outside the frame : ', text);
    await page.pause();
})



test('frame test', async ({ page }) => {
    await page.goto('https://www.londonfreelance.org/courses/frames/index.html', { waitUntil: 'load' });
    let frameHeading: string = await page.frameLocator("[name='main']").getByRole('heading', { level: 2 }).innerText();
    console.log('frame heading is: ', frameHeading);

    let footerHeading: string = await page.frameLocator("[name='bot']").getByRole('heading', { level: 2 }).innerText();
    console.log('frame heading is: ', footerHeading);
    await page.pause();
})


test('total number of frame test', async ({ page }) => {
    await page.goto('https://www.londonfreelance.org/courses/frames/index.html', { waitUntil: 'load' });
    let frameCount: number = page.frames().length;
    console.log('total number of frame on the application : ', frameCount);

    await page.pause();
})


test('frame details test', async ({ page }) => {
    await page.goto('https://www.londonfreelance.org/courses/frames/index.html', { waitUntil: 'load' });
    let allFrames: Frame[] = page.frames();

    for (let fr of allFrames) {
        let frameName = fr.name();
        let frameUrl = fr.url();
        console.log(` ${frameName} : ${frameUrl}`);
    }

    await page.pause();
})



test('nested iframe test', async ({ page }) => {
    await page.goto('https://www.dezlearn.com/nested-iframes-example/', { waitUntil: 'load' });
    let text: string = await page.frameLocator('#parent_iframe').frameLocator('#iframe1')
        .getByRole('heading', { level: 4 }).innerText();
    console.log('frame header : ', text);
    let parentFrame = page.frameLocator('#parent_iframe');
    let childFrame = parentFrame.frameLocator('#iframe1');
    await page.waitForTimeout(1000);
    await childFrame.getByRole('button', { name: 'Click Here' }).click();

    let childText: string = await childFrame.locator('#processing').innerText();
    console.log(childText);

    await page.waitForTimeout(1000);
    await page.frameLocator('#parent_iframe').getByRole('button', { name: 'Click Here' }).click();

    let parentText: string = await parentFrame.locator('#processing').innerText();
    console.log(parentText);

    await page.pause();
})