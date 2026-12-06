import { ElementHandle, expect, Frame, Locator, Page, test } from "@playwright/test"
// PW uses node js assertion library : chai assertion lib
//to write the test pw uses the mocha lib

//timeout is only applicable for promise , for toContain timeout feature is not applicable
test('expect assertion test', async ({ page }) => {
    await page.goto('https://naveenautomationlabs.com/opencart/index.php?route=account/register', { waitUntil: 'load' });
    //  expect(page.url()).toContain('account/register111'); // timeout is not applicable

    expect(100).toBe(200);
    expect(page.url()).toContain('account/register');
    let header = page.getByRole('heading', { name: 'Register Account' });
    expect(header).toBeVisible();
    expect.soft(header).toHaveText('Register Account11');//soft assertion

    expect(header).toHaveText('Register Account');

    await expect(page.locator('aside#column-right a')).toHaveCount(13);

    let firstNameLoctor = page.getByRole('textbox', { name: 'First Name' });
    firstNameLoctor.fill('Pooja Khatiyan');
    await expect(firstNameLoctor).toHaveValue('Pooja Khatiyan');

    await page.pause();
});

test('Country dropdown assertion test', async ({ page }) => {
    await page.goto('https://naveenautomationlabs.com/opencart/ui/data-testid-page.html', { waitUntil: 'load' });
    let dropdownLocator = page.getByTestId('country-select');
    await expect(dropdownLocator.locator('option')).toHaveCount(6);
    await dropdownLocator.selectOption('India');
    await expect(dropdownLocator).toHaveValue('in');

    await page.pause();
});

test('assertion for element state test', async ({ page }) => {
    await page.goto('https://naveenautomationlabs.com/opencart/ui/elementstate.html');
    let disableEleLocator = page.locator('#register-btn');
    await expect(disableEleLocator).toBeDisabled({ timeout: 10000 });
    let checboxLocator = page.locator('#agree');
    await checboxLocator.check();// for checkbox prefered check() instead of click()
    await expect(checboxLocator).toBeChecked();
    await expect(disableEleLocator).toBeEnabled();

    //unchecked
    checboxLocator.uncheck();
    await expect(disableEleLocator).toBeDisabled();

    let firstName = page.getByRole('textbox', { name: 'FIRST NAME' });
    await expect(firstName).toBeEmpty();
    await expect(firstName).toBeEditable();
    firstName.fill('Pooja');
    await expect(firstName).toHaveValue('Pooja');
    let userName = page.locator('#username');
    await expect(userName).not.toBeEditable();
    await page.pause();
});



test('assertion for element attribute test', async ({ page }) => {
    await page.goto('https://naveenautomationlabs.com/opencart/ui/elementstate.html');
    let firstNameLocator = page.getByRole('textbox', { name: 'FIRST NAME' });
    expect(firstNameLocator).toHaveAttribute('type', 'text');
    expect(firstNameLocator).toHaveAttribute('placeholder', 'Enter first name');
    expect(firstNameLocator).toHaveId('firstname');
    let userName = page.locator('#username');
    await expect(userName).toHaveAttribute('readonly', '');
    await page.pause();
});
