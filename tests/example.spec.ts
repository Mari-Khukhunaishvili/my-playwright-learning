// Bring in the test and expect functions from the Playwright package
import { test, expect } from '@playwright/test';

// Create a test called 'has title'.
// async = this test has waiting inside; { page } = take the browser tab Playwright gives us
test('has title', async ({ page }) => {
  // await = wait until the page has fully loaded before moving on
  await page.goto('https://playwright.dev/');

  // Check (assertion) that the tab title contains "Playwright".
  // /Playwright/ = "contains this word", not "exactly equals"
  await expect(page).toHaveTitle(/Playwright/);
}); // end of the test
// Create a second test called 'get started link'.
// async = this test has waiting inside; { page } = take the browser tab Playwright gives us
test('get started link', async ({ page }) => {
  // await = wait until the page has fully loaded before moving on
  await page.goto('https://playwright.dev/');

  // getByRole('link', { name: 'Get started' }) = find a link whose text is "Get started" (locator)
  // .click() = click it (action); await = wait until the click is done
  await page.getByRole('link', { name: 'Get started' }).click();

  // getByRole('heading', { name: 'Installation' }) = find a heading whose text is "Installation" (locator)
  // expect(...).toBeVisible() = check (assertion) that this heading is visible on the page
  // await = Playwright waits a few seconds for the heading to appear before failing
  await expect(page.getByRole('heading', { name: 'Installation' })).toBeVisible();
}); // end of the test