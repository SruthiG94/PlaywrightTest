const {test,expect} = require('@playwright/test');


test('Locators test page',async ({page})=>
{
    await page.goto("https:rahulshettyacademy.com/angularpractice/");
    await page.getByLabel("Check me out if you Love IceCreams!").check();
    await page.getByLabel("Employed").check();
    await page.getByLabel("Gender").selectOption("Female");
    await page.getByPlaceholder("password").fill("rahulshettyacademy");
    await page.locator("[name='bday']").pressSequentially("07/12/1994");
    await page.getByRole("button",{name : 'Submit'}).click();
    await page.getByText("Success! The Form has been submitted successfully!.").isVisible();
    await page.getByRole("link",{name:'Shop'}).click();
    await page.locator("app-card").filter({hasText:"Samsung"}).getByRole("button").click();





});