const {test,expect} = require('@playwright/test');



test('Popup Validation',async ({page})=>
{
    await page.goto('https://rahulshettyacademy.com/AutomationPractice/');
   await expect(page.locator("#displayed-text")).toBeVisible();
    await page.locator("#hide-textbox").click();
    await expect(page.locator("#displayed-text")).toBeHidden();
    page.on('dialog', dialog => dialog.accept());
    await page.locator("#confirmbtn").click();
    await page.locator("#alertbtn").click();
    await page.locator("#mousehover").hover();
    await page.locator(".mouse-hover-content").isVisible();
    await page.locator(".mouse-hover-content a").nth(0).click();
    const framesPage = page.frameLocator("#courses-iframe");
    await framesPage.locator("li a[href*='lifetime-access']:visible").click();
    const text = await framesPage.locator(".text h2").textContent();
     console.log(text.split(" ")[1]);
    
});