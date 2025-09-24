const { expect } = require('@playwright/test');

class RecruitmentPage {
    async deleteVacancyByName(vacancyName) {
        // Loop through table rows to find the vacancy by name
        await this.page.waitForSelector('.oxd-table-body .oxd-table-card .oxd-table-row', { timeout: 10000 });
        const rows = this.page.locator('.oxd-table-body .oxd-table-card .oxd-table-row');
        const rowCount = await rows.count();
        let found = false;
        for (let i = 0; i < rowCount; i++) {
            const nameCell = rows.nth(i).locator('div:nth-child(2) div');
            const text = (await nameCell.textContent())?.trim();
            if (text === vacancyName) {
                // Select the row and click the delete button
                const deleteBtn = rows.nth(i).locator('button:has(i.bi-trash)');
                await deleteBtn.click();
                // Confirm deletion if dialog appears
                const confirmBtn = this.page.locator('button:has-text("Yes, Delete")');
                if (await confirmBtn.isVisible({ timeout: 3000 })) {
                    await confirmBtn.click();
                }
                found = true;
                break;
            }
        }
        if (!found) {
            throw new Error(`Vacancy '${vacancyName}' not found for deletion.`);
        }
        // Optionally wait for table to refresh
        await this.page.waitForTimeout(1000);
    }

    async verifyVacancyDeleted(vacancyName) {
        await this.page.waitForSelector('.oxd-table-body .oxd-table-card .oxd-table-row', { timeout: 10000 });
        const rows = this.page.locator('.oxd-table-body .oxd-table-card .oxd-table-row');
        const rowCount = await rows.count();
        let found = false;
        for (let i = 0; i < rowCount; i++) {
            const nameCell = rows.nth(i).locator('div:nth-child(2) div');
            const text = (await nameCell.textContent())?.trim();
            if (text === vacancyName) {
                found = true;
                break;
            }
        }
        expect(found).toBeFalsy();
    }
    
    constructor(page) {
        this.page = page;
        this.vacanciesTab = page.locator('.oxd-topbar-body-nav-tab-item', { hasText: 'Vacancies' });
        this.addButton = page.locator('.oxd-button', { hasText: 'Add' });
    }

    async goToVacancies() {
        await this.vacanciesTab.click();
    }

    async clickAddVacancy() {
        await this.addButton.click();
    }

    async verifyVacancyExists(vacancyName) {
        const vacancyCells = this.page.locator('.oxd-table-body .oxd-table-card .oxd-table-row div:nth-child(2) div', { hasText: vacancyName });
        await expect(vacancyCells.first()).toHaveText(vacancyName);
    }
}

module.exports = RecruitmentPage;
