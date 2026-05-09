const {test,expect,request} = require('@playwright/test');
const APIUtils = require('/Users/Sruthi/PlayWright automation/tests/Utils/APIUtils.js');
const loginPayload = {userEmail:"gogulasru@gmail.com",userPassword:"Sruthi!12"};
const orderPayload = {orders:[{country:"Cuba",productOrderedId:"6960eac0c941646b7a8b3e68"}]};


let reponse;
test.beforeAll( async ()=>
{
    const apiContext = await request.newContext();
    const apiutils = new APIUtils(apiContext,loginPayload);
    reponse=await  apiutils.createOrder(orderPayload);
});


test('Practice page',async ({page})=>
{
    await page.addInitScript(value => {
        window.localStorage.setItem('token', value);

    }, reponse.token);
    
    await page.goto("https://rahulshettyacademy.com/client/");
    await page.locator("button[routerlink*='myorders']").click();
    await page.locator("tbody").waitFor();
    const rows=await page.locator("tbody tr");
    for (let i = 0; i < await rows.count(); ++i) {
      const rowOrderId = await rows.nth(i).locator("th").textContent();
      if (reponse.orderId.includes(rowOrderId)) {
         await rows.nth(i).locator("button").first().click();
         break;
      }
   }
    await page.locator(".col-text").waitFor();
    await page.pause();
    const orderIdDetails = await page.locator(".col-text").textContent();
   expect(reponse.orderId.includes(orderIdDetails)).toBeTruthy();
    //await page.pause();
});


