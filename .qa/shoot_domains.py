from playwright.sync_api import sync_playwright

OUT = r'C:/Users/user/Desktop/pos-dashboard/.qa'


def box(page, sel):
    return page.locator(sel).first.evaluate(
        "e => { const r = e.getBoundingClientRect(); return {x: Math.round(r.x), y: Math.round(r.y), w: Math.round(r.width), h: Math.round(r.height)}; }"
    )


with sync_playwright() as p:
    browser = p.chromium.launch()
    for lang in ('ar', 'en'):
        ctx = browser.new_context(viewport={'width': 1440, 'height': 900}, locale=lang)
        page = ctx.new_page()
        page.goto(f'http://localhost:5173/visual-qa.html?page=domains&lang={lang}', wait_until='networkidle')
        page.wait_for_timeout(1200)
        page.screenshot(path=f'{OUT}/clone-domains-{lang}.png', full_page=True)
        rows = page.locator('.areas-data-table tbody tr').count()
        print(lang, 'rows', rows, '| count:', page.locator('.table-toolbar__count').inner_text())

        # add dialog
        page.locator('.page-header__btn').click()
        page.wait_for_timeout(500)
        page.screenshot(path=f'{OUT}/clone-domains-add-{lang}.png')
        print(lang, 'add dialog', box(page, '.ds-dialog'),
              '| order', page.locator('.ds-dialog input[type=number]').first.input_value())
        page.locator('.ds-dialog__footer .ds-btn--outline').click()
        page.wait_for_timeout(300)

        # edit dialog (prefill check)
        page.locator('.table-actions__btn--edit').first.click()
        page.wait_for_timeout(500)
        page.screenshot(path=f'{OUT}/clone-domains-edit-{lang}.png')
        slug = page.locator('.ds-dialog input').first.evaluate(
            "e => ({value: e.value, readOnly: e.readOnly, disabled: e.disabled})")
        print(lang, 'edit slug', slug, '| dialog', box(page, '.ds-dialog'))
        page.locator('.ds-dialog__footer .ds-btn--outline').click()
        page.wait_for_timeout(300)

        # view dialog
        page.locator('.table-actions__btn--view').first.click()
        page.wait_for_timeout(500)
        page.screenshot(path=f'{OUT}/clone-domains-view-{lang}.png')
        print(lang, 'view dialog', box(page, '.ds-dialog'))
        page.locator('.ds-dialog__close').click()
        page.wait_for_timeout(300)

        # delete dialog
        page.locator('.table-actions__btn--delete').first.click()
        page.wait_for_timeout(500)
        page.screenshot(path=f'{OUT}/clone-domains-delete-{lang}.png')
        print(lang, 'delete dialog', box(page, '.ds-dialog'),
              '| question:', page.locator('.ds-confirm__title').inner_text())
        page.locator('.ds-dialog__footer .ds-btn--outline').click()
        page.wait_for_timeout(300)

        # empty state
        page.locator('.table-toolbar__search-input').fill('zzzz')
        page.keyboard.press('Enter')
        page.wait_for_timeout(900)
        page.screenshot(path=f'{OUT}/clone-domains-empty-{lang}.png')
        print(lang, 'empty:', page.locator('.ds-empty__title').inner_text() if page.locator('.ds-empty__title').count() else 'none')

        # clear search
        page.locator('.table-toolbar__clear-btn').click()
        page.wait_for_timeout(900)
        print(lang, 'after clear:', page.locator('.table-toolbar__count').inner_text())
        ctx.close()
    browser.close()
