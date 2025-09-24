const { expect } = require('@playwright/test');

class AssignLeavePage {
    constructor(page) {
        this.page = page;
        this.employeeNameInput = page.locator('.oxd-input-group:has(label:has-text("Employee Name")) input');
        this.leaveTypeDDL = page.locator('.oxd-input-group:has(label:has-text("Leave Type")) .oxd-select-wrapper');
        this.fromDateInput = page.locator('.oxd-input-group:has(label:has-text("From Date")) input');
        this.assignButton = page.locator('.oxd-button', { hasText: 'Assign' });
    }

    async assignLeave(employeeName, leaveType, leaveDate) {
        await this.employeeNameInput.waitFor({ state: 'visible' });
        await this.employeeNameInput.fill(employeeName);

        await this.page.waitForTimeout(2000);
        await this.employeeNameInput.press('ArrowDown');
        await this.employeeNameInput.press('Enter');
        await this.leaveTypeDDL.click();
        await this.page.locator('.oxd-select-dropdown').locator('span', { hasText: leaveType }).click();
        await this.fromDateInput.fill(leaveDate);
        await this.assignButton.click();
        await this.assignButton.click();

        // Handle leave balance confirmation popup if it appears
        const confirmationDialog = this.page.locator('.oxd-sheet.oxd-sheet--rounded.oxd-sheet--white.oxd-dialog-sheet.oxd-dialog-sheet--shadow.oxd-dialog-sheet--gutters');
        if (await confirmationDialog.isVisible({ timeout: 3000 })) {
            const okButton = confirmationDialog.locator('button:has-text("OK")');
            await okButton.click();
        }
    }

        async verifyLeaveAssigned(leaveDate) {
                // convert YYYY-MM-DD → YYYY-DD-MM
                const [yyyy, mm, dd] = leaveDate.split('-');
                const tableFormat = `${yyyy}-${dd}-${mm}`;

                // Wait for table rows to appear
                await this.page.waitForSelector('.oxd-table-body .oxd-table-card .oxd-table-row', { timeout: 10000 });
                // Find the cell containing the date
                const dateCell = this.page.locator('.oxd-table-body .oxd-table-card .oxd-table-row div:nth-child(2) div', { hasText: tableFormat });
                // Retry assertion for robustness
                await expect(dateCell).toHaveText(tableFormat, { timeout: 10000 });
        }

}

module.exports = AssignLeavePage;
