// @ts-check
import { test, expect } from '@playwright/test';
import { pageFixtures } from '../fixtures/pageFixtures';
import testData from '../testData.json';

test('Delete Employee and verify removal', async ({ page }) => {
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

  await test.step('3) Search for the Employee', async () => {
    await employeeListPage.searchById('12345');
  });

  await test.step('4) Select the Employee to Delete', async () => {
    await employeeListPage.selectEmployeeCheckboxById('12345');
  });

  await test.step('5) Delete the Employee', async () => {
    await employeeListPage.deleteSelectedEmployee();
  });

  await test.step('6) Verify Employee Deletion', async () => {
    await employeeListPage.searchById('12345');
    await employeeListPage.verifyEmployeeDeleted('12345');
  });
});