import { Locator, Page, test } from "@playwright/test"


test('calender handling test', async ({ page }) => {
    // await page.goto('https://seleniumpractise.blogspot.com/2016/08/how-to-handle-calender-in-selenium.html');
    await page.goto('https://www.hyrtutorials.com/p/calendar-practice.html');
    await page.locator('#first_date_picker').click();
    let month = await page.locator('span.ui-datepicker-month').textContent();
    let year = await page.locator('span.ui-datepicker-year').textContent();
    let currentMonthYear = `${month?.trim()} ${year?.trim()}`;
    let expectedMonthYear = 'September 2027';

    while (true) {
        if (currentMonthYear === expectedMonthYear) {
            await page.getByRole('link', { name: '26' }).click();
            break;
        } else {
            await page.getByTitle('Next').click();
            month = await page.locator('span.ui-datepicker-month').textContent();
            year = await page.locator('span.ui-datepicker-year').textContent();
            currentMonthYear = `${month?.trim()} ${year?.trim()}`;
            console.log('current month & year', currentMonthYear);

        }

    }

    await page.pause();
});