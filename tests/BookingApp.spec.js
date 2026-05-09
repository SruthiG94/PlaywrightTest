const {test,expect} = require('@playwright/test');

test('Booking App test',async({page})=>
{
    const BaseURL = "https://eventhub.rahulshettyacademy.com";
    await page.goto(BaseURL);
    const email = "gogulasru@gmail.com";
    await page.getByPlaceholder("you@email.com").fill(email);
    await page.getByLabel("Password").fill("Sruthi!12");
    await page.locator("#login-btn").click();
    await expect(page.getByRole('link', { name: 'Browse Events →' })).toBeVisible();
    await page.getByRole("button",{name:"Admin"}).click();
    await page.getByRole('navigation').getByRole('link', { name: 'Manage Events' }).click();
    const date = new Date(); // Create a new Date object
    const formattedDate = date.toISOString().split('T')[0]; // Format as YYYY-MM-DD
    const EventTitle = "Test Event"+date;
    //console.log(formattedDate); // Logs the actual date
    await page.locator("#event-title-input").fill(EventTitle);
    await page.locator("textarea").fill("This is a test event");
    await page.locator("#city").fill("Hyderabad");
    await page.locator("#venue").fill("Test Venue");
    const futureDate = new Date();
    futureDate.setDate(date.getDate() + 7); // Add 7 days to the current date
    const futureFormattedDate = futureDate.toISOString().split('T')[0]; // Format as YYYY-MM-DD 
    await page.locator("input[id='event-date-&-time']").fill(futureFormattedDate+"T10:00");
    await page.getByRole('spinbutton', { name: 'Price ($)*' }).fill("100");
    const numberOfSeats = "50";
    await page.locator("#total-seats").fill(numberOfSeats);
    await page.locator("#add-event-btn").click();
    await expect(page.getByText('Event created!')).toBeVisible();
    await page.locator("#nav-events").click();
    await page.locator("#event-card").first().waitFor();
    const eventTitle = page.locator("#event-card").locator("h3");
    for(let i=0;i<await eventTitle.count();i++)    {
        if(await eventTitle.nth(i).textContent() === EventTitle)
        {
            await expect(eventTitle.nth(i)).toBeVisible();
            const eventCard = page.locator("#event-card").nth(i);
            const seatBeforeBooking= eventCard.locator(".text-emerald-600").textContent().then(text=>parseInt(text));
            await page.locator("#book-now-btn").nth(i).click();

            break;
        }
    }
    await page.locator("#ticket-count").textContent() ==="1";
    await page.locator("#customerName").fill("Test User");
    await page.locator("#customer-email").fill("sample@gmail.com");
    await page.getByPlaceholder("+91 98765 43210").fill("9876543210");
    await page.locator("#confirm-booking").click();
    await expect(page.locator(".py-6 h3")).toHaveText("Booking Confirmed! 🎉");
    await page.locator(".booking-ref").isVisible();
    const bookingRef = await page.locator(".booking-ref").textContent();
    console.log(bookingRef);
    await page.getByRole("link",{name:'View My Bookings'}).click();
    await expect(page).toHaveURL(`${BaseURL}/bookings`);

    const bookingCards=page.locator("#booking-card");
    await expect(bookingCards.first()).toBeVisible();
    for(let i=0;i<await bookingCards.count();i++)    {
        const cardBookingRef = await bookingCards.nth(i).locator(".booking-ref").textContent();
        if(cardBookingRef === bookingRef)
        {
            await expect(bookingCards.nth(i)).toBeVisible();
            await expect(bookingCards.nth(i)).toContainText(EventTitle);
            await expect(cardBookingRef).toBe(bookingRef);
            break;
        }
    }
    await page.locator("#nav-events").click();
  
    const eventCards = page.locator('#event-card');
    await expect(eventCards.first()).toBeVisible({ timeout: 5000 });

    for (let i = 0; i < await eventCards.count(); i++) 
        {
        const title = await eventCards.nth(i).locator('h3').textContent();
        if (title === EventTitle)
        {
            const seatInfo = await eventCards.nth(i).locator('.text-emerald-600').textContent();
            const availableSeats = parseInt(seatInfo);
            expect(availableSeats).toBe(numberOfSeats-1); // Assuming initial seats were 50
            console.log(`Seats after booking: ${availableSeats}`);
            break;
        }
    }



});

