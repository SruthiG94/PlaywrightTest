const {test,expect} = require('@playwright/test');
let webContext;

test.beforeAll( async ({browser})=>{
    const context = await browser.newContext();
    const page = await context.newPage();
    await page.goto("https://rahulshettyacademy.com/client");
    await page.locator("#userEmail").fill("gogulasru@gmail.com");
    await page.locator("#userPassword").fill("Sruthi!12");
    await page.locator("#login").click();
    await page.waitForLoadState('networkidle');
    await context.storageState({path:"state.json"});
    webContext = await browser.newContext({storageState:"state.json"});
});

test('Practice page',async ({})=>
{
    
    const page = await webContext.newPage();
    const products = page.locator('.card-body');
    const productName = 'ZARA COAT 3';
    const email = "gogulasru@gmail.com";
    await page.goto("https://rahulshettyacademy.com/client");
    //const loginCheck = page.locator('#toast-container');
    
    await page.locator(".card-body b").first().waitFor();
    const allTitles = await page.locator(".card-body b").allTextContents();
    console.log(allTitles);
    const count =await products.count();
    for(let i=0;i<count;i++)
    {
        if(await products.nth(i).locator("b").textContent() ===productName)
        {
            await products.nth(i).locator("text= Add To Cart").click();
            break;
        }
    }
    await page.locator("[routerlink*='cart']").click();
    await page.locator("div li").first().waitFor();
    const bool= await page.locator("h3:has-text('ZARA COAT 3')").isVisible();
    expect (bool).toBeTruthy();
    await page.locator("text=Checkout").click();
    await page.locator(".payment__types").waitFor();
    expect (page.locator(".user__name [type='text']").first()).toHaveText(email);
    await page.locator('[placeholder*="Select Country"]').pressSequentially("ind",{delay:100});
    const dropDown = page.locator(".ta-results");
    await dropDown.waitFor();
    const options=await dropDown.locator("button").count();
    for(let i=0;i<options;i++)
    {
        const text = await dropDown.locator("button").nth(i).textContent();
        if(text ===" India")
        {
            await dropDown.locator("button").nth(i).click();
            break;
        }
        
    }
    const monthDropDown = page.locator(".ddl").first();
    await monthDropDown.click();
    await monthDropDown.selectOption("10");
    const dateDropDown  = page.locator(".ddl").last();
    await dateDropDown.click();
    await dateDropDown.selectOption("20");
    const cvv= page.locator(".small").nth(1);
    await cvv.locator(".txt").fill("345");
    const nameOnCard = page.locator(".field").nth(3);
    await nameOnCard.locator(".txt").fill("Sruthi go");
    await page.locator(".action__submit").click();
    await expect(page.locator(".hero-primary")).toHaveText(" Thankyou for the order. ");
    const orderId= await page.locator(".em-spacer-1 .ng-star-inserted").textContent();
    console.log(orderId);
    await page.locator("button[routerlink*='myorders']").click();
    await page.locator("tbody").waitFor();
    const rows=await page.locator("tbody tr");
    for (let i = 0; i < await rows.count(); ++i) {
      const rowOrderId = await rows.nth(i).locator("th").textContent();
      if (orderId.includes(rowOrderId)) {
         await rows.nth(i).locator("button").first().click();
         break;
      }
   }
    await page.locator(".col-text").waitFor();
    const orderIdDetails = await page.locator(".col-text").textContent();
   expect(orderId.includes(orderIdDetails)).toBeTruthy();
    //await page.pause();
});