from playwright.sync_api import sync_playwright

with sync_playwright() as p:
    browser = p.chromium.launch()
    ctx = browser.new_context(viewport={'width': 1440, 'height': 900}, locale='ar')
    page = ctx.new_page()
    page.goto('http://localhost:5173/visual-qa.html?page=packages&lang=ar', wait_until='networkidle')
    page.wait_for_timeout(1500)
    page.locator('.packages-filter-select .ds-select__trigger').nth(0).click()
    page.wait_for_timeout(300)
    page.locator('.ds-select__option', has_text='نشط').first.click()
    page.wait_for_timeout(800)
    for i in range(2):
        trig = page.locator('.packages-filter-select .ds-select__trigger').nth(i)
        print(i, trig.evaluate("e => ({text: e.innerText, rect: e.getBoundingClientRect().toJSON()})"))
    print('reset', page.locator('.packages-toolbar__reset-btn').evaluate("e => ({text: e.innerText, rect: e.getBoundingClientRect().toJSON()})"))
    browser.close()
