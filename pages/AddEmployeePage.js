class AddEmployeePage {
    constructor(page) {
        this.page = page;
    this.firstNameInput = page.locator('input[name="firstName"]');
    this.lastNameInput = page.locator('input[name="lastName"]');
        this.employeeIdInput = page.locator('.oxd-input-group:has(label:text("Employee Id")) input');
        this.photoUploadInput = page.locator('input[type="file"]');
        this.saveButton = page.getByRole('button', { name: 'Save' });
    }

    async addEmployee(firstName, lastName, employeeId, photoPath) {
        await this.firstNameInput.waitFor({ state: 'visible' });
        await this.lastNameInput.waitFor({ state: 'visible' });
        await this.employeeIdInput.waitFor({ state: 'visible' });

        await this.firstNameInput.fill(firstName);
        await this.lastNameInput.fill(lastName);
        await this.employeeIdInput.fill(employeeId);
        if (photoPath) {
            await this.photoUploadInput.setInputFiles(photoPath);
        }
        await this.saveButton.click();
        // Wait for success toast or confirmation after saving
        await this.page.waitForSelector('.oxd-toast-content', { timeout: 10000 });
    }
}

module.exports = AddEmployeePage;
