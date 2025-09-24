import './setupPdfReporter';
// @ts-check
import { test, expect } from '@playwright/test';
import { pageFixtures } from '../fixtures/pageFixtures';
import testData from '../testData.json';

test('Employee Leave Request @Regression', async ({ page }) => {
  const loginPage = pageFixtures.getLoginPage(page);
  const homePage = pageFixtures.getHomePage(page);
  const leavePage = pageFixtures.getLeavePage(page);
  const assignLeavePage = pageFixtures.getAssignLeavePage(page);

  await test.step('1) Login', async () => {
    await page.goto(testData.url);
    await loginPage.enterUsername(testData.username);
    await loginPage.enterPassword(testData.password);
    await loginPage.clickLogin();
    await expect(homePage.dashboardContainer).toBeVisible();
  });

  await test.step('2) Navigate to Leave Management', async () => {
    await homePage.goToLeavePage();
    await leavePage.goToAssignLeave();
  });

  let adminName = '';
    await test.step('2) Get Admin Name', async () => {
      adminName = await homePage.getLoggedInUserName();
    });

  await test.step('3) Submit a Leave Request', async () => {
    await assignLeavePage.assignLeave(adminName, 'US - Vacation', '2024-11-25');
  });

  await test.step('4) Verify Leave Request', async () => {
    await leavePage.goToMyLeave();
    await assignLeavePage.verifyLeaveAssigned('2024-11-25');
  });
});
