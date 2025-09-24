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

  // 1) Login
  await test.step('1) Login', async () => {
    await page.goto(testData.url);
    await loginPage.enterUsername(testData.username);
    await loginPage.enterPassword(testData.password);
    await loginPage.clickLogin();
    await expect(homePage.dashboardContainer).toBeVisible({ timeout: 10000 });
  });

  await test.step('2) Delete existing employee if exists', async () => {
  await homePage.goToPimPage();
  await pimPage.goToEmployeeListPage();

  // Search for the employee ID
  await employeeListPage.searchById('12345');
  await page.waitForTimeout(1500); // wait for search results to load

  const exists = await employeeListPage.isEmployeePresent('12345');

  if (exists) {
    await test.step('2.1) Select the Employee to Delete', async () => {
      await employeeListPage.selectEmployeeCheckboxById('12345');

      // Wait for checkbox to actually be selected
      const checkbox = employeeListPage.checkboxById('12345'); // create locator in POM
      await checkbox.waitFor({ state: 'checked', timeout: 6000 });
    });

    await test.step('2.2) Delete the Employee', async () => {
    // Wait for delete button to appear and be enabled
    const deleteButton = employeeListPage.deleteButton(); // create locator in POM
    await deleteButton.waitFor({ state: 'visible', timeout: 10000 });
    await page.waitForTimeout(1000); // small pause to ensure button is fully interactive

    await deleteButton.click();

    // Wait until confirmation modal appears and then disappears
    await page.waitForSelector('.oxd-dialog-container', { state: 'visible', timeout: 10000 });
    await page.waitForSelector('.oxd-dialog-container', { state: 'detached', timeout: 20000 });

    // Extra pause to ensure backend processed deletion
    await page.waitForTimeout(2000);
});


    await test.step('2.3) Verify Employee Deletion', async () => {
      await employeeListPage.searchById('12345');
      await page.waitForTimeout(1500); // wait for search results
      await employeeListPage.verifyEmployeeDeleted('12345');
    });
  }
});

  // 3) Navigate to Add Employee
  await test.step('3) Navigate to Add Employee', async () => {
    await pimPage.goToAddEmployeePage();
    await page.waitForTimeout(500); // ensure page is fully loaded
  });

  // 4) Add Employee
  await test.step('4) Add Employee', async () => {
    await addEmployeePage.addEmployee('Mostafa', 'Khaled', '12345');
  });

  // 5) Verify Employee in List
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
    // Wait a bit to ensure checkbox selection and UI are ready
    await page.waitForTimeout(1000); 

    await employeeListPage.deleteSelectedEmployee();

    // Optional: small pause to allow deletion to process
    await page.waitForTimeout(1000); 
});

    await test.step('6) Verify Employee Deletion', async () => {
      await employeeListPage.searchById('12345');
      await employeeListPage.verifyEmployeeDeleted('12345');
    });
  });
});
