  const { expect } = require('@playwright/test');

class EmployeeListPage {
  
  constructor(page) {
    this.page = page;
    this.employeeIdInput = page.locator('.oxd-input-group:has(label:text("Employee Id")) input');
    this.searchButton = page.getByRole('button', { name: 'Search' });
    this.totalEmployeesText = page.locator('span.oxd-text--span', { hasText: 'Records Found' });
  }
  async getDisplayedTotal() {
  await this.totalEmployeesText.waitFor({ state: 'visible', timeout: 10000 });
  const text = await this.totalEmployeesText.textContent();
  // Extract integer from text, e.g. "(106) Records Found" or similar
  const match = text && text.match(/\((\d+)\)/);
  return match ? parseInt(match[1], 10) : 0;
  }

    async findEmployeeIdAcrossPages(id) {
  let found = false;

  while (true) {
    // Wait for the table body
    await this.page.waitForSelector('.oxd-table-body');

    // Get all rows
    const rows = this.page.locator('.oxd-table-body .oxd-table-card .oxd-table-row');
    const rowCount = await rows.count();

    for (let i = 0; i < rowCount; i++) {
      // Get the 2nd column (employee Id cell)
      const idCell = rows.nth(i).locator('div:nth-child(2) div');

      const text = (await idCell.textContent())?.trim();
      if (text === id) {
        await expect(idCell).toHaveText(id);
        found = true;
        break;
      }
    }

    if (found) break;

    // Next page button
    const nextButton = this.page.locator('button:has(i.bi-chevron-right):not([disabled])');
    if (await nextButton.count() === 0) break;

    await nextButton.click();
    await this.page.waitForTimeout(500);
  }

//   if (!found) {
//     throw new Error(`Employee ID ${id} not found in any page.`);
//   }
}

    async searchById(id) {
        await this.employeeIdInput.fill(id);
        await this.searchButton.click();
    }

    async verifyEmployeeExists(id) {
    // Find the cell with the exact employee ID and ensure only one result
    const idCells = this.page.locator('.oxd-table-body .oxd-table-card .oxd-table-row div:nth-child(2) div', { hasText: id });
    await expect(idCells.first()).toHaveText(id);
  }

  async selectEmployeeCheckboxById(id) {
    const row = this.page.locator('.oxd-table-row', { hasText: id });
    await row.locator('.oxd-checkbox-wrapper').click();
  }

  async deleteSelectedEmployee() {
    await this.page.locator('button:has(i.bi-trash)').click();
    await this.page.locator('button:has-text("Yes, Delete")').click();
  }

  async verifyEmployeeDeleted(id) {
    const idCell = this.page.locator('.oxd-table-row div:nth-child(2) div', { hasText: id });
    await expect(idCell).toHaveCount(0);
  }

/**
 * Check if an employee with the given ID exists in the table.
 * Waits for table to load, retries if necessary.
 * @param {string} empId 
 * @returns {Promise<boolean>} true if exists, false otherwise
 */
async isEmployeePresent(empId) {
    const tableRows = this.page.locator('.oxd-table-body .oxd-table-card .oxd-table-row');
    const rowCount = await tableRows.count();

    if (rowCount === 0) return false; // no rows at all, ID cannot exist

    const idCells = tableRows.locator('div:nth-child(2) div');
    const allIds = await idCells.allTextContents();

    return allIds.map(t => t.trim()).includes(empId);
}
   
}
module.exports = EmployeeListPage;