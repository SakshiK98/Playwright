import{test,expect} from '@playwright/test';
test('Autosuggest Dropdown Selection', async ({ page }) => {
    await page.goto('https://www.redbus.in/');
    await page.locator('#src').fill('Delhi');
    await page.waitForSelector("//li[contains(@class,'sc-iwsKbI')]/div/text{1}")
    const options = await page.$$("//li[contains(@class,'sc-iwsKbI')]/div/text{1}");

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