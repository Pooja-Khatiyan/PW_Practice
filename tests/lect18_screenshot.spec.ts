import { test } from "@playwright/test"

test('screenshot test', async ({ page }, testInfo) => {
    await page.goto('https://naveenautomationlabs.com/opencart/index.php?route=account/login');
    await page.screenshot({ path: 'login.png', fullPage: true });
    await page.screenshot({ path: 'loginPage.jpeg' });
    await page.getByAltText('naveenopencart').screenshot({ path: 'logo.jpeg' });

    //screenshot with options
    await page.screenshot({
        path: 'screenshot.png',
        type: "png",
        omitBackground: true,
        fullPage: true,
        // quality: 80, //applicable with jpeg
        clip: { x: 0, y: 0, width: 700, height: 600 }
    });

    //attach screenshot
    let screenshot = await page.screenshot({ path: 'loginPage.jpeg' });
    await test.info().attach('login page', {
        body: screenshot,
        contentType: 'image/png'
    })

    //attach custom log 
    await testInfo.attach('login page log ', {
        body: 'every thing is working fine on this page',
        contentType: 'text/plain'
    })
    await page.pause();
});