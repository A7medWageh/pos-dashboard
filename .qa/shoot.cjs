const { chromium } = require('playwright');

(async () => {
  const outDir = process.argv[2] || '.';
  const url = 'http://localhost:5174/visual-qa.html';
  const browser = await chromium.launch();
  const context = await browser.newContext({
    viewport: { width: 516, height: 567 },
    deviceScaleFactor: 1.25,
    locale: 'ar',
  });
  const page = await context.newPage();
  await page.goto(url, { waitUntil: 'networkidle' });
  await page.waitForTimeout(2500);
  await page.screenshot({ path: `${outDir}/clone-invoice-templates-125.png` });
  await page.screenshot({ path: `${outDir}/clone-invoice-templates-125-full.png`, fullPage: true });
  await browser.close();
})();
