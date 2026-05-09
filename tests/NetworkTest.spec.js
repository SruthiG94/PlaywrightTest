const {test,expect,request} = require('@playwright/test');
const APIUtils = require('/Users/Sruthi/PlayWright automation/tests/Utils/APIUtils.js');
const loginPayload = {userEmail:"gogulasru@gmail.com",userPassword:"Sruthi!12"};
const orderPayload = {orders:[{country:"Cuba",productOrderedId:"6960eac0c941646b7a8b3e68"}]};
const fakePayload = {data:[],message:"No Orders"};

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
    await page.route(
        "https://rahulshettyacademy.com/api/ecom/order/get-orders-for-customer/69d6d12af86ba51a6553e752",
    async route=>{
    const response =await page.request.fetch(route.request());
    let body =JSON.stringify(fakePayload);
    route.fulfill({
        response,
        body,
    });


});    
    
    await page.locator("button[routerlink*='myorders']").click();
    await page.waitForResponse("https://rahulshettyacademy.com/api/ecom/order/get-orders-for-customer/69d6d12af86ba51a6553e752");
   console.log(await page.locator(".mt-4").textContent());
});


