const { chromium } = require('playwright');

(async () => {
  const browser = await chromium.launch();
  const context = await browser.newContext({
    viewport: { width: 516, height: 567 },
    deviceScaleFactor: 1.25,
    locale: 'ar',
  });
  const page = await context.newPage();
  await page.goto('http://localhost:5174/visual-qa.html', { waitUntil: 'networkidle' });
  await page.waitForTimeout(2000);
  const data = await page.evaluate(() => {
    const dump = (el) => {
      if (!el) return null;
      const r = el.getBoundingClientRect(), c = getComputedStyle(el);
      return {
        rect: { x: +r.x.toFixed(2), y: +r.y.toFixed(2), w: +r.width.toFixed(2), h: +r.height.toFixed(2) },
        padding: c.padding, margin: c.margin, gap: c.gap,
        fontSize: c.fontSize, fontWeight: c.fontWeight, color: c.color, bg: c.backgroundColor,
        radius: c.borderRadius, border: c.border, display: c.display,
        flexDir: c.flexDirection, justify: c.justifyContent, align: c.alignItems, lineH: c.lineHeight,
      };
    };
    const sels = [
      '.page-header', '.page-header__breadcrumb', '.page-header__row', '.page-header__title',
      '.page-header__btn', '.page-header__btn-text',
      '.invoice-templates-page__content', '.invoice-templates-card',
      '.invoice-templates-card__toolbar', '.invoice-templates-card__toolbar-info',
      '.invoice-templates-card__count', '.invoice-templates-card__active-hint',
      '.invoice-templates-card__upload-btn', '.invoice-templates-grid',
      '.template-card', '.template-card--selected', '.template-card__preview',
      '.template-card__info', '.template-card__name', '.template-card__status',
      '.template-card__status-active', '.template-card__badge', '.template-card__delete-btn',
      '.template-card__img',
    ];
    const out = {};
    for (const s of sels) out[s] = dump(document.querySelector(s));
    return {
      viewport: { w: innerWidth, h: innerHeight, dpr: devicePixelRatio },
      main: dump(document.querySelector('main')),
      out,
    };
  });
  console.log(JSON.stringify(data, null, 1));
  await browser.close();
})();
