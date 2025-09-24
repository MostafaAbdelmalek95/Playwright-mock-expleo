# Playwright OrangeHRM Automation

## Overview
This project contains automated test cases for the [OrangeHRM demo site](https://opensource-demo.orangehrmlive.com/) using **Playwright** with JavaScript/Node.js.

The tests cover functionalities such as:
- Employee management (Add, Delete, Search)
- Vacancy management
- Leave assignment
- Dashboard verification

All test cases are designed to be maintainable, readable, and support reporting in PDF format with screenshots.

---

## Project Structure

playwright-orangehrm/
│
├─ tests/ # Test cases
├─ pages/ # Page Object Model classes
├─ utils/ # Utility scripts (PDF reporter, helpers)
├─ Results/ # Generated PDF reports
├─ package.json # Node.js project config
└─ README.md

yaml
Copy code

---

## Setup

1. Clone the repository:
```bash
git clone https://github.com/MostafaAbdelmalek95/Playwright-mock-expleo.git
cd playwright-orangehrm
Install dependencies:

bash
Copy code
npm install
Install Playwright browsers:

bash
Copy code
npx playwright install
Running Tests
Run all tests:

bash
Copy code
npx playwright test
Run a single test by name:

bash
Copy code
npx playwright test -g "Add Employee"
Run tests in headed mode (for debugging):

bash
Copy code
npx playwright test --headed
Reporting
Each test generates a PDF report in the Results/ folder.

PDF includes step descriptions and screenshots.

Naming format: TestcaseName_dd_MM_YY_hr_mm.pdf.

Notes
Ensure the demo site is accessible before running tests.

Some tests may fail on slow network or laggy UI; consider increasing timeout if needed.

Author
Mostafa Abdelmalek
Email: mostafa.abdelmalek@expleogroup.com