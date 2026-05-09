const {test,expect} = require('@playwright/test');


test ('Security test request interception',async ({page})=>
{
    const email = 'gogulasru@gmail.com';
    await page.goto("https://rahulshettyacademy.com/client/#/auth/login");
    await page.locator("#userEmail").fill(email);
    await page.locator("#userPassword").fill("Sruthi!12");
    await page.locator("#login").click();
    await page.waitForLoadState('networkidle');
    await page.locator(".card-body b").first().waitFor();
    await page.locator("button[routerlink*='myorders']").click();
    await page.route("https://rahulshettyacademy.com/api/ecom/order/get-orders-details?id=*",
        route=>route.continue({url:'https://rahulshettyacademy.com/api/ecom/order/get-orders-details?id=69f3d9c3f86ba51a6596aa69'}));
    await page.locator("button:has-text('View')").first().click();
   
    await expect(page.locator(".blink_me")).toHaveText("You are not authorize to view this order");



})