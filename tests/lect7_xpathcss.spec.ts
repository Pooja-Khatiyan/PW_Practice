import { Page, test } from "@playwright/test"

test('xpath test', async ({ page }) => {
    await page.goto('https://naveenautomationlabs.com/opencart/index.php?route=account/register');
    await page.locator("//input[@id='input-firstname']").fill('Pooja');
    await page.locator("input#input-lastname").fill('Khatiyan');
    let value = await page.locator("//h1[text()='Register Account']").textContent();
    console.log(value);

    let text = await page.locator("//h1[text()='Register Account']").innerText();
    console.log(text);
    await page.pause();
    // innerText give the exact text ,eliminate the white space if any
    // textContext give the text with if any white space present

    //pseudo class for css for test method
    //page.locator('h1:has-text("Register Account")') : it is case insensitive -partial match
    //page.locator('h1:text-is("Register Account")') : exact text match
    //page.locator('text=Register Account') : case insensitive

})