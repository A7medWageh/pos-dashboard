from playwright.sync_api import sync_playwright

with sync_playwright() as p:
    browser = p.chromium.launch()
    ctx = browser.new_context(viewport={'width':1440,'height':900}, locale='ar')
    page = ctx.new_page()
    page.goto('http://localhost:5173/visual-qa.html?page=domains&lang=ar', wait_until='networkidle')
    page.wait_for_timeout(1200)

    # search
    page.locator('.table-toolbar__search-input').fill('apps')
    page.keyboard.press('Enter')
    page.wait_for_timeout(800)
    print('search apps rows:', page.locator('.areas-data-table tbody tr').count(),
          '| count:', page.locator('.table-toolbar__count').inner_text())
    page.locator('.table-toolbar__clear-btn').click()
    page.wait_for_timeout(800)

    # add validation
    page.locator('.page-header__btn').click()
    page.wait_for_timeout(500)
    page.locator('.ds-dialog__footer .ds-btn--primary').click()
    page.wait_for_timeout(400)
    print('validation errors:', page.locator('.ds-dialog .ds-error').count(),
          [e.inner_text() for e in page.locator('.ds-dialog .ds-error').all()])
    page.locator('.ds-dialog__footer .ds-btn--outline').click()
    page.wait_for_timeout(300)

    # edit prefill via slug input
    page.locator('.table-actions__btn--edit').first.click()
    page.wait_for_timeout(600)
    slug_input = page.locator('.ds-dialog input[placeholder="/apps/..."]')
    print('edit slug:', slug_input.evaluate("e => ({value:e.value, readOnly:e.readOnly, disabled:e.disabled})"))
    print('edit title ar:', page.locator('.ds-dialog input[dir=rtl]').nth(0).input_value())
    print('edit content ar:', page.locator('.ds-dialog textarea[dir=rtl]').first.input_value())
    print('edit toggle:', page.locator('#area-active-switch').is_checked())
    page.locator('.ds-dialog__footer .ds-btn--outline').click()
    page.wait_for_timeout(300)

    # delete confirm -> toast
    page.locator('.table-actions__btn--delete').first.click()
    page.wait_for_timeout(400)
    page.locator('.ds-dialog__footer .ds-btn--destructive').click()
    page.wait_for_timeout(1200)
    body = page.locator('body').inner_text()
    print('toast shown:', 'تم الحذف بنجاح' in body, '| dialog still open:', page.locator('.ds-dialog').count())
    ctx.close()
    browser.close()
