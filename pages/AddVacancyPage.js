const { expect } = require('@playwright/test');

class AddVacancyPage {
    constructor(page) {
        this.page = page;
        this.vacancyNameInput = page.locator('.oxd-input-group:has(label:has-text("Vacancy Name")) input');
        this.jobTitleDDL = page.locator('.oxd-input-group:has(label:has-text("Job Title")) .oxd-select-wrapper');
        this.hiringManagerInput = page.locator('.oxd-input-group:has(label:has-text("Hiring Manager")) input');
        this.saveButton = page.locator('.oxd-button', { hasText: 'Save' });
    }

    async addVacancy(jobTitle, vacancyName, hiringManager) {
        await this.vacancyNameInput.waitFor({ state: 'visible' });
        await this.jobTitleDDL.waitFor({ state: 'visible' });
        await this.hiringManagerInput.waitFor({ state: 'visible' });

        await this.vacancyNameInput.fill(vacancyName);
        await this.jobTitleDDL.click();
        await this.page.locator('.oxd-select-dropdown').locator('span', { hasText: jobTitle }).click();
    await this.hiringManagerInput.fill(hiringManager);

// tiny delay so that the first option is really ready
await this.page.waitForTimeout(2000);

await this.hiringManagerInput.press('ArrowDown');
await this.hiringManagerInput.press('Enter');
await this.hiringManagerInput.press('Tab');
await this.saveButton.click();
await this.page.waitForSelector('.orangehrm-main-title:has-text("Edit Vacancy")', { timeout: 10000 });

    }
}

module.exports = AddVacancyPage;
