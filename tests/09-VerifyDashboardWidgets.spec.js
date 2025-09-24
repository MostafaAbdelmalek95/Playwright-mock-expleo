import './setupPdfReporter';
// @ts-check
import { test, expect } from '@playwright/test';
import HomePage from '../pages/HomePage';
import EmployeeListPage from '../pages/EmployeeListPage';
import testData from '../testData.json';

// This test verifies dashboard widgets and matches API/UI employee totals

test('Verify Dashboard Widgets and Employee Total @Regression', async ({ page }) => {
  const homePage = new HomePage(page);
  const employeeListPage = new EmployeeListPage(page);

  // 1. Login
  await page.goto(testData.url);
  await page.locator('input[name="username"]').fill(testData.username);
  await page.locator('input[name="password"]').fill(testData.password);
  await page.locator('button[type="submit"]').click();
  await expect(homePage.dashboardContainer).toBeVisible();

  // 2. Verify Dashboard is displayed
  await expect(homePage.dashboardContainer).toBeVisible();

  // 3. Verify widget presence
  const texts = await homePage.getWidgetTexts();
  expect(texts).toContain('Employee Distribution by Sub Unit');
  expect(texts).toContain('Time at Work');

  // 4. Get API employee total
  const apiTotal = await homePage.getEmployeeDistributionApiData();

  // 5. Navigate to Employee List page
  await homePage.goToPimPage();

  // 6. Get UI employee total
  const uiTotal = await employeeListPage.getDisplayedTotal();

  // 7. Assert API total equals UI total
  expect(apiTotal).toBe(uiTotal);
});
