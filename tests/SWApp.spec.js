const { test, expect } = require('@playwright/test');

test('Search Southwest: RDU -> BUF and list options with prices', async ({ page }) => {
  // Open Southwest
  await page.goto('https://www.southwest.com/', { waitUntil: 'domcontentloaded' });

  // Dismiss cookie/banner if present
  const acceptBtn = page.locator('button:has-text("Accept"), button:has-text("I Accept"), button:has-text("Accept All")').first();
  if (await acceptBtn.count()) await acceptBtn.click().catch(() => {});

  // Ensure One-way selected (if shown)
  const oneWay = page.locator('button:has-text("One-way"), label:has-text("One-way")').first();
  if (await oneWay.count()) await oneWay.click().catch(() => {});

  // Fill origin
  const origin = page.locator('input[aria-label*="Departure"], input[aria-label*="From"], input[name*="originationAirportCode"]').first();
  if (await origin.count()) {
    await origin.fill('RDU');
    await page.waitForTimeout(500);
    await page.keyboard.press('Enter');
  }

  // Fill destination
  const dest = page.locator('input[aria-label*="Arrival"], input[aria-label*="To"], input[name*="destinationAirportCode"]').first();
  if (await dest.count()) {
    await dest.fill('BUF');
    await page.waitForTimeout(500);
    await page.keyboard.press('Enter');
  }

  // Choose a departure date 7 days from today (MM/DD/YYYY)
  const departDate = new Date();
  departDate.setDate(departDate.getDate() + 7);
  const pad = n => String(n).padStart(2, '0');
  const mmddyyyy = `${pad(departDate.getMonth() + 1)}/${pad(departDate.getDate())}/${departDate.getFullYear()}`;

  const dateInput = page.locator('input[name*="departureDate"], input[aria-label*="Depart date"], input[placeholder*="Depart"]').first();
  if (await dateInput.count()) {
    await dateInput.fill(mmddyyyy).catch(() => {});
    await page.keyboard.press('Enter');
  } else {
    const openDate = page.locator('button:has-text("Depart"), button[aria-label*="Departure"]').first();
    if (await openDate.count()) {
      await openDate.click().catch(() => {});
      const ariaLabel = departDate.toLocaleString('en-US', { month: 'long', day: 'numeric', year: 'numeric' });
      const dayBtn = page.locator(`button[aria-label*="${ariaLabel}"]`).first();
      if (await dayBtn.count()) await dayBtn.click().catch(() => {});
    }
  }

  // Click Search
  const searchBtn = page.locator('button:has-text("Search"), button[type="submit"]').first();
  await searchBtn.click().catch(() => {});

    // Wait for results to load
    await page.waitForLoadState('networkidle');
    await page.waitForTimeout(3000);
  
    // Extract structured flight options (prices + start times) using an in-page script
    const flightOptions = await page.evaluate(() => {
      const priceRegex = /\$\s?\d{1,3}(?:,\d{3})*(?:\.\d{2})?/g;
      const timeRegex = /\b(?:[01]?\d|2[0-3]):[0-5]\d\s?(?:AM|PM|am|pm)?\b|\b(?:[01]?\d|2[0-3])\s?(?:AM|PM|am|pm)\b/g;
  
      function findNearestAncestorWithTime(el, maxLevels = 5) {
        let node = el;
        for (let i = 0; i < maxLevels && node; i++) {
          const text = node.innerText || '';
          if (timeRegex.test(text)) return node;
          node = node.parentElement;
        }
        return null;
      }
  
      const allElements = Array.from(document.querySelectorAll('body *'));
      const candidates = allElements.filter(el => {
        try { return priceRegex.test(el.innerText || ''); } catch { return false; }
      });
  
      const results = [];
      const seen = new Set();
  
      for (const el of candidates) {
        const prices = (el.innerText || '').match(priceRegex) || [];
        for (const price of prices) {
          const key = price + '|' + (el.innerText || '').slice(0, 120);
          if (seen.has(key)) continue;
          seen.add(key);
  
          const ancestor = findNearestAncestorWithTime(el) || el.parentElement;
          const contextText = ancestor && ancestor.innerText ? ancestor.innerText : (el.innerText || '');
          const times = Array.from((contextText.match(timeRegex) || [])).map(t => t.trim());
  
          results.push({ price: price.trim(), startTimes: times, context: contextText.trim().slice(0, 300) });
        }
      }
  
      if (results.length === 0) {
        const lines = (document.body.innerText || '').split(/\n+/);
        for (const line of lines) {
          const p = (line.match(priceRegex) || [])[0];
          const t = (line.match(timeRegex) || [])[0];
          if (p) results.push({ price: p.trim(), startTimes: t ? [t.trim()] : [], context: line.trim().slice(0, 300) });
        }
      }
  
      return results;
    });
  
    console.log('Found flight options (price + startTimes):', flightOptions.slice(0, 50));
    await expect(flightOptions.length).toBeGreaterThan(0);
});