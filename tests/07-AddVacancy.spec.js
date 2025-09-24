import './setupPdfReporter';
// @ts-check
import { test, expect } from '@playwright/test';
import { pageFixtures } from '../fixtures/pageFixtures';
import testData from '../testData.json';

test('Add Vacancy and verify in list @Regression', async ({ page }) => {
  const loginPage = pageFixtures.getLoginPage(page);
  const homePage = pageFixtures.getHomePage(page);
  const recruitmentPage = pageFixtures.getRecruitmentPage(page);
  const addVacancyPage = pageFixtures.getAddVacancyPage(page);

  await test.step('1) Login', async () => {
    await page.goto(testData.url);
    await loginPage.enterUsername(testData.username);
    await loginPage.enterPassword(testData.password);
    await loginPage.clickLogin();
    await expect(homePage.dashboardContainer).toBeVisible();
  });

    let adminName = '';
    await test.step('2) Get Admin Name', async () => {
      adminName = await homePage.getLoggedInUserName();
    });

  await test.step('3) Navigate to Vacancies', async () => {
    await homePage.goToRecruitmentPage();
    await recruitmentPage.goToVacancies();
  });

  await test.step('4) Create a New Vacancy', async () => {
    await recruitmentPage.clickAddVacancy();
    await addVacancyPage.addVacancy('Software Engineer', 'IT', adminName);
  });

  await test.step('5) Verify Vacancy Creation', async () => {
    await recruitmentPage.goToVacancies();
    await recruitmentPage.verifyVacancyExists('IT');
  });

  await test.step('6) Delete the Vacancy', async () => {
    await recruitmentPage.goToVacancies();
    await recruitmentPage.deleteVacancyByName('IT');
  });

  await test.step('7) Verify Vacancy Deletion', async () => {
    await recruitmentPage.goToVacancies();
    await recruitmentPage.verifyVacancyDeleted('IT');
  });
});
