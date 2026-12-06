import { test } from "@playwright/test"

test('title test @sanity', async ({ }) => {
    console.log('title test');
});

test('url test @regression', async ({ }) => {
    console.log('url test');
});

test('login test @regression', async ({ }) => {
    console.log('login test');
});

test('payment test @regression @P1', async ({ }) => {
    console.log('payment test');
});

//after pw 1.45+
test('home test', { tag: '@regression' }, async ({ }) => {
    console.log('home test');
});

test('home1 test', { tag: ['@regression', '@smoke'] }, async ({ }) => {
    console.log('home test');
});

//annotation is used to provide extra information

test('cart test @regression', {
    annotation: {
        type: 'issue',
        description: 'https://jira.nal.com/bug-123'
    }
}
    , async ({ }) => {
        console.log('cart test');
    });


test('wishlist test @regression',
    {
        tag: '@regression',
        annotation: [
            { type: 'issue', description: 'https://jira.nal.com/bug-123' },
            { type: 'flaky', description: 'this test is getting failed 5 out of 10...' },
        ]
    }
    , async ({ }) => {
        console.log('wishlist test');
    });