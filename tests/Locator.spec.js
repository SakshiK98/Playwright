import { test, expect } from '@playwright/test';
test('Locator', async ({ page }) => {
    await page.goto('https://www.demoblaze.com/');
    await page.click('id=login2');
    await page.fill('#loginusername', 'First123');
    await page.fill('#loginpassword', 'First@123');
    await page.click("//button[normalize-space()='Log in']");
    const logout =await page.locator("//a[normalize-space()='Log out']");
    await expect(logout).toBeVisible();
    })