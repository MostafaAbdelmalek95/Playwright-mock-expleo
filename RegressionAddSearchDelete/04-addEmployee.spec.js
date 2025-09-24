// @ts-check
import { test, expect } from '@playwright/test';
import { pageFixtures } from '../fixtures/pageFixtures';
import testData from '../testData.json';

test('Add Employee and verify in list', async ({ page }) => {
  const loginPage = pageFixtures.getLoginPage(page);
  const homePage = pageFixtures.getHomePage(page);
  const pimPage = pageFixtures.getPimPage(page);
  const addEmployeePage = pageFixtures.getAddEmployeePage(page);
  const employeeListPage = pageFixtures.getEmployeeListPage(page);

  await test.step('1) Login', async () => {
    await page.goto(testData.url);
    await loginPage.enterUsername(testData.username);
    await loginPage.enterPassword(testData.password);
    await loginPage.clickLogin();
    await expect(homePage.dashboardContainer).toBeVisible();
  });

  await test.step('2) Navigate to Add Employee', async () => {
    await homePage.goToPimPage();
    await pimPage.goToAddEmployeePage();
  });

  await test.step('3) Add Employee', async () => {
    await addEmployeePage.addEmployee('Mostafa', 'Khaled', '12345');
  });

  await test.step('4) Verify Employee in List', async () => {
    await homePage.goToPimPage();
    await pimPage.goToEmployeeListPage();
    await employeeListPage.findEmployeeIdAcrossPages('12345');
  });
});
