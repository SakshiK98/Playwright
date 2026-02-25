import{test,expect} from '@playwright/test';
test('Multiple Option Selection', async ({ page }) => {
    await page.goto('https://testautomationpractice.blogspot.com/');
    await page.selectOption('#colors', ['Red','Blue']);
    const options = await page.locator('#colors option');
    await expect(options).toHaveCount(7);

    await page.waitForTimeout(2000);
});