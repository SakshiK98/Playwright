import{test,expect} from '@playwright/test';
test('Dropdown Selection', async ({ page }) => {
    await page.goto('https://testautomationpractice.blogspot.com/');
    await page.locator('#country').selectOption({value:'USA'});
    await page.waitForTimeout(2000);
});
