import{test,expect} from '@playwright/test';
test('Dialog Handling', async ({ page }) => {
    await page.goto('https://testautomationpractice.blogspot.com/');
    /*page.on('dialog', async dialog => {
        expect(dialog.type()).toContain('alert');
        expect(dialog.message()).toContain('I am an alert box!');
        await dialog.accept();
    });
    await page.click("//button[@id='alertBtn']");
    await page.waitForTimeout(2000);
*/
    page.on('dialog', async dialog => {
        expect(dialog.type()).toContain('confirm');
        expect(dialog.message()).toContain('Press a button!');
        await dialog.accept();
    });
    await page.click("//button[@id='confirmBtn']");
    await expect(page.locator("//p[@id='demo']")).toHaveText('You pressed OK!');
    await page.waitForTimeout(2000);

});