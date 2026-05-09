const { test, expect } = require('@playwright/test');

const yahooLoginPayLoad = {
    "email": "sruthig@yahoo.com",
    "password": "Sruthi!12"
};
const bookingPayLoad = {
    "customerName": "sruthi",
    "customerEmail": "sruthig@yahoo.com",
    "customerPhone": "9090099000",
    "quantity": 1,
    "eventId": 3
};
const gmailLoginPayLoad = {
    "email": "gogulasru@gmail.com",
    "password": "Sruthi!12"
};


test('Yahoo Login test', async ({ page }) => {
    const apiContext = await test.request.newContext();
    const loginResponse = await apiContext.post("https://api.eventhub.rahulshettyacademy.com/api/auth/login", {
        data: yahooLoginPayLoad
    });
    const loginResponseJson = await loginResponse.json();
    const token = loginResponseJson.token;
    console.log(token);
    await expect(loginResponse.status()).toBe(200);
    const eventsResponse = await apiContext.get("https://api.eventhub.rahulshettyacademy.com/api/events?page=1&limit=12", {
        headers: {
            Authorization: `Bearer ${token}`
        }
    });
    const eventsResponseJson = await eventsResponse.json();
    await expect(eventsResponse.status()).toBe(200);
    const eventId = JSON.stringify(eventsResponseJson.data[0].id);
    console.log(eventId);
    //await page.locator("#book-now-btn").first().click();
    const bookingResponse = await apiContext.post("https://api.eventhub.rahulshettyacademy.com/api/bookings",
        {
            headers: {
                Authorization: `Bearer ${token}`
            },
            data: bookingPayLoad
            
        });
        console.log(bookingPayLoad);
    const bookingResponseJson = await bookingResponse.json();
    await expect(bookingResponse.status()).toBe(201);
    const bookingId = bookingResponseJson.data.id;
     console.log(bookingId);
     const newapiContext = await test.request.newContext();
     const gmailloginResponse = await apiContext.post("https://api.eventhub.rahulshettyacademy.com/api/auth/login", {
         data: gmailLoginPayLoad
     });
     const gmailloginResponseJson = await gmailloginResponse.json();
     const gmailToken = gmailloginResponseJson.token;
     console.log(gmailToken);
     const bookingDetailsResponse = await newapiContext.get("https://api.eventhub.rahulshettyacademy.com/api/bookings/"+bookingId, {
         headers: {
             Authorization: `Bearer ${gmailToken}`,
         }
     });
        const bookingDetailsResponseJson = await bookingDetailsResponse.json(); 
        await expect(bookingDetailsResponse.status()).toBe(403);
        console.log(bookingDetailsResponseJson);
        await expect(bookingDetailsResponseJson.error).toBe("You are not authorized to view this booking");    
});     
