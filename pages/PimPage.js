class PimPage {
    constructor(page) {
        this.page = page;
        this.addEmployeeButton = page.getByRole('link', { name: 'Add Employee' });
        this.employeeListButton = page.getByRole('link', { name: 'Employee List' });
    }

    async goToAddEmployeePage() {
        await this.addEmployeeButton.click();
    }

    async goToEmployeeListPage() {
        await this.employeeListButton.click();
    }
}

module.exports = PimPage;
