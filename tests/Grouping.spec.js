import{test,expect} from '@playwright/test';

test.beforeAll(async () => 
    {
        console.log('All tests are starting...');
    });

test.afterAll(async () =>
    {
        console.log('All tests have completed.');
    });

test.beforeEach(async () =>
    {
        console.log('A test is starting...');
    });

test.afterEach(async () =>
    {
        console.log('A test has completed.');
    });

test.describe('Grouping Tests 1', () =>
    {
        test('Test 1', async ({ page }) =>
            {
                console.log('Executing Test 1');
            });
        test('Test 2', async ({ page }) =>
            {
                console.log('Executing Test 2');
            });
    });