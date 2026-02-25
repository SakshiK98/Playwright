const {test, expect} = require('@playwright/test');

test('Home Page',async({page}) => {

    await page.goto('https://testerwork.com/');
    const pageTitle = awaitpage.title();
    console.log("Page Title is: " + pageTitle);
    await expect(page).toHaveTitle('Homepage - TesterWork');
    await expect(page).toHaveURL('https://testerwork.com/');
    
})