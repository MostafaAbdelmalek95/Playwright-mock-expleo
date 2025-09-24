// @ts-check
import { test, expect } from '@playwright/test';
import { pageFixtures } from '../fixtures/pageFixtures';
import testData from '../testData.json';

test('Logout @ST', async ({ page }) => {
  const loginPage = pageFixtures.getLoginPage(page);
  const homePage = pageFixtures.getHomePage(page);


  await test.step('1) Open Login Page URL', async () => {
    await page.goto(testData.url);
  });

  await test.step('2) Enter Username', async () => {
    await loginPage.enterUsername(testData.username);
  });

  await test.step('3) Enter Password', async () => {
    await loginPage.enterPassword(testData.password);
  });

  await test.step('4) Click Login Button', async () => {
    await loginPage.clickLogin();
  });

  await test.step('5) Logout', async () => {
    await homePage.openUserDropdown();
    await homePage.clickLogout();
  });

  await test.step('6) Assert login page is displayed again', async () => {
    await expect(loginPage.usernameField).toBeVisible();
    await expect(loginPage.passwordField).toBeVisible();
    await expect(loginPage.loginButton).toBeVisible();
  });
});
