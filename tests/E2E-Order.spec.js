const { test, expect } = require('@playwright/test');

test('End-to-end test to order "ZARA COAT 3" and verify in My Orders', async ({ page }) => {
    // Test data
    const email = "gogulasru@gmail.com";
    const password = "Sruthi!12";
    const productName = 'ZARA COAT 3';

    // 1. Login to the application
    await page.goto("https://rahulshettyacademy.com/client");
    await page.locator("#userEmail").fill(email);
    await page.locator("#userPassword").fill(password);
    await page.locator("#login").click();
    // Wait for products to load after login
    await page.waitForLoadState('networkidle');

    // 2. Find "ZARA COAT 3" and add it to the cart
    const products = page.locator('.card-body');
    const count = await products.count();
    for (let i = 0; i < count; i++) {
        if (await products.nth(i).locator("b").textContent() === productName) {
            await products.nth(i).getByRole('button', { name: ' Add To Cart' }).click();
            break;
        }
    }

    // 3. Go to Cart and verify the product is present
    await page.locator("[routerlink*='cart']").click();
    await page.locator("div li").first().waitFor();
    await expect(page.locator(`h3:has-text("${productName}")`)).toBeVisible();

    // 4. Proceed to Checkout
    await page.getByRole('button', { name: 'Checkout' }).click();

    // 5. Fill shipping information
    await page.locator('[placeholder*="Select Country"]').pressSequentially("ind");
    const dropdown = page.locator(".ta-results");
    await dropdown.waitFor();
    // Click the button with the exact text " India" to avoid ambiguity with "British Indian Ocean"
    await dropdown.locator('button').filter({ hasText: /^ India$/ }).click();

    // 6. Place the order
    await page.locator(".action__submit").click();

    // 7. Verify order confirmation and capture the Order ID
    await expect(page.locator(".hero-primary")).toHaveText(" Thankyou for the order. ");
    const orderIdWithPipes = await page.locator(".em-spacer-1 .ng-star-inserted").textContent();
    const trimmedOrderId = orderIdWithPipes.replace(/\|/g, '').trim();

    // 8. Navigate to 'My Orders' page
    await page.locator("button[routerlink*='myorders']").click();
    await page.locator("tbody").waitFor();

    // 9. Find the new order in the order history table
    const rows = page.locator("tbody tr");
    const rowWithOrderId = rows.filter({ has: page.locator(`th:text-is("${trimmedOrderId}")`) });
    await expect(rowWithOrderId).toBeVisible();
    await rowWithOrderId.getByRole('button', { name: 'View' }).click();

    // 10. Verify the Order ID on the Order Details page matches the one from checkout
    await expect(page.locator(".col-text")).toHaveText(trimmedOrderId);
});