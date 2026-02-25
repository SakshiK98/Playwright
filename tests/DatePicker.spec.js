import{test,expect} from '@playwright/test';
test('DatePicker Handling', async ({ page }) => {
    await page.goto('https://testautomationpractice.blogspot.com/');
    await page.fill('#datepicker','12/25/2024');
    await page.waitForTimeout(2000);

});