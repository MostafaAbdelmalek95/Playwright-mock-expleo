const PDFDocument = require('pdfkit');
const fs = require('fs');
const path = require('path');

class PdfReporter {
  constructor() {
    this.baseResultsDir = path.resolve(__dirname, '../Results');
    if (!fs.existsSync(this.baseResultsDir)) {
      fs.mkdirSync(this.baseResultsDir);
    }
    this.runFolder = null;
    this.testSteps = [];
    this.testName = '';
    this.startTime = null;
  }

  startTest(testName) {
    this.testName = testName;
    this.startTime = new Date();
    this.testSteps = [];

    // Create a subfolder for this run (grouped by minute)
    if (!this.runFolder) {
      const d = this.startTime;
      const runName = `${d.getFullYear()}_${d.getMonth() + 1}_${d.getDate()}_${d.getHours()}_${d.getMinutes()}`;
      this.runFolder = path.join(this.baseResultsDir, runName);
      if (!fs.existsSync(this.runFolder)) {
        fs.mkdirSync(this.runFolder);
      }
    }
  }

  async addStep(stepDescription, screenshotBuffer) {
    let screenshotPath = null;
    if (screenshotBuffer) {
      const fileName = `step_${this.testSteps.length + 1}.png`;
      screenshotPath = path.join(this.runFolder, fileName);
      fs.writeFileSync(screenshotPath, screenshotBuffer);
    }
    this.testSteps.push({
      description: stepDescription,
      screenshot: screenshotPath,
    });
  }

  async generatePdf() {
    const date = this.startTime;
    const formatted = `${this.testName}_${date.getDate()}_${date.getMonth() + 1}_${date
      .getFullYear()
      .toString()
      .slice(-2)}_${date.getHours()}_${date.getMinutes()}`;
    const pdfPath = path.join(this.runFolder, `${formatted}.pdf`);

    const doc = new PDFDocument({ autoFirstPage: true });
    doc.pipe(fs.createWriteStream(pdfPath));

    doc.fontSize(18).text(`Test Case: ${this.testName}`);
    doc.fontSize(12).text(`Execution Date/Time: ${date}`);
    doc.moveDown();

    for (let idx = 0; idx < this.testSteps.length; idx++) {
      const step = this.testSteps[idx];
      doc.fontSize(14).text(`Step ${idx + 1}: ${step.description}`);
      if (step.screenshot) {
        doc.image(step.screenshot, { fit: [500, 300], align: 'center' });
      }
      doc.moveDown();
    }

    doc.end();
  }
}

module.exports = new PdfReporter();
