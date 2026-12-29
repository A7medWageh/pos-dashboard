const { chromium } = require('playwright');

const outDir = process.argv[2] || '.qa';
const lang = process.argv[3] || 'ar';
const base = 'http://localhost:5174/visual-qa.html';

(async () => {
  const browser = await chromium.launch();
  const context = await browser.newContext({
    viewport: { width: 516, height: 567 },
    deviceScaleFactor: 1.25,
    locale: lang,
  });
  const page = await context.newPage();
  page.on('console', (m) => {
    if (m.type() === 'error') console.log('[console]', m.text().slice(0, 200));
  });

  const shoot = async (name) => {
    await page.screenshot({ path: `${outDir}/${name}-${lang}.png` });
    await page.screenshot({ path: `${outDir}/${name}-${lang}-full.png`, fullPage: true });
  };

  // ── List page ──────────────────────────────────────────────────────────
  await page.goto(`${base}?page=newsletter&lang=${lang}`, { waitUntil: 'networkidle' });
  await page.waitForTimeout(1200);
  await shoot('clone-newsletter');

  const list = await page.evaluate(() => {
    const r = (el) => {
      if (!el) return null;
      const b = el.getBoundingClientRect();
      const c = getComputedStyle(el);
      return {
        x: +b.x.toFixed(1), y: +b.y.toFixed(1), w: +b.width.toFixed(1), h: +b.height.toFixed(1),
        pad: c.padding, mar: c.margin, radius: c.borderRadius, bg: c.backgroundColor,
        color: c.color, fs: c.fontSize, fw: c.fontWeight, lh: c.lineHeight,
        border: `${c.borderTopWidth} ${c.borderTopStyle} ${c.borderTopColor}`,
        shadow: c.boxShadow,
      };
    };
    const q = (s) => document.querySelector(s);
    const table = q('.newsletter-data-table');
    const ths = Array.from(document.querySelectorAll('.newsletter-data-table thead th'));
    const tds = Array.from(document.querySelectorAll('.newsletter-data-table tbody tr:first-child td'));
    const scroll = q('.newsletter-table__scroll');
    return {
      container: r(q('.page-content-container')),
      page: r(q('.newsletter-page')),
      header: r(q('.page-header')),
      title: r(q('.page-header__title')),
      wrapper: r(q('.newsletter-table-wrapper')),
      card: r(q('.newsletter-table-card')),
      toolbar: r(q('.table-toolbar')),
      search: r(q('.table-toolbar__search-box')),
      table: r(table),
      tableW: table ? +table.getBoundingClientRect().width.toFixed(1) : null,
      scrollW: scroll ? scroll.scrollWidth : null,
      ths: ths.map((el) => {
        const c = getComputedStyle(el);
        return {
          w: +el.getBoundingClientRect().width.toFixed(1),
          h: +el.getBoundingClientRect().height.toFixed(1),
          pad: c.padding, fs: c.fontSize, fw: c.fontWeight, bg: c.backgroundColor,
          content: el.querySelector('.newsletter-table__th-content')
            ? getComputedStyle(el.querySelector('.newsletter-table__th-content')).display
            : null,
        };
      }),
      tds: tds.map((el) => {
        const c = getComputedStyle(el);
        return { w: +el.getBoundingClientRect().width.toFixed(1), h: +el.getBoundingClientRect().height.toFixed(1), pad: c.padding, fs: c.fontSize };
      }),
      firstRowH: tds[0] ? +tds[0].parentElement.getBoundingClientRect().height.toFixed(1) : null,
      email: r(q('.newsletter-table__email')),
      status: r(q('.newsletter-table__status')),
      showIcon: r(q('.show_icon')),
      showIconSvg: r(q('.show_icon svg')),
      eye: r(q('.table-actions__btn--view')),
      pagination: r(q('.custom-table-pagination')),
      pagInfo: r(q('.custom-pagination-info')),
      pageNumActive: r(q('.custom-page-num--active')),
      arrow: r(q('.custom-page-arrow')),
      idDisplay: q('.view_item') ? getComputedStyle(q('.newsletter-table__muted.view_item')).display : null,
    };
  });
  require('fs').writeFileSync(`${outDir}/clone-newsletter-measure-${lang}.json`, JSON.stringify(list, null, 2));

  // ── Details dialog ─────────────────────────────────────────────────────
  await page.click('.show_icon');
  await page.waitForTimeout(400);
  await shoot('clone-newsletter-dialog');
  const dialog = await page.evaluate(() => {
    const r = (el) => {
      if (!el) return null;
      const b = el.getBoundingClientRect();
      const c = getComputedStyle(el);
      return {
        x: +b.x.toFixed(1), y: +b.y.toFixed(1), w: +b.width.toFixed(1), h: +b.height.toFixed(1),
        pad: c.padding, mar: c.margin, radius: c.borderRadius, bg: c.backgroundColor,
        color: c.color, fs: c.fontSize, fw: c.fontWeight, lh: c.lineHeight,
        shadow: c.boxShadow,
      };
    };
    const q = (s) => document.querySelector(s);
    return {
      scrim: r(q('.nl-dialog__scrim')),
      content: r(q('.nl-dialog__content')),
      card: r(q('.nl-dialog__card')),
      title: r(q('.nl-dialog__title')),
      text: r(q('.nl-dialog__text')),
      p1: r(q('.nl-dialog__item')),
      chip: r(q('.nl-chip')),
      view: r(q('.nl-dialog__view')),
      actions: r(q('.nl-dialog__actions')),
      close: r(q('.nl-dialog__close')),
    };
  });
  require('fs').writeFileSync(`${outDir}/clone-newsletter-dialog-measure-${lang}.json`, JSON.stringify(dialog, null, 2));

  // ── Detail page ────────────────────────────────────────────────────────
  await page.keyboard.press('Escape');
  await page.goto(`${base}?page=newsletter-view&lang=${lang}`, { waitUntil: 'networkidle' });
  await page.waitForTimeout(900);
  await shoot('clone-newsletter-view');
  const view = await page.evaluate(() => {
    const r = (el) => {
      if (!el) return null;
      const b = el.getBoundingClientRect();
      const c = getComputedStyle(el);
      return {
        x: +b.x.toFixed(1), y: +b.y.toFixed(1), w: +b.width.toFixed(1), h: +b.height.toFixed(1),
        pad: c.padding, mar: c.margin, radius: c.borderRadius, bg: c.backgroundColor,
        color: c.color, fs: c.fontSize, fw: c.fontWeight, lh: c.lineHeight,
        border: `${c.borderTopWidth} ${c.borderTopStyle} ${c.borderTopColor}`, shadow: c.boxShadow,
      };
    };
    const q = (s) => document.querySelector(s);
    const items = Array.from(document.querySelectorAll('.newsletter-view-list__item'));
    return {
      section: r(q('.newsletter-view-page')),
      back: r(q('.newsletter-view-page__back')),
      backBtn: r(q('.newsletter-view-page__back-btn')),
      backSvg: r(q('.newsletter-view-page__back-btn svg')),
      row: r(q('.newsletter-view-page__row')),
      col: r(q('.newsletter-view-page__col')),
      card: r(q('.newsletter-view-card')),
      text: r(q('.newsletter-view-card__text')),
      title: r(q('.newsletter-view-card__title')),
      divider: r(q('.newsletter-view-card__divider')),
      list: r(q('.newsletter-view-list')),
      item1: r(items[0]),
      item2: r(items[1]),
      label: r(q('.newsletter-view-list__label')),
      value: r(q('.newsletter-view-list__value')),
      chip: r(q('.newsletter-view-list__chip')),
    };
  });
  require('fs').writeFileSync(`${outDir}/clone-newsletter-view-measure-${lang}.json`, JSON.stringify(view, null, 2));

  // ── 400 state ──────────────────────────────────────────────────────────
  await page.goto(`${base}?page=newsletter-400&lang=${lang}`, { waitUntil: 'networkidle' });
  await page.waitForTimeout(900);
  await shoot('clone-newsletter-400');
  const err = await page.evaluate(() => {
    const r = (el) => {
      if (!el) return null;
      const b = el.getBoundingClientRect();
      const c = getComputedStyle(el);
      return {
        x: +b.x.toFixed(1), y: +b.y.toFixed(1), w: +b.width.toFixed(1), h: +b.height.toFixed(1),
        pad: c.padding, mar: c.margin, radius: c.borderRadius, bg: c.backgroundColor,
        color: c.color, fs: c.fontSize, fw: c.fontWeight, lh: c.lineHeight,
      };
    };
    const q = (s) => document.querySelector(s);
    return {
      code: r(q('.newsletter-view-error__code')),
      text: r(q('.newsletter-view-error__text')),
      image: r(q('.newsletter-view-error__image')),
      btn: r(q('.newsletter-view-error__btn')),
    };
  });
  require('fs').writeFileSync(`${outDir}/clone-newsletter-400-measure-${lang}.json`, JSON.stringify(err, null, 2));

  console.log(JSON.stringify({ list, dialog, view, err }, null, 2));
  await browser.close();
})();
