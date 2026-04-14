import{test,expect} from '@playwright/test';
test('Autosuggest Dropdown Selection', async ({ page }) => {
    await page.goto('https://www.google.com/');
    await page.locator('textarea[name="q"]').fill('Delhi');
    await page.waitForSelector('ul[role="listbox"] li');
    const options = await page.$$('ul[role="listbox"] li');

    for (const option of options) 
    {
        const optionText = await option.textContent();
        if (optionText.includes('Bangalore')) 
        {
            await option.click();
            break;
        }
    }
    await page.waitForTimeout(2000);
    });