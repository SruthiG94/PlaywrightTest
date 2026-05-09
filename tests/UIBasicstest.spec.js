const {test,expect} = require('@playwright/test');



test('Practice page',async ({browser})=>
{
    const context = await browser.newContext();
    const page = await context.newPage();

    //const loginCheck = page.locator('#toast-container');
    await page.goto("https://rahulshettyacademy.com/client/#/auth/login");
    await page.locator("#userEmail").fill("gogulasru@gmail.com");
    await page.locator("#userPassword").fill("Sruthi!12");
    await page.locator("#login").click();

    console.log(await page.title());
    //await expect(page.locator("[toast-container*='']")).toContainText("Login Successfully");
    //console.log(await page.locator(".card-body b").first().textContent());
    await page.waitForLoadState('networkidle');
    const allTitles = await page.locator(".card-body b").allTextContents();
    console.log(allTitles);

});

test('Page playwright test', async ({page})=>
{
    //const context = await browser.newContext();
    //const page = await context.newPage();
    await page.goto("https://www.google.com");
    console.log(await page.title());
    await expect(page).toHaveTitle("Google");

});

test.only('trail playwright test', async ({browser})=>
{
    
    const context = await browser.newContext();
    const page = await context.newPage();
    page.route("**/*.css", route => route.abort());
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



    //await page.pause();
    /*await signIn.click();
    console.log(await page.locator("[style*='block']").textContent());
    await expect(page.locator("[style*='block']")).toContainText("Incorrect");
    await userName.fill("");
    await userName.fill("rahulshettyacademy");
    await signIn.click();
    console.log(await cardTitles.first().textContent());
    const allTitles = await cardTitles.allTextContents();
    console.log(allTitles);
    */
});