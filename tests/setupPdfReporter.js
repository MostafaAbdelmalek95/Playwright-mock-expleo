// tests/setupPdfReporter.js
const base = require('@playwright/test');
const pdfReporter = require('../utils/pdfReporter');

const test = base.test; // keep original reference
const origStep = test.step;

test.step = async function (description, body) {
  let screenshotBuffer = null;
  await origStep(description, async ({ page }) => {
    if (page) {
      screenshotBuffer = await page.screenshot({ type: 'png' });
    }
    await body();
    await pdfReporter.addStep(description, screenshotBuffer);
  });
};

test.beforeEach(async ({}, testInfo) => {
  pdfReporter.startTest(testInfo.title);
});

test.afterEach(async ({}, testInfo) => {
  await pdfReporter.generatePdf();
});

module.exports = test; // export patched version

module.exports = test; // export patched version

