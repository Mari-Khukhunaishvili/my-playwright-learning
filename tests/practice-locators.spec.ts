import { test, expect } from '@playwright/test';

test.beforeEach(async ({ page }) => {
  await page.goto('/');
});


//Task 1 - Full Validation Cycle
test('Task 1 - validate login button locator', async ({ page }) => {

  // Checked in DevTools: data-test="login-button", role button, name "Login"
  // $$('[data-test="login-button"]') → 1 match
  const loginButton = page.getByRole('button', { name: 'Login' });

  await expect(loginButton).toBeVisible();

});


//Task 2 - Fix a bad locator
test('Task 2 - fix a bad locator', async ({ page }) => {

  // ❌ Original locator
  // page.locator("div:nth-child(3) > span")

  // Original locator relies on DOM structure and does not clearly identify the target element.
  // $$('div:nth-child(3) > span') → 0 matches on SauceDemo:
  // position-only locator, points at nothing (breaks after layout changes)

  // ✅ Fixed: target a real span (the cart badge) by its data-test
  // Stable: doesn't depend on position or nesting, only on a test attribute
  await page.getByTestId('username').fill('standard_user');
  await page.getByTestId('password').fill('secret_sauce');
  await page.getByTestId('login-button').click();
  await page.getByTestId('add-to-cart-sauce-labs-backpack').click();

  const cartBadge = page.getByTestId('shopping-cart-badge');
  await expect(cartBadge).toHaveText('1');

});


test('Task 3 - list handling', async ({ page }) => {

// Login
// Using getByTestId() with custom config (testIdAttribute: 'data-test' in playwright.config.ts).
// This ensures Playwright correctly maps data-test attributes as test IDs.

await page.getByTestId('username').fill('standard_user');
await page.getByTestId('password').fill('secret_sauce');
await page.getByRole('button', { name: 'Login' }).click();

  // Validate successful login
  await expect(page).toHaveURL(/inventory/);

  // Products list
  const products = page.locator('.inventory_item');

  // Validate number of products
  await expect(
    products,
    'Inventory should contain 6 products'
  ).toHaveCount(6);

  // Print count for learning/debugging purposes
  const count = await products.count();
  console.log('Number of products:', count);

  // nth(): add the 2nd product to cart
  // Use only when order is stable and important
  await products
    .nth(1)
    .getByRole('button', { name: 'Add to cart' })
    .click();

  await expect(
    page.getByTestId('shopping-cart-badge'),
    'Cart should have 1 item after adding the 2nd product'
  ).toHaveText('1');

  // Recommended approach:
  // filter by visible text instead of relying on index
  const backpackItem = products.filter({ hasText: 'Backpack' });

  await backpackItem
    .getByRole('button', { name: 'Add to cart' })
    .click();

  await expect(
    page.getByTestId('shopping-cart-badge'),
    'Cart should have 2 items after adding the Backpack'
  ).toHaveText('2');

});


test('Task 4 - DevTools locator practice', async ({ page }) => {

  // Locator was first verified in DevTools Console using:
  // $$('[data-test="login-button"]')  → 1 match
  // Then reused in Playwright for validation.

  // CSS version kept on purpose (same selector as tested in Console).
  // In real tests prefer: page.getByTestId('login-button')
  const loginButton = page.locator('[data-test="login-button"]');

  await expect(loginButton).toBeVisible();

   // Behaviour check: the locator works for a real login, not just visibility
  await page.getByTestId('username').fill('standard_user');
  await page.getByTestId('password').fill('secret_sauce');
  await loginButton.click();

  await expect(page).toHaveURL(/inventory/);
});


// Task 5 – XPath vs CSS example
test('Task 5 - XPath vs CSS', async ({ page }) => {
  // Load the course's example HTML instead of a website
  await page.setContent(`
    <div class="products">
      <div class="item" data-testid="item-1">Backpack</div>
      <div class="item" data-testid="item-2">Bike</div>
      <div class="item" data-testid="item-3">Hat</div>
    </div>
  `);

  // XPath (not recommended): position-based, fragile
  const bikeByXPath = page.locator("//div[@class='item'][2]");

  // Better XPath: by text, not position
  const bikeByXPathText = page.locator("//div[text()='Bike']");

  // CSS by attribute (recommended here)
  // getByTestId('item-2') would NOT work in this project:
  // config says testIdAttribute: 'data-test', this HTML uses data-testid
  const bikeByCss = page.locator('[data-testid="item-2"]');

  // User-facing locator: by visible text
  const bikeByText = page.getByText('Bike', { exact: true });

  await expect(bikeByXPath).toHaveText('Bike');
  await expect(bikeByXPathText).toHaveText('Bike');
  await expect(bikeByCss).toHaveText('Bike');
  await expect(bikeByText).toHaveText('Bike');
});


test('Task 6 - stable locator example', async ({ page }) => {
  
  // Why not id / data-test / class:
  // - no id or data-test on this element
  // - class is generic, used only for styling (not test-safe)
  // Why getByText is stable:
  // - uses visible user-facing text, which is less likely to change
  //   than the DOM structure or CSS classes
  // getByRole is not used because this element is a plain div without a semantic role
  const logo = page.getByText('Swag Labs', { exact: true });
  await expect(logo).toBeVisible();
});

test('Task 6 - login form by role', async ({ page }) => {
  // Login form: no id, no data-test → use role + accessible name
  const loginForm = page.getByRole('form', { name: 'Login' });
  await expect(loginForm).toBeVisible();

  // Behaviour: the form works for logging in
  await loginForm.getByRole('textbox', { name: 'Username' }).fill('standard_user');
  // Password fields have no "textbox" role → use getByLabel (aria-label)
  await loginForm.getByLabel('Password').fill('secret_sauce');
  await loginForm.getByRole('button', { name: 'Login' }).click();

  await expect(page).toHaveURL(/inventory/);
});
