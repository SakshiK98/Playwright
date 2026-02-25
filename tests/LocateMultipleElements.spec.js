import{test, expect} from '@playwright/test';
test('Locate Multiple Elements', async ({ page }) => {
    await page.goto('https://www.demoblaze.com/');

   /* const links = await page.$$('a');
    for (const link of links) 
    {
        const linkText = await link.textContent();
        console.log(linkText);
    } */
   await page.waitForSelector("//div[@id='tbodyid']//h4/a");

    const names = await page.$$("//div[@id='tbodyid']//h4/a");
    for (const name of names) 
    {
        const nameText = await name.textContent();
        console.log(nameText);
    } 
    
    })