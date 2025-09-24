// @ts-check
import { test, expect } from '@playwright/test';
import { pageFixtures } from '../fixtures/pageFixtures';
import testData from '../testData.json';

test('Login page assertions @ST', async ({ page }) => {
  const loginPage = pageFixtures.getLoginPage(page);

  await test.step('1) Open Login Page URL', async () => {
    await page.goto(testData.url);
  });

  await test.step('2) Assert username input exists', async () => {
    await expect(loginPage.usernameField).toBeVisible();
  });

  await test.step('3) Assert password input exists', async () => {
    await expect(loginPage.passwordField).toBeVisible();
  });

  await test.step('4) Assert login button exists', async () => {
    await expect(loginPage.loginButton).toBeVisible();
  });

  await test.step('5) Assert forgot password link exists', async () => {
    await expect(loginPage.forgotPasswordLink).toBeVisible();
  });
});