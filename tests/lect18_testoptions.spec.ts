import { test } from "@playwright/test"

test('title test', async ({ }) => {
    console.log('title test');
});

test('url test', async ({ }) => {
    test.fail();// known bug expected to failed...
    console.log('url test');
});

//instead of skip we can used as fixme if test logic is not completed
test('login test', async ({ }) => {
    test.fixme();//known issue will fix it later
    console.log('login test');
});

//this will be skipped
test.skip('payment test', async ({ }) => {
    console.log('payment test');
});

//only this will run
// test.only('home test', async ({ }) => {
//     console.log('home test');
// });


// test group we can do it via annotation as well as test.describe

test.describe('login related test', () => {
    test('login test', async ({ }) => {
        console.log('login test');
    });

    test('login page title test', async ({ }) => {
        console.log('login page title test');
    });

    test('login page forgot password test', async ({ }) => {
        console.log('login page forgot password test');
    });
})