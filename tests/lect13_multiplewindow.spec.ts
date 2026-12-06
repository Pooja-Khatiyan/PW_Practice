import { Frame, Locator, Page, test } from "@playwright/test"
import { promises } from "node:dns";

test('two window handle test', async ({ browser }) => {
    //context is collection of multiple pages
    let context = await browser.newContext();
    let page = await context.newPage();
    await page.goto('https://orangehrm.com/contact-sales');

    let [childWindowPage] = await Promise.all([
        context.waitForEvent('page'),//start listening the page event
        page.getByRole('link', { name: 'About Us' }).click()//click the link
    ])

    await childWindowPage.waitForLoadState();
    let totalPages = context.pages();
    console.log('total number of pages ', totalPages.length);

    childWindowPage.bringToFront();
    let childPageTitle = await childWindowPage.title();
    console.log('child window title ', childPageTitle);
    console.log('child window url ', childWindowPage.url());
    childWindowPage.close();

    page.bringToFront();
    let parentPageTitle = await page.title();
    console.log('parent window title ', parentPageTitle);
    console.log('parent window url ', page.url());


    await page.pause();
})



test('multi window handle test', async ({ browser }) => {
    //context is collection of multiple pages
    let context = await browser.newContext();
    let page = await context.newPage();
    page.goto('https://orangehrm.com/contact-sales');

    let links = [
        page.getByRole('link', { name: 'About Us' }),
        page.getByRole('link', { name: 'Contact Us' }),
        page.getByRole('link', { name: 'Press Releases' }),
        page.getByRole('link', { name: 'Become a Partner' })
    ]

    let childWindow: Page[] = [];
    for (let link of links) {
        let [childWindowPage] = await Promise.all([
            context.waitForEvent('page'),
            link.click()
        ])
        childWindowPage.waitForLoadState();
        childWindow.push(childWindowPage);
    }
    console.log('total pages ', context.pages().length);
    for (let i = 0; i < childWindow.length; i++) {
        let child = childWindow[i];
        await child.bringToFront();
        console.log('child window ', await child.title());
         await child.waitForTimeout(500);
        await child.close();
    }
    await page.bringToFront();
    console.log('parent window title', await page.title());
    await page.pause();
})