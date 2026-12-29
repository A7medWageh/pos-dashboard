from playwright.sync_api import sync_playwright

with sync_playwright() as p:
    browser = p.chromium.launch()
    ctx = browser.new_context(viewport={'width': 1440, 'height': 900}, locale='en', device_scale_factor=3)
    page = ctx.new_page()
    page.goto('http://localhost:5173/visual-qa.html?page=packages&lang=en', wait_until='networkidle')
    page.wait_for_timeout(1500)
    page.locator('.table-actions__btn--edit').nth(4).click()
    page.wait_for_timeout(1000)
    info = page.locator('.ds-dialog:visible input[type=number]').first.evaluate("""e => {
        const clone = document.createElement('input');
        clone.type = 'number';
        clone.value = '5';
        clone.className = 'ds-control';
        clone.style.cssText = 'position:fixed;top:10px;left:10px;width:80px;background:#fff;z-index:99999';
        document.body.appendChild(clone);
        const text = document.createElement('input');
        text.type = 'text';
        text.value = '5';
        text.className = 'ds-control';
        text.style.cssText = 'position:fixed;top:60px;left:10px;width:80px;background:#fff;z-index:99999';
        document.body.appendChild(text);
        return { paint: e.value, scroll: e.scrollWidth, fonts: document.fonts.status };
    }""")
    print(info)
    page.screenshot(path='.qa/order-zoom2.png', clip={'x': 0, 'y': 0, 'width': 150, 'height': 120})
    browser.close()
