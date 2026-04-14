import{test,expect} from '@playwright/test';
test('Dropdown Selection', async ({ page }) => {
    await page.goto('https://the-internet.herokuapp.com/dropdown');
    await page.waitForSelector('#dropdown');
    await page.locator('#dropdown').selectOption({index: 1});
    await page.waitForTimeout(2000);
});
