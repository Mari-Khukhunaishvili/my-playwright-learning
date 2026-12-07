import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { standardUser, lockedOutUser, wrongPassword } from '../test-data/users';

test.describe('Login page validation', () => {
  let loginPage: LoginPage;

  test.beforeEach(async ({ page }) => {
    loginPage = new LoginPage(page);
    await loginPage.open();
  });

  test('successful login redirects to inventory page', async ({ page }) => {
    await loginPage.login(standardUser.username, standardUser.password);

    await expect(
      page,
      'User should be redirected to inventory page after successful login'
    ).toHaveURL(/inventory/);
  });

  test('invalid login shows error message', async ({ page }) => {
    await loginPage.login(standardUser.username, wrongPassword);

    await expect(
      loginPage.errorMessage,
      'Error should explain that credentials are wrong'
    ).toContainText('Username and password do not match');

    await expect(
      page,
      'User should stay on the login page after a failed login'
    ).not.toHaveURL(/inventory/);
  });

  test('locked user shows locked out error message', async ({ page }) => {
    await loginPage.login(lockedOutUser.username, lockedOutUser.password);

    await expect(
      loginPage.errorMessage,
      'Locked out user should see the correct error message'
    ).toHaveText('Epic sadface: Sorry, this user has been locked out.');

    await expect(
      page,
      'Locked out user should stay on the login page'
    ).not.toHaveURL(/inventory/);
  });

  test('empty form shows username required error', async () => {
    await loginPage.login('', '');

    await expect(loginPage.errorMessage, 'Error should be shown').toBeVisible();
    await expect(
      loginPage.errorMessage,
      'Empty form should ask for username first'
    ).toContainText('Username is required');
  });

  test('missing password shows password required error', async () => {
    await loginPage.login(standardUser.username, '');

    await expect(loginPage.errorMessage, 'Error should be shown').toBeVisible();
    await expect(
      loginPage.errorMessage,
      'Only username filled: should ask for password'
    ).toContainText('Password is required');
  });

  test('missing username shows username required error', async () => {
    await loginPage.login('', standardUser.password);

    await expect(loginPage.errorMessage, 'Error should be shown').toBeVisible();
    await expect(
      loginPage.errorMessage,
      'Only password filled: should ask for username'
    ).toContainText('Username is required');
  });
});