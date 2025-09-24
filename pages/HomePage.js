class HomePage {
    constructor(page) {
        this.page = page;
        this.dashboardContainer = page.locator('.orangehrm-dashboard-grid');
        this.userDropdown = page.locator('.oxd-userdropdown-tab');
        this.logoutButton = page.locator('text=Logout');
        this.pimButton = page.getByRole('link', { name: 'PIM' });
        this.leaveButton = page.locator('.oxd-main-menu-item--name', { hasText: 'Leave' });
        this.recruitmentButton = page.locator('.oxd-main-menu-item--name', { hasText: 'Recruitment' });

        // Dashboard widget locators
        this.widgetHeaders = page.locator('.orangehrm-dashboard-widget-header');
        this.widgetNames = page.locator('.orangehrm-dashboard-widget-name');
    }

    

    async isDashboardVisible() {
        return this.dashboardContainer.isVisible();
    }

    async openUserDropdown() {
        await this.userDropdown.click();
    }

    async clickLogout() {
        await this.logoutButton.click();
    }

    async goToPimPage() {
        await this.pimButton.click();
    }

    async goToLeavePage() {
        await this.leaveButton.click();
    }

    async goToRecruitmentPage() {
        await this.recruitmentButton.click();
    }
    async getLoggedInUserName() {
        const nameText = await this.page.locator('.oxd-userdropdown-name').textContent();
        return (nameText ?? '').trim();
    }
    async getWidgetTexts() {
        const headers = await this.widgetHeaders.allTextContents();
        const names = await this.widgetNames.allTextContents();
        return [...headers, ...names].map(t => t.trim());
    }

    async getEmployeeDistributionApiData() {
        let total = 0;
        const [response] = await Promise.all([
            this.page.waitForResponse(resp => resp.url().includes('/web/index.php/api/v2/dashboard/employees/subunit') && resp.status() === 200),
            this.page.reload()
        ]);
        const json = await response.json();
        if (json && json.data && Array.isArray(json.data)) {
            total += json.data.reduce((sum, item) => sum + (item.count || 0), 0);
        }
        if (json && json.meta && typeof json.meta.unassignedEmployeeCount === 'number') {
            total += json.meta.unassignedEmployeeCount;
        }
        return total;
    }
}
module.exports = HomePage;
