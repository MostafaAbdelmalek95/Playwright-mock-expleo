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
    // Convert YYYY-MM-DD → YYYY-DD-MM for table format
    const [yyyy, mm, dd] = leaveDate.split('-');
    const tableFormat = `${yyyy}-${dd}-${mm}`;

    // Wait for table rows to appear
    const leaveRows = this.page.locator('.oxd-table-body .oxd-table-card .oxd-table-row');
    await leaveRows.first().waitFor({ state: 'visible', timeout: 10000 });

    // Loop through rows to find a cell containing the target date
    const rowCount = await leaveRows.count();
    let found = false;
    for (let i = 0; i < rowCount; i++) {
        const dateCell = leaveRows.nth(i).locator('div:nth-child(2) div');
        const text = (await dateCell.textContent())?.trim();
        if (text && text.includes(tableFormat)) {
            // Confirm with Playwright assertion
            await expect(dateCell).toHaveText(new RegExp(tableFormat), { timeout: 5000 });
            found = true;
            break;
        }
    }
}
}

module.exports = AssignLeavePage;
