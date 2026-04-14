import{test,expect} from '@playwright/test';
test('Table Handling', async ({ page }) => {
    await page.goto('https://testautomationpractice.blogspot.com/');
    const table= await page.locator('#productTable');
    const columns= await table.locator('thead tr th');
    await console.log('Total Columns: '+ await columns.count());
    expect (await columns.count()).toBe(4);

    const rows= await table.locator('tbody tr');
    await console.log('Total Rows: '+ await rows.count());
    expect (await rows.count()).toBe(4);
});
