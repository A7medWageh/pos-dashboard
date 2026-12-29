const { chromium } = require('playwright');

(async () => {
  const outDir = process.argv[2] || '.qa';
  const lang = process.argv[3] || 'ar';
  const browser = await chromium.launch();
  const context = await browser.newContext({
    viewport: { width: 516, height: 567 },
    deviceScaleFactor: 1.25,
    locale: lang,
  });
  const page = await context.newPage();
  await page.goto(`http://localhost:5173/visual-qa.html?page=about&lang=${lang}`, {
    waitUntil: 'networkidle',
  });
  await page.waitForTimeout(2000);
  await page.screenshot({ path: `${outDir}/clone-about-${lang}.png` });
  await page.screenshot({ path: `${outDir}/clone-about-${lang}-full.png`, fullPage: true });

  const milestoneBtn = page.locator('.about-section-block', { hasText: 'محطات الشركة' }).locator('.about-action-pill-btn');
  if (await milestoneBtn.count()) {
    await milestoneBtn.first().click();
    await page.waitForTimeout(600);
    await page.screenshot({ path: `${outDir}/clone-about-milestone-dialog-${lang}.png` });
    await page.locator('.ds-dialog__close').first().click();
    await page.waitForTimeout(300);
  }

  const teamBtn = page.locator('.about-section-block', { hasText: 'أعضاء الفريق' }).locator('.about-action-pill-btn');
  if (await teamBtn.count()) {
    await teamBtn.first().click();
    await page.waitForTimeout(600);
    await page.screenshot({ path: `${outDir}/clone-about-team-dialog-${lang}.png` });
    await page.locator('.ds-dialog__close').first().click();
    await page.waitForTimeout(300);
  }

  const deleteBtn = page.locator('.table-actions__btn--delete').first();
  if (await deleteBtn.count()) {
    await deleteBtn.click();
    await page.waitForTimeout(500);
    await page.screenshot({ path: `${outDir}/clone-about-delete-dialog-${lang}.png` });
  }

  console.log('done');
  await browser.close();
})();
