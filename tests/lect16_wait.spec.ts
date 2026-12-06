import { ElementHandle, expect, Frame, Locator, Page, test } from "@playwright/test"

test('wait test', async ({ page }) => {
    await page.goto('https://naveenautomationlabs.com/opencart/index.php?route=account/login', { waitUntil: 'load' });
    //legacy wait, applied for page object only , for css or xpath supported for getByRole is not applicable.
    (await page.waitForSelector('#input-email11')).fill('Pooja');

    await page.pause();
});


test('wait for url test', async ({ page }) => {
    await page.goto('https://naveenautomationlabs.com/opencart/index.php?route=account/login');
    await page.waitForURL(/.*login1.*/, { timeout: 2000 });
    //timeout override the global config

    await page.pause();
});



test('wait for test', async ({ page }) => {
    await page.goto('https://naveenautomationlabs.com/opencart/index.php?route=account/register');
    //waitForselector is used for only css and xpath ; very high chances that we will get the stale element
    //exception in waitForselector case as firstNameEle is created with DOM version1 if page refresh then
    //high chance to get staleElementException at line 2
    let firstNameEle: ElementHandle<SVGElement | HTMLElement> =
        await page.waitForSelector('#input-firstname', { timeout: 2000, state: 'visible' });
    //2 state are available attached & visible
    firstNameEle.fill('Pooja'); //line 2

    //waitFor is used for both getByRole and css/xpath 
    await page.getByRole('heading', { name: 'Register Account', level: 1 })
        .waitFor({ timeout: 3000, state: 'visible' });

    await page.locator('#input-lastname').waitFor({ timeout: 3000, state: 'visible' });
    // 4 state are available attached,detached,visible,hidden
    await page.pause();
});


test('expect test', async ({ page }) => {
    await page.goto('https://naveenautomationlabs.com/opencart/index.php?route=account/register');
    expect(page.getByRole('heading', { name: 'Register Account', level: 1 })).toHaveText('Register Account11');

    await page.pause();
});


test('action timeout test', async ({ page }) => {
 //   test.setTimeout(3000);// updating the global timeout of playwright.config.ts file
    await page.goto('https://naveenautomationlabs.com/opencart/index.php?route=account/register');
    let firstName = page.locator('#input-firstname11');//doesn't interact with the browser
    //that's return no promise no need to wait for anything.and doesn't through any error
    await firstName.fill('Pooja', { timeout: 5000 });//at interaction error will come.

    await page.pause();
});

test('navigations timeout test', async ({ page }) => {
    // await page.goto('htt://naveenautomationlabs.com/opencart/index.php?route=account/register', { timeout: 2000 });
    await page.goto('htt://naveenautomationlabs.com/opencart/index.php?route=account/register');

    await page.pause();
});