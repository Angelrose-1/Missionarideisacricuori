// Import Playwright Test Library
const { test, expect } = require('@playwright/test');
test.describe('Missionari Dei Sacri Cuori Website Tests', () => {

// Test Case 1: Verify Home Page Loads
test('Home Page Loads Successfully', async ({ page }) => {
await page.goto('https://missionarideisacricuori.com/');
await expect(page).toHaveTitle(/Missionari Dei Sacri Cuori/);
});

// Test Case 2: Navigate to About Page
test('Navigate to About Page', async ({ page }) => {
await page.goto('https://missionarideisacricuori.com/');
await page.click('text=About');
await expect(page).toHaveURL(/about/);
});

// Test Case 3: Navigate to Global Mission Page
test('Navigate to Global Mission Page', async ({ page }) => {
await page.goto('https://missionarideisacricuori.com/');
await page.click('text=Global Mission');
await expect(page).toHaveURL(/globalMission/);
});

// Test Case 4: Navigate to News & Events Page
test('Navigate to News & Events Page', async ({ page }) => {
await page.goto('https://missionarideisacricuori.com/');
await page.click('text=News & Events');
await expect(page).toHaveURL(/news/);
});

// Test Case 5: Navigate to Gallery Page
test('Navigate to Gallery Page', async ({ page }) => {
await page.goto('https://missionarideisacricuori.com/');
await page.click('text=Gallery');
await expect(page).toHaveURL(/gallery/);
});

// Test Case 6: Navigate to Blog Page
test('Navigate to Blog Page', async ({ page }) => {
await page.goto('https://missionarideisacricuori.com/');
await page.click('text=Blog');
await expect(page).toHaveURL(/blog/);
});

test('Contact Form Submission', async ({ page }) => {
  await page.goto('https://missionarideisacricuori.com/contact');

  // Fill form fields
  await page.fill('input[name="name"]', 'John Doe');
  await page.fill('input[name="email"]', 'johndoe@example.com');
  await page.fill('input[name="phone"]', '9496904178');
  await page.fill('textarea[name="message"]', 'This is a test message.');

  // Solve reCAPTCHA manually
  const recaptchaFrame = page.frameLocator('iframe[title="reCAPTCHA"]');
  await recaptchaFrame.locator('.recaptcha-checkbox').click();
  //await page.waitForTimeout(15000); // Wait for manual CAPTCHA solving
  await page.pause();
  // Ensure no overlays block interaction
  await page.evaluate(() => {
      document.querySelectorAll('div[style*="pointer-events: none"]').forEach(el => el.remove());
  });

  // Scroll into view and click
  const submitButton = page.locator('button[type="submit"]');
  await submitButton.scrollIntoViewIfNeeded();
  await submitButton.click();

  // Wait for success toast
  const toast = page.locator('.Toastify__toast--success');
  await expect(toast).toBeVisible({ timeout: 10000 });
});



// test('Check Button Styles', async ({ page }) => {
//   const button = page.locator('.submit-button');
//   await expect(button).toHaveCSS('background-color', ' #8c1d40');
//   await expect(button).toHaveCSS('border-radius', '15px');
// });

// test('Check Hover Effect', async ({ page }) => {
//   const button = page.locator('.submit-button');
//   await button.hover();
//   await expect(button).toHaveCSS('background-color', ' #6b7f47');
// });
//  4. Performance Testing
  test('Measure Page Load Speed', async ({ page }) => {
  const startTime = Date.now();
  await page.goto('https://missionarideisacricuori.com/');
  const loadTime = Date.now() - startTime;
  console.log(`Page loaded in ${loadTime}ms`);
  expect(loadTime).toBeLessThan(7000);
  });

// 6. Responsive Design Testing
test('Test Mobile View', async ({ page }) => {
  await page.setViewportSize({ width: 430, height: 932 });
  await page.goto('https://missionarideisacricuori.com/');
  await page.waitForLoadState('networkidle');

  // Click the mobile menu button
  await page.locator('.navBarBox').click();

  // Ensure the mobile menu is visible
  await expect(page.locator('.sideMenu')).toBeVisible();
});

test('Test Tablet View', async ({ page }) => {
  await page.setViewportSize({ width: 1024, height: 600 });
  await page.goto('https://missionarideisacricuori.com/');
  await page.waitForLoadState('networkidle');

  // Ensure the navigation bar is visible
  await expect(page.locator('.navLink')).toBeVisible({ timeout: 10000 });
});
});
