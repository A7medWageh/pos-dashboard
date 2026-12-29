from playwright.sync_api import sync_playwright

with sync_playwright() as p:
    browser = p.chromium.launch()
    for lang in ('ar','en'):
        ctx = browser.new_context(viewport={'width':1440,'height':900}, locale=lang)
        page = ctx.new_page()
        page.goto(f'http://localhost:5173/visual-qa.html?page=domains&lang={lang}', wait_until='networkidle')
        page.wait_for_timeout(1000)
        data = page.evaluate("""() => {
          const r = (el) => { const b = el.getBoundingClientRect(); return {x:Math.round(b.x), w:Math.round(b.width)}; };
          const card = document.querySelector('.areas-table-card');
          const table = document.querySelector('.areas-data-table table');
          const th = document.querySelector('.areas-data-table thead th');
          const td = document.querySelector('.areas-data-table tbody td');
          const wrapper = document.querySelector('.areas-data-table .v-table__wrapper');
          return {
            card: r(card), wrapper: r(wrapper), table: r(table), th: r(th), td: r(td),
            tableStyle: getComputedStyle(table).width + ' / ' + getComputedStyle(table).minInlineSize,
            thText: th && th.innerText
          };
        }""")
        print(lang, data)
        ctx.close()
    browser.close()
