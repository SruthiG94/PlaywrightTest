const {test,expect} = require('@playwright/test');

test('trail playwright test', async ({browser})=>
{
    
    const context = await browser.newContext();
    const page = await context.newPage();
    const userName = page.locator('#username');
    const signIn = page.locator('#signInBtn');
    const cardTitles=page.locator('.card-body a');
    await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
    console.log(await page.title());
    await userName.fill("rahulshetty");
    await page.locator('#password').fill("Learning@830$3mK2");
    await page.locator(".radiotextsty").last().check();
    await page.locator("#okayBtn").click();
    await expect(page.locator('.radiotextsty').last()).toBeChecked();
    const dropDown = page.locator("select.form-control");
    await dropDown.selectOption("consult");
    await page.locator('#terms').check();
    await expect(page.locator('#terms')).toBeChecked();
    await page.locator('#terms').uncheck();
    expect(await page.locator('#terms').isChecked()).toBeFalsy();
    const documentLink = page.locator("[href*='documents-request']");
    await expect(documentLink).toHaveAttribute("class","blinkingText");

});

test('Child page test', async({browser})=>
{ 
    const context = await browser.newContext();
    const page = await context.newPage();
    const userName = page.locator('#username');
    await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
    const documentLink = page.locator("[href*='documents-request']");

    const [newPage] =await Promise.all(
        [
            context.waitForEvent('page'),
            documentLink.click(),
        ]
    )
    const text = await newPage.locator(".red").textContent();
    console.log(text);
    const arrayText = text.split("@");
    const domain = arrayText[1].split(" ")[0]
    //console.log(domain);
    //const emailId = await newPage.locator("[href*='mailto']").textContent();
    //await page.locator("#username").fill(emailId);
    await page.locator('#username').fill(domain);
    console.log(await page.locator('#username').inputValue());
    //await page.pause();

});
