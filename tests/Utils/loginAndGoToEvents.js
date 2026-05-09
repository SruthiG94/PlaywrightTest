const { expect } = require('@playwright/test');

async function loginAndGoToEvents(page, {
  email = 'gogulasru@gmail.com',
  password = 'Sruthi!12',
  baseURL = 'https://eventhub.rahulshettyacademy.com'
} = {}) {
  await page.goto(baseURL);
  await page.getByPlaceholder('you@email.com').fill(email);
  await page.getByLabel('Password').fill(password);
  await page.locator('#login-btn').click();
  await expect(page.getByRole('link', { name: 'Browse Events →' })).toBeVisible();
  


}

module.exports = loginAndGoToEvents;