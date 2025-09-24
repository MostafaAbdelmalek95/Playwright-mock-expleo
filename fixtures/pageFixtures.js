const LoginPage = require('../pages/LoginPage');
const HomePage = require('../pages/HomePage');
const PimPage = require('../pages/PimPage');
const AddEmployeePage = require('../pages/AddEmployeePage');
const EmployeeListPage = require('../pages/EmployeeListPage');
const RecruitmentPage = require('../pages/RecruitmentPage');
const AddVacancyPage = require('../pages/AddVacancyPage');
const LeavePage = require('../pages/LeavePage');
const AssignLeavePage = require('../pages/AssignLeavePage');

exports.pageFixtures = {
    getLoginPage: (page) => new LoginPage(page),
    getHomePage: (page) => new HomePage(page),
    getPimPage: (page) => new PimPage(page),
    getAddEmployeePage: (page) => new AddEmployeePage(page),
    getEmployeeListPage: (page) => new EmployeeListPage(page),
    getRecruitmentPage: (page) => new RecruitmentPage(page),
    getAddVacancyPage: (page) => new AddVacancyPage(page),
    getLeavePage: (page) => new LeavePage(page),
    getAssignLeavePage: (page) => new AssignLeavePage(page)
};
