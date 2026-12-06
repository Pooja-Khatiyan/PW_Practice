import { expect, test } from "@playwright/test"

test('search test', async ({ }) => {
    console.log('search test');
    expect(1).toBe(2);
});

test.describe('login related test', () => {
    test.describe.configure({ retries: 2 });
    test('login test', async ({ }) => {
        console.log('login test');
        expect(1).toBe(2);
    });

    test('login page title test', async ({ }) => {
        console.log('login page title test');
    });
})