import './setupPdfReporter';
// @ts-check
import { test, expect } from '@playwright/test';
import { pageFixtures } from '../fixtures/pageFixtures';
import testData from '../testData.json';

test.describe.configure({ mode: 'serial' });

test.describe('Regression Add, Search, Delete Employee', () => {
  test('Add Employee and verify in list @Regression', async ({ page }) => {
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

    // 2) Search and Delete Existing Employee (if exists)
await test.step('2) Search and Delete Existing Employee (if exists)', async () => {
  await homePage.goToPimPage();
  await pimPage.goToEmployeeListPage();
});

    await test.step('3) Navigate to Add Employee', async () => {
      await pimPage.goToAddEmployeePage();
    });

    await test.step('4) Add Employee', async () => {
      await addEmployeePage.addEmployee('Mostafa', 'Khaled', '12345');
    });

    await test.step('5) Verify Employee in List', async () => {
      await homePage.goToPimPage();
      await pimPage.goToEmployeeListPage();
      await employeeListPage.findEmployeeIdAcrossPages('12345');
    });
  });

  test('Search Employee by ID and verify result @Regression', async ({ page }) => {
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
    });

    await test.step('4) Verify Search Results', async () => {
      await employeeListPage.verifyEmployeeExists('12345');
    });
  });

  test('Delete Employee and verify removal @Regression', async ({ page }) => {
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
});
