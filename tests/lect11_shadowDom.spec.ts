import { Frame, Locator, Page, test } from "@playwright/test"
//xpath won't work 
test('shadowDom test', async ({ page }) => {
    await page.goto('https://naveenautomationlabs.com/opencart/ui/shadow-dom.html', { waitUntil: 'load' });
    await page.locator('#shadow-btn').click();//auto piercing 

    await page.pause();
})


test('shadowDom form test', async ({ page }) => {
    await page.goto('https://naveenautomationlabs.com/opencart/ui/shadow-dom.html', { waitUntil: 'load' });
    await page.locator('#shadow-btn').click();//auto piercing 

    await page.waitForTimeout(1000);
    await page.getByRole('textbox', { name: 'Username' }).fill('Pooja Khatiyan');
    await page.getByRole('textbox', { name: 'Email' }).fill('pooja.khatiyan@thewitslab.com');
    await page.getByRole('textbox', { name: 'Bio' }).fill('Hello');
    await page.getByRole('button', { name: 'Submit' }).click();

    await page.pause();
})


test('two level nested shadowDom test', async ({ page }) => {
    await page.goto('https://naveenautomationlabs.com/opencart/ui/shadow-dom.html', { waitUntil: 'load' });
    await page.getByRole('textbox', { name: 'Type inside nested shadow...' }).fill('Pooja Khatiyan');

    await page.pause();
})


test('three level deep shadowDom test', async ({ page }) => {
    await page.goto('https://naveenautomationlabs.com/opencart/ui/shadow-dom.html', { waitUntil: 'load' });
    await page.getByRole('button', { name: 'Deep Click' }).click();

    await page.pause();
})

test('select checkbox of shadowDom test', async ({ page }) => {
    await page.goto('https://naveenautomationlabs.com/opencart/ui/shadow-dom.html', { waitUntil: 'load' });
    await page.getByRole('checkbox', { name: 'Handle Shadow DOM locators' }).click();
    await page.waitForTimeout(1000);
    await page.getByRole('textbox', { name: 'Add new todo...' }).fill('SHADOW DOM');

    await page.pause();
})

test('select element of shadowDom test', async ({ page }) => {
    await page.goto('https://naveenautomationlabs.com/opencart/ui/shadow-dom.html', { waitUntil: 'load' });
    await page.getByRole('combobox', { name: '' }).click();
    await page.getByRole('combobox', { name: '' }).selectOption('Cypress');
    await page.pause();
})