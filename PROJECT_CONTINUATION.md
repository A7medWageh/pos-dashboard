# Project Continuation & Handover State

Last updated: 2026-12-22

## 1. Previous Agent's Exact Stopping Point

- **Completed live-parity rebuilds prior to handover**:
  1. WhatsApp (`/whatsapp`)
  2. Newsletter (`/website/newsletter`, `/newsletter/list`, `/newsletter/view/:id`)
  3. About (`/website/about`)
  4. Advantages / Features (`/website/features`)
  5. Website Applications (`/website/apps`)
  6. Website Devices (`/website/devices`)
  7. Website Packages (`/website/packages`)
  8. Website Areas of Work / Domains (`/website/domains`)
     _(Note: Invoice Templates `/sales-invoice-templates` was also rebuilt on 2026-12-04.)_
- **In-progress module at handoff**: **Blog (`/website/blog`)**.
  - On 2026-12-04 (23:38–23:54), the previous agent captured the live Blog bundle/API artifacts in `.qa/`:
    - `.qa/raw-index-56210550.js` (live `websiteBlogs` page + dialogs chunk)
    - `.qa/raw-index-69119dcf.css`
    - `.qa/raw-blogsStore-169b9df4.js`
    - `.qa/raw-blogCategoriesStore-7d0b5571.js`
    - `.qa/blog-list.json` (6 live rows, `per_page: 9`)
    - `.qa/blog-categories.json` (2 live rows, `per_page: 10`)
  - And wrote the new Blog module foundation files in `src/features/website/blog/`:
    - `types/websiteBlog.types.ts` (completed)
    - `services/websiteBlogService.ts` (completed)
    - `hooks/useWebsiteBlog.ts` (completed)
    - `blog.css` (completed)
    - `components/BlogFormDialog.tsx` (written; needs error-clearing polish & close/API validation verification)
    - `components/BlogViewDialog.tsx` (written; verify category title fallback)
    - `components/BlogCategoryViewDialog.tsx` (written)
    - `components/BlogCategoryFormDialog.tsx` (written; missing `onClose()` on submit success & error-clearing polish)
  - **Left unfinished (causing `npx tsc --noEmit` to currently fail with 19 errors)**:
    - `src/features/website/blog/pages/WebsiteBlogPage.tsx` is still the legacy 2026-12-01 Tailwind single-tab page importing deleted symbols (`useWebsiteBlogPosts`, `WebsiteBlogFormModal`, `WebsiteBlogDetailsModal`, `WebsiteBlogDeleteModal`, `WebsiteBlogPost`).
    - Legacy modal files (`WebsiteBlogFormModal.tsx`, `WebsiteBlogDetailsModal.tsx`, `WebsiteBlogDeleteModal.tsx`) and `src/mocks/data/websiteBlogMock.ts` are still present and fail typechecking against the new `websiteBlog.types.ts`.
    - `src/visual-qa/entry.tsx` and `src/visual-qa/fixtures.ts` do not yet have Blog / Blog Categories fixtures and routes.

## 2. Current Project Architecture

- **Stack**: React 18 + TypeScript + Vite 6 + React Router v6 + TanStack React Query v5 + Zustand v5 + Axios + Quill 2 + ApexCharts.
- **Design System**: `src/styles/ds.css` + `src/components/layout/shell.css` + module-scoped CSS (`blog.css`, `domains.css`, `packages.css`, etc.) replicating the live Vue/Vuetify `central-dev.7lerp.com` UI 1:1 in both Arabic (`dir="rtl"`, Cairo font) and English (`dir="ltr"`), light and dark mode (`7lpos-theme`).
- **Shared Parity Components**: `PageHeader`, `DsDialog`, `DsSelect`, `QuillEditor`, `TableActions`, `TablePagination`, `DeleteConfirmModal`, `Toast`.
- **API Client**: `src/services/api/client.ts` + `src/services/api/helpers.ts` + `src/services/api/endpoints.ts` targeting `VITE_API_BASE_URL` (`https://api-dev.7lerp.com/central/api`) with `Bearer` token + `X-Authorization` + `Accept-Language`.
- **Visual QA Harness**: `visual-qa.html` + `src/visual-qa/entry.tsx` + `src/visual-qa/fixtures.ts` (mounts real app + Axios adapter over captured live payloads for offline/deterministic screenshot & DOM QA via Playwright).

## 3. Blog Recovery Checklist

- **Completed**:
  - `src/features/website/blog/types/websiteBlog.types.ts`
  - `src/features/website/blog/services/websiteBlogService.ts`
  - `src/features/website/blog/hooks/useWebsiteBlog.ts`
  - `src/features/website/blog/blog.css`
  - `src/features/website/blog/components/BlogViewDialog.tsx`
  - `src/features/website/blog/components/BlogCategoryViewDialog.tsx`
- **Partially Implemented / Needs Polish**:
  - `src/features/website/blog/components/BlogFormDialog.tsx`: verify category label localization (`lang === 'en'`), error-clearing on input change (PDF B20), server validation error handling (`errors` / `body`), and cleanup of blob URLs on unmount.
  - `src/features/website/blog/components/BlogCategoryFormDialog.tsx`: close dialog only after `await onSubmit(...)` resolves (keep open on failure), clear field errors on change (PDF B20), support server validation errors.
- **Missing / Stale**:
  - Rewrite `src/features/website/blog/pages/WebsiteBlogPage.tsx` to match live `.qa/raw-index-56210550.js`:
    - `PageHeader` with dynamic title/breadcrumb/action (`blogs` vs `blogCategories`, `add_blog` vs `add_blog_category`)
    - Two-tab bar (`apps-tabs-bar`) with `?tab=blogs|categories` URL sync and count badges
    - Toolbar with search input (Enter + Clear button) and live count label
    - Skeleton table during loading
    - Blogs table (image/placeholder, `/slug` ltr, AR/EN titles, `YYYY-MM-DD` date, `TableActions`) + server pagination (`perPage = 9` or matching live? Note: live `Ko` has `itemsPerPage: 10`, backend paginator returns `per_page: 9` when `per_page=10` isn't overridden or `per_page: 10` is passed)
    - Categories table (`#id`, AR/EN names, `TableActions`) + server pagination
    - Async `getBlog(slug)` detail fetch when opening Edit or View dialog
    - `DeleteConfirmModal` for deleting a blog post (by `id || slug`) and deleting a category (by `id`)
  - Remove dead legacy files (`WebsiteBlogFormModal.tsx`, `WebsiteBlogDetailsModal.tsx`, `WebsiteBlogDeleteModal.tsx`) and update/remove unused `src/mocks/data/websiteBlogMock.ts` so `npx tsc --noEmit` passes with 0 errors.
  - Add Blog & Blog Categories fixtures + `?page=blog` route in `src/visual-qa/entry.tsx` and `src/visual-qa/fixtures.ts`.
  - Verify visually and functionally in AR/RTL & EN/LTR against `.qa` live bundle/responses and live `central-dev.7lerp.com`.

## 4. Known Blockers

1. **Azure DevOps Work Items (`https://dev.azure.com/7lsoft/POS/_workitems/recentlyupdated/`)**:
   - **Status**: **Blocked (401 Unauthorized / Microsoft Entra Sign-In Required)**.
   - Direct HTTP check returned `HTTP/1.1 401 TF400813: The user 'aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa' is not authorized to access this resource` (`WWW-Authenticate: Bearer authorization_uri=https://login.microsoftonline.com/0a0b4bc2-9411-47f5-9080-37ded3d07f37`).
   - `az` CLI is not installed on this machine.
   - Built-in `browser` subagent failed to attach to Chrome (`DevToolsActivePort` ENOENT — Chrome remote debugging at `chrome://inspect/#remote-debugging` is not enabled).
   - **Action needed from user if Azure DevOps requirements are required**: Enable Chrome remote debugging with an authenticated Azure DevOps session, or provide an exported list/PAT for `dev.azure.com/7lsoft/POS`.
2. **Git**: The workspace root (`c:\Users\user\Desktop\pos-dashboard`) is not initialized as a git repository (`.git` not present).

## 5. Next Exact Action

1. Re-share the authenticated Live dashboard session to run mutation/visual QA for General, Contact Info, Privacy, Reviews, Brands, and Contact.
2. Verify AR/RTL and EN/LTR geometry at 1380x842, then compare screenshots against live routes.
3. Continue PDF issue verification in priority order: B1-B5, then B6-B20. Mutation QA remains for destructive actions.
4. Run `npx tsc --noEmit` after each module and finish with `npm run build` and visual QA screenshots.

## 6. Recovery Update (2026-12-15)

- Blog is present and complete in `src/features/website/blog/`: types, service, hooks, page, view/edit/add dialogs, category handling, and visual-QA fixtures/routes are all recovered.
- Local QA verified the Blog AR table, category tab, 2-row category table, add-category dialog, required-field validation, and stale-error clearing; direct route `/website/blog?tab=categories` renders correctly.
- `npx tsc --noEmit` currently passes after repairing stale Reviews exports, raw-to-view mapping, and create/update payload types.
- Azure DevOps remains on Microsoft Entra sign-in; no POS work items could be inspected without authenticated Azure session access.
- Engineer PDF `Central_Dashboard_Issues_High_Medium.pdf` was found and fully extracted: 30 pages, B1-B20 evidence indexed. It is no longer considered missing.
- Live Central Dashboard is authenticated and accessible as `admin`; `/websiteblogs/list`, `/testimonial/list`, and `/websitePartners/list` were opened directly and inspected in-browser.
- Reviews live behavior: 0 rows, 8-column table, `إضافة رأي`, search box. Clone search, PUT multipart, and table structure were corrected.
- Brands live behavior: 0 rows, 9-column table, `إضافة شريك`, search box. Clone search and live POST multipart update behavior were aligned.
- Engineer PDF is present and fully extracted into `.qa/PDF_EXTRACTED.txt`; `ENGINEER_PDF_ISSUES.md` now represents source-indexed B1-B20 evidence. Screenshots and live reproduction remain to be recorded per issue.
- 2026-12-22: General Settings was aligned to live dedicated endpoints (`packages-plans`, `google-tag`, `snap-pixel`) and multipart SEO updates.
- 2026-12-22: Contact Info route now uses live two-card view/edit structure and nested `contacts[...]` / `social[...]` multipart keys.
- 2026-12-22: Privacy route now uses live two-card structure and dialog edit flow with nested `privacy[...]` / `terms[...]` multipart keys.
- `npm run build` passed after the above route changes.
- 2026-12-22: Login was measured against live 1364.8x842 geometry and aligned to live grid 568.662/796.138, 420x692 form card, 56px inputs, 46px submit, 36px topbar, and brand inset/date positions.
- 2026-12-22: Reviews and Brands table wrappers were switched to live `v-table` structures and live ported CSS selectors.
