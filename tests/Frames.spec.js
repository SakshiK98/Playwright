import{test,expect} from '@playwright/test';
test('Frames Handling', async ({ page }) => {
    await page.goto('https://ui.vision/demo/webtest/frames/');
    const frame1 = page.frame({ url: 'https://ui.vision/demo/webtest/frames/frame_1.html' });
    frame1.fill('input[name="mytext1"]', 'Hello Frame 1');
    await page.waitForTimeout(2000);

    const frame3 = page.frame({ url: 'https://ui.vision/demo/webtest/frames/frame_3.html' });
    const childFrame = await frame3.childFrames();
    childFrame[0].locator('//div[@id="i6"]//div[@class="AB7Lab Id5V1"]').check();
    await page.waitForTimeout(2000);

});
