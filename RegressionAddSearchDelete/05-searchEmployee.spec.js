// @ts-check
import { test, expect } from '@playwright/test';
import { pageFixtures } from '../fixtures/pageFixtures';
import testData from '../testData.json';

test('Search Employee by ID and verify result', async ({ page }) => {
  const loginPage = pageFixtures.getLoginPage(page);
  const homePage = pageFixtures.getHomePage(page);
  const pimPage = pageFixtures.getPimPage(page);
  const employeeListPage = pageFixtures.getEmployeeListPage(page);

  await test.step('1) Login', async () => {
    await page.goto(testData.url);
    await loginPage.enterUsername(testData.username);
    await loginPage.enterPassword(testData.password);
    await loginPage.clickLogin();
    await expect(homePage.dashboardContainer).toBeVisible();
  });

  await test.step('2) Navigate to Employee List', async () => {
    await homePage.goToPimPage();
    await pimPage.goToEmployeeListPage();
  });

  await test.step('3) Search for Employee by ID', async () => {
    await employeeListPage.searchById('12345');
    // Wait for table rows to appear after search
    await page.waitForSelector('.oxd-table-body .oxd-table-card .oxd-table-row');
  });

  await test.step('4) Verify Search Results', async () => {
    await employeeListPage.verifyEmployeeExists('12345');
  });
});
