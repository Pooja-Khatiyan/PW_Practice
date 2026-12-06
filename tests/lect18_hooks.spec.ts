import { test } from "@playwright/test"

//runs ONCE before all tests in this file
test.beforeAll(async () => {
    console.log('Before all - connect to the BD');
})

//run before each test
test.beforeEach(async () => {
    console.log('Before each - login to app');
})

//run after EACH test
test.afterEach(async () => {
    console.log('After each - logout from app');
})

//run ONCE after all tests in the file 
test.afterAll(async () => {
    console.log('After all - Disconnect with the BD');
})


test('title test', async ({ }) => {
    console.log('title test');
});

test('url test', async ({ }) => {
    console.log('url test');
});

test('login test', async ({ }) => {
    console.log('login test');
});

test('payment test', async ({ }) => {
    console.log('payment test');
});


test('home test', async ({ }) => {
    console.log('home test');
});
