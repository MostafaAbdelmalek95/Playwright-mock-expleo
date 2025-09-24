class LeavePage {
    constructor(page) {
        this.page = page;
        this.assignLeaveLink = page.locator('.oxd-topbar-body-nav-tab-item', { hasText: 'Assign Leave' });
        this.myLeaveTab = page.locator('.oxd-topbar-body-nav-tab-item', { hasText: 'My Leave' });
    }

    async goToAssignLeave() {
        await this.assignLeaveLink.click();
    }

    async goToMyLeave() {
        await this.myLeaveTab.click();
    }
}

module.exports = LeavePage;
