const { chromium } = require('playwright');

(async () => {
  const outDir = process.argv[2] || '.';
  const lang = process.argv[3] || 'ar';
  const url = `http://localhost:5174/visual-qa.html?page=whatsapp&lang=${lang}`;
  const browser = await chromium.launch();
  const context = await browser.newContext({
    viewport: { width: 516, height: 567 },
    deviceScaleFactor: 1.25,
    locale: lang,
  });
  const page = await context.newPage();
  await page.goto(url, { waitUntil: 'networkidle' });
  await page.waitForTimeout(2500);
  await page.screenshot({ path: `${outDir}/clone-whatsapp-${lang}.png` });
  await page.screenshot({ path: `${outDir}/clone-whatsapp-${lang}-full.png`, fullPage: true });

  const rects = await page.evaluate(() => {
    const r = (el) => {
      if (!el) return null;
      const b = el.getBoundingClientRect();
      const c = getComputedStyle(el);
      return {
        x: +b.x.toFixed(2), y: +b.y.toFixed(2), w: +b.width.toFixed(2), h: +b.height.toFixed(2),
        pad: c.padding, mar: c.margin, radius: c.borderRadius, bg: c.backgroundColor,
        color: c.color, fs: c.fontSize, lh: c.lineHeight, ff: c.fontFamily,
        border: `${c.borderWidth} ${c.borderStyle} ${c.borderColor}`, shadow: c.boxShadow,
      };
    };
    const q = (s) => document.querySelector(s);
    const card = q('.session-card-bio');
    return {
      container: r(q('.page-content-container')),
      page: r(q('.wa-page')),
      row: r(q('.wa-row')),
      col: r(q('.wa-col')),
      card: r(card),
      item: r(q('.wa-card-item')),
      texts: card ? Array.from(card.querySelectorAll('.wa-card-text')).map((el) => r(el)) : [],
      avatar: r(q('.wa-avatar')),
      img: r(q('.wa-avatar .wa-avatar__img')),
      chip: r(q('.wa-chip')),
      chipIcon: r(q('.wa-chip__append svg')),
      underlay: r(q('.wa-chip__underlay')),
    };
  });
  require('fs').writeFileSync(`${outDir}/clone-wa-measure.json`, JSON.stringify(rects, null, 2));
  console.log(JSON.stringify(rects, null, 2));
  await browser.close();
})();
