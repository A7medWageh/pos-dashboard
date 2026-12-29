# Reference Audit — 7AL Central Dashboard

Captured from the live application (`https://central-dev.7lerp.com`) and its real API (`https://api-dev.7lerp.com/central/api`) on 2026-12-01.

> Azure DevOps sprint work items were **not** accessible: `dev.azure.com/7lsoft/POS` requires Microsoft sign-in and the supplied password was rejected. Scope below is derived from the live application only.

## 1. Authentication

- `POST /auth/login` `{ email, password }` → `{ status, message, body: { accessToken, user } }`
- Token is sent as `Authorization: Bearer <accessToken>`; every request also sends the static `X-Authorization` header (public value baked into the live bundle).
- `Accept-Language` comes from `localStorage.lang` (`ar` default).
- Current user: `GET /user/users/{id}` → `body.user`.
- `401` clears the session and redirects to `/auth/login`.
- Session storage in the live app: `localStorage.accessToken` (JSON string), `localStorage.userData`, `localStorage.userId`; `lang`, `7lpos-theme`.

## 2. Response envelope

```ts
interface CentralEnvelope<T> {
  status: boolean;
  message: string;
  body: T;
  info?: string;
  custom_code?: number;
  db?: string;
}
```

Lists are `body.<section>.data[]` + `body.<section>.paginate` (Laravel paginator: `current_page`, `last_page`, `total`, `per_page`, `from`, `to`).

## 3. Navigation & endpoints (live app)

| # | Nav label | Live route | Endpoints |
|---|---|---|---|
| 1 | الرئيسية | `/dashboard/analytics` | `GET /statistic/dashboard/cards?year&period`, `/sales-trends?year`, `/subscriptions-breakdown?year&period`, `/latest-subscriptions`, `/inactive-users`, `/latest-support-tickets`; `GET /tenancy/tenants?tab=about_to_expire`, `?status=pending`, `?status=un_active`; `GET /notification/unread-count` |
| 2 | جوجل أناليتكس | `/googleanalytics` | `GET /google-analytics/{overview,visitors-trend,user-types,traffic-sources,top-pages,countries,devices}?period&limit=10`, `GET /google-analytics/realtime?limit=10`, `GET/PUT /google-analytics/settings` |
| 3 | مدراء | `/admin/list` | `GET /user/users?search=&page=1` (CRUD under `/user/users`) |
| 4 | التطبيقات | `/feature/list` | `GET /feature-toggle/features?search=&page=1` |
| 5 | الشركات | `/tenant/list` | `GET /tenancy/tenants-status`; `GET /tenancy/tenants?search&start_date&end_date&status&page&tab&with_tab_counts=1` |
| 6 | كوبونات الخصم | `/coupons/list` | `GET /coupon/coupon?search&page`, `/coupon/coupon-beneficiaries?page`, `/coupon/applicable-models` |
| 7 | قوالب فواتير المبيعات | `/sales-invoice-templates` | `GET /sale/sales-invoice-templates`, `/sale/sales-invoice-template` |
| 8 | ربط الواتساب | `/whatsapp/session/view/defaultsession` | `GET /whats-app/account/status` |
| 9 | من نحن | `/websiteaboutpage/view/editaboutpage` | `GET /web-setting/webSettings?section_type=about_page` / `ceo_message`; `GET /website-section/website_sections?section_type[]=core_values`; `GET /company-milestone/company-milestones?page=1&per_page=50`; `GET /team-member/team-members?page=1&per_page=100` |
| 10 | المميزات | `/websiteadvantages/list` | `GET /advantage/advantages?page&per_page` |
| 11 | التطبيقات (موقع) | `/websiteapplications/list` | `GET /applications-section/applications-section?page&per_page` |
| 12 | الأجهزة | `/websitedevices/list` | `GET /devices/devices?page&per_page` |
| 13 | الباقات | `/websitepackages/list` | `GET /package/packages?page`, `/package/feature-slugs` |
| 14 | مجالات العمل | `/websiteareasofwork/list` | `GET /area-of-work/area_of_works?page&per_page` |
| 15 | المدونة | `/websiteblogs/list` | `GET /blog/blogs?page&per_page`, `/blog-category/blog-categories` |
| 16 | الأسئلة الشائعة | `/faq/list` | `GET /f-a-q/faqs/admin?page` |
| 17 | آراء العملاء | `/testimonial/list` | `GET /testimonial/testimonials?page&per_page` |
| 18 | العلامات التجارية وشركاء النجاح | `/websitePartners/list` | `GET /partner/partners?page&per_page` |
| 19 | الإعدادات العامة | `/websitesettings/list/header` | `GET /web-setting/webSettings?section_type=packages_plans│google_tag│snap_pixel│search_engine_optimizations` |
| 20 | بيانات التواصل | `/websitesettings/list/contacts` | `GET /web-setting/webSettings?section_type=contacts│social` |
| 21 | سياسة الخصوصية والشروط | `/websitesettings/list/privacy` | `GET /web-setting/webSettings?section_type=privacy│terms` |
| 22 | تواصل معنا (الرسائل) | `/websitesupporttickets/list` | `GET /support-ticket/support-tickets?search=&page=1` |
| 23 | النشرة البريدية | `/newsletter/list` | `GET /newsletter/newsletter-subscribers?search=&page&per_page=9` |

## 4. Data contracts (sample keys)

- **user**: `id, name, email, phone, user_type, phone_utility, username, is_super_admin, avatar`
- **tenant**: `id, slug, type, is_active, status{value,label,color,transitionable_states,comment}, version, username, creating_status_utility{value,label,color}, created_at, updated_at, plan, registration_source_label, last_login_at, email, phone, subscription_end_date, subscription_status`
- **feature-toggle**: `id, title, translation, slug, plan, current_app_plan, is_published, subscribed_companies_count, packages[]`
- **coupon**: `id, title, translation, code, usage_limit, max_use_per_person, used_counter, start_date, end_date, discount_type, discount_value, apply_to, applicable_ids, status, deletable`
- **advantage**: `id, slug, title, description, translation{title,description}, icon, points[], created_at`
- **website application**: `id, slug, is_active, title, short_description, description, content, translation, applications_section_image, image, plan{value,label}, price, price_before_discount, tax, total, features[]`
- **device**: `id, slug, is_active, title, description, short_description, content{ar,en}, label, translation, device_image`
- **package**: `packages.data[]`, `currentPackage`, `is_monthly_packages_active`; `feature-slugs[]` `{slug,name,has_limit_options,mobile_restricted}` (35 items)
- **invoice template**: `templates[]` `{id, name, image, is_default}`
- **dashboard cards**: `cards.{free_package_customers,active_subscriptions,total_customers,total_profits}` → `{value, in_period, growth_rate}` + `period{from,to}`
- **breakdown**: `companies_by_status.{active,un_active,pending,no_subscription,total}` → `{count, percentage}`
- **sales trends**: `available_years[]`, `sales_trends[]` `{month, year, total_amount, transactions_count, date, month_name}`
- **inactive users**: `{id, company_name, last_activity_date, subscription_type, period_type_label, subscription_date, amount, currency, status, status_label, tenant_owner_id, tenant_owner_email, tenant_owner_phone}`
- **pagination**: `{current_page, last_page, per_page, total, from, to, data[]}`

## 5. Design tokens (from live computed styles)

- Font: **Cairo** (`Cairo-Medium` first), base 16px, `dir=rtl`, `lang=ar`.
- Theme: primary `#0D52D6`, secondary `#6D788D`, success `#15803D`, error `#CF1F1F`, warning `#B45309`, surface `#FFFFFF`, background `#F1F3F9`, on-surface `#4C4E64`.
- Header: height **60px**, transparent over `#F1F3F9`, no shadow, blurred.
- Sidebar: white, width **260px**, radius **22px**, shadow `0 2px 6px -1px rgba(13,35,90,.08), 0 12px 28px -12px rgba(13,35,90,.18)`.
- Nav item active: bg `#EAF1FE`, text `#0D52D6`, radius 10px. Group caption: 12px, `rgba(76,78,100,.38)`, tracking 0.4px.
- Card: white, radius **18px**, shadow `0 1px 2px rgba(13,35,90,.05)`, padding **20px**.
- Dashboard hero: radius 22px, gradient `135deg #004A2B → #006C35` with radial green highlight, padding `20px 18px 28px`.
- Table header: bg `#F3F5FA`, text `#5F6577`, 12px/500. Buttons are pills (`border-radius: 999px`).
- H1 20px/700, H2 16px/600 `#101828`.

## 5.1 Verified CRUD contracts (extracted from the live production bundle)

All paths below were read from the live `central-dev` admin bundle service modules — none are invented.

| Module | List | Create | Update | Delete | Notes |
|---|---|---|---|---|---|
| Testimonials | `GET /testimonial/testimonials?page&per_page&search` | `POST /testimonial/testimonials` | `PUT /testimonial/testimonials/{id}` | `DELETE /testimonial/testimonials/{id}` | body includes `name,position,comment,rating,order,is_active,translation{...}` + `avatar` (multipart) |
| Partners | `GET /partner/partners?page&per_page` | `POST /partner/partners` | `PUT /partner/partners/{id}` | `DELETE /partner/partners/{id}` | `name,type(partner|trademark),url,order,is_active,translation`, `logo` multipart |
| Newsletter | `GET /newsletter/newsletter-subscribers?page&per_page&search` | — | — | `DELETE /newsletter/newsletter-subscribers/{id}` | read + delete only |
| FAQ | `GET /f-a-q/faqs/admin?page` | `POST /f-a-q/faqs` | `PUT /f-a-q/faqs/{id}` | `DELETE /f-a-q/faqs/{id}` | `question{ar,en}, answer{ar,en}, order, is_active` |
| Invoice templates | `GET /sale/sales-invoice-templates`, `GET /sale/sales-invoice-template` | `POST /sale/sales-invoice-template-previews` (FormData `images[]`,`template_numbers[]`) | `POST /sale/sales-invoice-template` `{default_invoice_template}` | `DELETE /sale/sales-invoice-template-previews/{id}` | active id from `body.sales_invoice_template` |
| Support messages | `GET /support-ticket/support-tickets?search&page` | — | — | `DELETE /support-ticket/support-tickets/{id}` | `name,email,phone,message,created_at` |
| Google Analytics | `GET /google-analytics/{overview,visitors-trend,user-types,top-pages,traffic-sources,countries,devices}?period=<30d\|today\|yesterday\|7d\|14d\|90d\|6m\|12m\|custom>[&from&to when custom][&limit=10]`, `GET /google-analytics/realtime?limit`, `GET /google-analytics/settings` | — | `PUT /google-analytics/settings` | — | realtime body `body.realtime \|\| body` → `{active_visitors, pages[{page,visitors}]}`; settings → `google_analytics_setting{credentials_base64,is_configured}` |
| Web settings | `GET /web-setting/webSettings?section_type=<x>` | `POST /web-setting/webSettings?section_type=<x>` (header/SEO) | `POST ...?_method=patch` (multipart for contacts/social/privacy/terms) | — | sections: `header, about_page, ceo_message, packages_plans, google_tag, snap_pixel, search_engine_optimizations, contacts, social, privacy, terms` |
| Coupons | `GET /coupon/coupon?page&search`, `GET /coupon/coupon/{id}`, `GET /coupon/coupon-beneficiaries?page&search&coupon_id&apply_to`, `GET /coupon/applicable-models` | `POST /coupon/coupon` | `PATCH /coupon/coupon/{id}` | `DELETE /coupon/coupon/{id}` | usage `GET /coupon/coupon/{id}/usages`; `applicable-models` body is an object map `{key:title}` |
| Managers | `GET /user/users?params` | `POST /user/users` | `POST /user/users/{id}?_method=patch` (multipart) | `DELETE /user/users/{id}` | |
| Tenants | `GET /tenancy/tenants?params` | — | `PUT /tenancy/tenants/{id}` | — | `GET /tenancy/tenants-status` for enum labels |
| Features | `GET /feature-toggle/features?params` | `POST /feature-toggle/features` | `PUT /feature-toggle/features/{id}` | `DELETE /feature-toggle/features/{id}` | subscribers `GET /feature-toggle/features/{id}/subscribers`; tenant assign `GET /tenant/{id}/assign-features` |

## 5.2 Verified response shapes (live probes)

- `GET /user/users` → `body.users.data[]` `{id,name,email,phone,user_type,username,is_super_admin,avatar}` + `body.users.paginate`
- `GET /feature-toggle/features` → `body.feature_toggle.data[]` `{id,title,translation,slug,plan,current_app_plan,is_published,subscribed_companies_count,packages[]}`; package `{id,slug,title,description,translation,is_business,is_premium,business_description,price_before_discount,price,price_before_tax,tax,total,period,trial_period_days,trial_period,is_recommended,is_active,order,is_free_trial,package_items[]}`; item `{id,slug,title,limit,translation}`.
- `GET /feature-toggle/features/{id}/subscribers` → paginated subscribers.
- `GET /tenancy/tenants` → `body.tenants.data[]` + `paginate`; `with_tab_counts=1` adds `body.tab_counts {all,new_clients,current_clients,continuing_clients,about_to_expire,previous_clients,pending,no_subscription}`. Tenant fields: `id,slug,type,is_active,status{value,label,color{value,class,hexadecimal},transitionable_states,comment},version,username,creating_status,creating_status_utility,updating_status,updating_status_utility,created_at,updated_at,plan(free|paid|premium),registration_source,registration_source_label,last_login_at,sales_invoices_count,email,phone,is_version_up_to_date,subscription_end_date,subscription_status`.
- `GET /tenancy/tenants/{id}` → `body.tenant`; `PATCH /tenancy/tenants/{id}` `{username,email,phone,status}`.
- `GET /coupon/coupon` → `body.coupons.data[]` `{id,title,translation,code,usage_limit,max_use_per_person,used_counter,usages_count,start_date,end_date,period(1_month|3_months|6_months|1_year),discount_type(percentage|fixed),discount_value,apply_to,applicable_ids,status(bool),deletable}`.
- `GET /coupon/coupon/{id}` → `body.coupon` (single full row, fetched before opening the edit dialog).
- `GET /coupon/applicable-models` → `body.applicable_models` object map `{packages:"الباقات",applications:"التطبيقات",...}` (not an array).
- Coupon save payload (live): `{code,title{ar,en},discount_type,discount_value,usage_limit,max_use_per_person:1,status:bool,apply_to,start_date,end_date}` — `period` and `applicable_ids` are **not** sent.
- Coupon list status is derived (not read): `status∈{0,"inactive"}→غير نشط`; else `end_date` (23:59:59) passed → `منتهي`; else `start_date` future → `قادم`; else `نشط`.
- `GET /coupon/coupon-beneficiaries` (server-side `search`, `coupon_id`, `apply_to`) → `body.beneficiaries.data[]` `{id,status,company{tenant_owner_id,tenant_id,company_name,owner_name,email,phone,status},coupon{id,code,title,discount_type,discount_value,end_date,status},applied_to{type,type_label,id,title},used_at}`; table columns الشركة/كود الخصم/قيمة الخصم/طُبّق على/تاريخ الاستخدام/الحالة.
- `GET /coupon/coupon/{id}/usages` → paginated usages.
- `GET /advantage/advantages` → `body.advantages.data[]` `{id,slug,title,description,translation{title,description},icon,points[],created_at}`.
- `GET /applications-section/applications-section` → `body.applications_section.data[]` `{id,slug{value,label},is_active,title,short_description,description,content,translation,applications_section_image,image,plan{value,label},price,price_before_discount,tax,total,features[]}`.
- `GET /devices/devices` → `body.devices.data[]` `{id,slug,is_active,title,description,short_description{ar,en},content{ar,en},label,translation,device_image}`.
- `GET /package/packages` → `body.packages.data[]` + `body.is_monthly_packages_active`, `body.currentPackage`; `GET /package/feature-slugs` → `body.feature_slugs[]`.
- `GET /area-of-work/area_of_works` → `body.area_of_works.data[]` `{slug,title,description,short_description,content,order,is_active,image,images[]}`.
- `GET /blog/blogs` → `body.blogs.data[]` `{slug,title,short_description,description,content,translation,created_at,image,search_engine_optimizations[],category}`; `/blog-category/blog-categories`.
- `GET /f-a-q/faqs/admin` → `body.faqs.data[]` `{id,question{ar,en},answer{ar,en},order,is_active,created_at,updated_at}`.
- `GET /testimonial/testimonials` → `body.testimonials.data[]` `{id,name,position,comment,rating,order,is_active,avatar,translation{name,position,comment},created_at}`.
- `GET /partner/partners` → `body.partners.data[]` `{id,name,type(partner|trademark),url,order,is_active,logo,translation{name},created_at}`.
- `GET /newsletter/newsletter-subscribers` → `body.newsletter_subscribers.data[]` `{id,email,is_active,created_at}`.
- `GET /support-ticket/support-tickets` → `body.support_tickets.data[]` `{id,name,email,phone,message,created_at}`.
- `GET /web-setting/webSettings?section_type=` → body keyed by section: `contacts{email,phone,whatsapp,address,location{lat,long},lat,long,translation{address}}`, `social{facebook,twitter,instagram,youtube}`, `Privacy{description,sub_description,translation,items[]}`, `terms{items[]{title,description,translation}}`, `google_tag{gtm_id}`.
- `GET /google-analytics/realtime?limit` → `body.realtime || body` `{active_visitors,pages[]{page,visitors}}`; `settings` → `body.google_analytics_setting{is_configured,credentials_base64}`.
- `GET /sale/sales-invoice-templates` → `body.templates[]{id,name,image,is_default}`; `GET /sale/sales-invoice-template` → `body.sales_invoice_template` (active id).

### 5.3 Verified list-filter contract — `GET /tenancy/tenants`

Server-side filters on the companies list (verified live 2026-12-01, default total = 434):

| Query param | Values | Effect |
|---|---|---|
| `search` | string | matches slug/username/phone/email |
| `tab` | `new_clients` \| `about_to_expire` \| `previous_clients` | status tabs (4 / 9 / 191) |
| `plan` | `free` \| `paid` | package tier (154 / 280) |
| `status` | `active` \| `un_active` \| `pending` | subscription status (148 / 191 / 77); `expired`/`inactive` → 400 |
| `with_tab_counts` | `1` | adds `body.tab_counts{all,new_clients,about_to_expire,previous_clients}` |
| `page` | int | paginator (`body.tenants.{data[],paginate}`) |

`tier` / `subscription_status` params are ignored by the backend. The Companies page therefore maps the UI tabs → `tab`, the package dropdown → `plan`, and the status dropdown → `status`, and reads `?tab=` / `?status=` from the URL so dashboard deep-links (e.g. `/companies?tab=about_to_expire`, `/companies?status=pending`) pre-filter on the server.

### 5.4 Company details page contract (7 tabs, from live components)

`/companies/{id}` reproduces the live tenant detail page; tab order and endpoints:

| Tab | Endpoint(s) | Notes |
|---|---|---|
| التطبيقات (apps) | `GET /tenancy/tenant/{id}/assign-features` (list of assigned) | table + per-app subscription modal |
| إضافة تطبيق (add_app) | `GET /feature-toggle/features?page&tenant_owner_id`, `GET /tenancy/tenant/{id}/assign-features?tenant_owner_id` | selectable only when `current_app_plan` exists; `POST .../assign-features {features:[slugs]}` |
| الأمان (security) | `GET /tenancy/tenants/{id}/admin-password-resets/options`, `GET /tenancy/tenants/{id}/factory-resets/options` | admin password reset (OTP to masked WhatsApp/email) + factory reset (poll `factory-resets/{token}` while in_progress) |
| الإعدادات (settings) | `GET /tenancy-setting/{id}/settings` | grouped by `group` (sales→المبيعات, sidebar→القائمة الجانبية, general_permissions→الأذونات العامة) |
| المالك (owner) | `GET /subscription/{id}/subscription` → `tenant_owner{username,email,phone}` | |
| الاشتراكات الحالية (subs) | `GET /subscription/{id}/subscription` | package/duration/price/status |
| تاريخ الاشتراك (history) | `GET /subscription/{id}/subscription_history` | paginated subscription rows |

Shared: `GET /tenancy/tenants/{id}` (bio panel) + `PATCH /tenancy/tenants/{id}` (edit, password-confirmed). `tenant_owner_id` for the app endpoints is derived from `subscription.tenant_owner.id`.

## 6. Implementation status vs reference (verified live 2026-12-01)

All 23 nav routes are wired to the real Central API and were exercised against `central-dev` with the admin account; `npx tsc --noEmit` = 0 and `npx vite build` = success.

- **Auth**: standalone `/auth/login` + `RequireAuth` guard; real `POST /auth/login`, `GET /auth/user`; 401 → clear + redirect.
- **Dashboard** (re-audited against the live app on 2026-12-01 and rebuilt to match): hero has the live period tabs (اليوم/هذا الاسبوع/هذا الشهر/هذه السنة), a `سنة` selector driven by `available_years`, and a `تحديث` refresh that invalidates the queries. Attention tiles now match the live four exactly — `tenants?tab=about_to_expire` (9), `tenants?status=pending` (77), `tenants?status=un_active` (191), and `support-ticket/support-tickets` new-message count (0, last-seen badge). KPI cards use the live semantics (headline = in-period value, subtext = running total): free-plan 0/154, active 0/148, companies 0/434, profits 0 ر.س / 489,333.92 ر.س. Sales widget shows the **current year 2026** (398,540.07 across 10 months) with the same YoY line the live hero shows (**+339.0% مقارنة بنفس الفترة من 2025**), fetched via `sales-trends?year=2026` + `?year=2025`. Latest/inactive/support tables use the live columns; inactive rows expose real contact actions (WhatsApp/call/copy/email from `tenant_owner_phone`/`tenant_owner_email`) and non-functional placeholder buttons were removed. Empty states (e.g. this-month subscriptions) are honest reflections of the API, not mock data.
- **Managers**: real `/user/users` (4 rows) with server pagination.
- **Applications**: real `/feature-toggle/features` (6 features) with packages + subscribers endpoint; addon tab removed (no backend concept).
- **Companies**: 434 real tenants; server-side tab/plan/status/search/pagination (see §5.3); deep-links work; edit via `PATCH /tenancy/tenants/{id}`. **Details page** `/companies/{id}` rebuilt with the live 7 tabs (apps / add-app / security / settings / owner / current-subscription / history) against the real endpoints in §5.4, plus the tenant bio sidebar and password-confirmed edit dialog. All 7 tabs verified live: subscription, history, owner, settings show real data; settings group titles render Arabic (المبيعات / القائمة الجانبية / الأذونات العامة); duration strings like `14 day` are localised (`14 يومًا`).
- **Coupons**: 41 real coupons + 125 beneficiaries + applicable-models + usages. Two tabs (أكواد الخصم / الشركات المستفيدة) matching live; coupons table has the live plus/code/title/value/type/start/end/status/actions columns with delete only when `deletable`; beneficiaries table has الشركة/كود الخصم/قيمة الخصم/طُبّق على/تاريخ الاستخدام/الحالة. Update is `PATCH`; the edit dialog first fetches `GET /coupon/coupon/{id}`; search is server-side on both tabs; add/edit form mirrors the live model (raw discount value, `usage_limit`, applicable-models select, `period` with auto end-date, active/inactive status, code generator).
- **Invoice templates**: 6 real previews (signed S3 URLs), default selection.
- **WhatsApp**: real `/whats-app/account/status`; write actions (settings save, disconnect/reconnect) disabled as unsupported by the current API.
- **Google Analytics** (full live-parity rebuild): 7 overview KPIs with deltas (visitors 802, new 1,560, sessions 993, page views 2,797, avg duration, bounce, engagement), 3-series Apex area trend, user-type donut, traffic channels/sources tabs, top pages (`/pricing/` 1,101/405…), countries with flags (Saudi 528/691…), device/browser/OS tabs (62.8% mobile), realtime pill (60s polling, 3-failure fallback), settings dialog (status متصل, base64 save). Verified AR/EN + LTR/RTL and custom-period (`period=custom&from&to`) against live data.
- **Website content** (general, about, features, apps, devices, packages, domains, blog, contact, faq, reviews, brands, newsletter, contact-info, privacy): all real list/CRUD; FAQ 3, newsletter 6, reviews 6, packages 66, apps/devices/domains/features/blog real rows.
- **Profile**: real admin (`admin@7lpos.com`, مدير النظام) via `/user/users/{id}`.
- **Tests**: obsolete in-memory mock service tests were removed (they asserted the former fake-data contract); verification relies on live end-to-end runs. `button.test.tsx` remains.

### Known limitations / deliberate non-goals
- Write operations that would mutate real tenant data (company edit, admin password reset, factory reset, feature assignment, coupon create/update/delete) are wired to the verified endpoints but were **not** executed against `central-dev` during verification (to avoid destructive/shared-data changes). Read flows for each are verified.
- WhatsApp settings/disconnect remain disabled with an Arabic notice (no verified write endpoint).
- Sales widget defaults to the current year (2026) and always sends an explicit `?year` — note that an unparameterised `sales-trends` call returns empty, so the year must be passed. Year-over-year comparison is computed only when the previous year is present in `available_years`.
- Attention tile #4 ("رسائل تواصل جديدة") uses a last-seen badge (localStorage), so it reads 0 on a fresh session like the live app and counts tickets newer than the last dashboard visit thereafter.
- Website apps/devices image cells fall back to a placeholder glyph when the signed media URL is unavailable.
- Website features "created at" renders the raw ISO timestamp (inconsistent with the date-only formatting used elsewhere).

## 7. Live verification log (2026-12-01)

Exercised in the running dev server against the real API; console free of errors (only Vite/React dev notices). Evidence captured via DOM snapshots + network log:

| Module | Route | Evidence observed |
|---|---|---|
| Dashboard | `/` | Request set now mirrors the live app 1:1 — `cards/sales-trends/subscriptions-breakdown/latest-subscriptions/inactive-users/latest-support-tickets?year=2026&period=…`, `sales-trends?year=2025` (YoY), `tenants?tab=about_to_expire|status=pending|status=un_active`, `support-tickets?page=1` (all `200`). Rendered: attention 9/77/191/0; KPI cards 0/in-period with totals 154·148·434·489,333.92; sales **2026 = 398,540.07, +339.0% vs 2025**. Clicking "هذه السنة" refetched with `period=this_year` and updated in-period KPIs to 82/637/279/398,540.07 ر.س and populated the latest/inactive tables — proving the period filter is live, not static. |
| Dashboard (live cross-check) | `central-dev` | Live hero + tiles + KPI + chart read identically: 9/77/191/0 messages, 154/148/434/489,333.92, sales 2026 398,540.07 +339.0%; inactive row `dart-dev` with WhatsApp/tel/copy/email actions. |
| Companies | `/companies` | `tenancy/tenants?with_tab_counts=1&page=1` `200`; tab counts 434/4/9/191; 434 total; 10 rows page 1/44; real subdomains (mae1177, grok, zid-…); status+plan dropdowns server-side. |
| Company details | `/companies/{id}` | `GET /tenancy/tenants/{id}`, `/subscription/{id}/subscription`, `/subscription/{id}/subscription_history`, `/tenancy-setting/{id}/settings`, `/tenancy/tenant/{id}/assign-features?tenant_owner_id=422`, `/feature-toggle/features?page=1&tenant_owner_id=422`, `/admin-password-resets/options`, `/factory-resets/options` — all `200`. Settings cards render Arabic groups (المبيعات/القائمة الجانبية/الأذونات العامة); add-app renders real feature cards with disabled confirm until selection; security renders masked OTP channels; subscription/history/owner render real rows. |
| Coupons | `/coupons` | 41 coupons / 125 beneficiaries; `GET /coupon/coupon?page=1`, `/coupon/coupon-beneficiaries?page=1`, `/coupon/applicable-models` all `200`; real codes (RT4WD680, AAWJHC6E…), values `${n}%`/`${n} ر.س`, derived statuses نشط/غير نشط/منتهي; page 1/5. Beneficiaries show owner subtext, applied_to (الباقات/الإضافات — title), date+time, status; 13 pages. Server-side search verified: typing `oppp` issued `coupon?search=oppp` and `coupon-beneficiaries?search=oppp` (both `200`). Edit opens `GET /coupon/coupon/74` (`200`) and prefills code/titles/raw discount/usage_limit/applicable select (`الباقات/التطبيقات/الإضافات`)/dates/period/status; view dialog renders all 8 live fields. |
| Analytics | `/analytics` | Real top-pages, countries, user-types, 30-pt trend, settings connected. |
| Managers / Applications / Invoice templates / WhatsApp / Website content / Profile | all | Real list + pagination/CRUD as listed in §6. |

Build gates: `npx tsc --noEmit` → 0 diagnostics; `npx vite build` → success (all route chunks emitted).

> Visual pixel-diff vs the reference screenshots could not be captured this run: the in-app browser surface reports `visibilityState=hidden`, so `take_screenshot` is unavailable. Structural (DOM) comparison was used instead; this is a tooling limitation, not a code defect.

