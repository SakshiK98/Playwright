import{test,expect} from '@playwright/test';
test('screenshots', async ({ page }) => 
    {
        await page.goto('https://demo.opencart.com/');
        await page.waitForTimeout(8000);
        await page.screenshot({ path:'tests/screenshots/'+Date.now()+'homepage.png' });
    });

test('Full page', async ({ page }) => 
    {
        await page.goto('https://demo.opencart.com/');
        await page.waitForTimeout(8000);
        await page.screenshot({ path:'tests/screenshots/'+Date.now()+'fullpage.png', fullPage:true });
    });