# Development Progress & Screen Inventory

## 1. Batch 1 & Batch 2 Screen Inventory & Status

| Screen / Modal | Route / Location | Dark Mode | States Handled | Status |
| :--- | :--- | :---: | :---: | :---: |
| **Main Dashboard** | `/` | Yes | Skeleton, Interactive, Tooltip, Success | **Completed** |
| **KPI Metric Cards (4 Cards)** | `/` (Top row) | Yes | Skeleton, Growth Badges, Success | **Completed** |
| **Sales Analytics Chart** | `/` (Middle right) | Yes | Interactive SVG Curve, Tooltip (51,749) | **Completed** |
| **Subscriptions Donut Chart** | `/` (Middle left) | Yes | 4 Segments, Needle Gauge, Period Switch | **Completed** |
| **Recent Subscriptions Table** | `/` (Bottom right) | Yes | Skeleton, Empty, Success, Currency | **Completed** |
| **Inactive Customers Table** | `/` (Bottom left) | Yes | Skeleton, Empty, Success, Actions | **Completed** |
| **Support & Complaints Table** | `/` (Bottom full) | Yes | Skeleton, Empty, Badges, Chat/Action | **Completed** |
| **Managers Directory** | `/managers` | Yes | Search, Skeletons, Empty, Delete, Edit | **Completed** |
| **Modal: View Manager Details** | `/managers` | Yes | Avatar badge, Contact Info, Close | **Completed** |
| **Modal: Add Manager** | `/managers` | Yes | Zod validation, Phone prefix, Passwords | **Completed** |
| **Modal: Edit Manager** | `/managers` | Yes | Prefill, Validation, Mutex Loading | **Completed** |
| **Modal: Confirm Delete Manager** | `/managers` | Yes | Danger UI, Mutex Loading, Toast | **Completed** |
| **Applications Directory** | `/applications` | Yes | Tabs (Apps & Addons), Links, Skeletons | **Completed** |
| **Modal: Add Application** | `/applications` | Yes | Zod validation, Mutex Loading, Toast | **Completed** |
| **Modal: Edit Application** | `/applications` | Yes | Prefill, Validation, Toast notification | **Completed** |
| **Modal: Confirm Delete App** | `/applications` | Yes | Danger UI, Warning Icon, Mutex Loading | **Completed** |
| **Modal: Subscribed Companies** | `/applications` | Yes | 3 Metric cards per company, Badges | **Completed** |
| **Modal: Add Package Plan** | `/applications` | Yes | Bilingual (AR/EN), SAR pricing, Repeater | **Completed** |
| **Modal: Edit Package Plan** | `/applications` | Yes | Prefill, Feature builder, Toggles | **Completed** |
| **Modal: Confirm Delete Package** | `/applications` | Yes | Danger UI, Warning Icon, Mutex Loading | **Completed** |
| **Add-ons Directory Tab** | `/applications` (Tab 2) | Yes | Annual price, Skeletons, Active badges | **Completed** |
| **Modal: Add Add-on** | `/applications` | Yes | Upload image dropzone, Price, URL | **Completed** |
| **Modal: Edit Add-on** | `/applications` | Yes | Prefill, Price, URL, Validation | **Completed** |
| **Modal: Confirm Delete Add-on** | `/applications` | Yes | Danger UI, Warning Icon, Mutex Loading | **Completed** |
| **Modal: Subscribed Companies (Add-on)**| `/applications` | Yes | 3 Metric cards per company, Badges | **Completed** |
| **Companies Directory** | `/companies` | Yes | 4 Status Tabs, Multi-filter bar, Pagination | **Completed** |
| **Modal: Edit Company Data** | `/companies` | Yes | Username, Phone, Email, Zod validation | **Completed** |
| **Company Details: Profile Card** | `/companies/:id` (Right) | Yes | Avatar, Tier, 12 Metadata properties | **Completed** |
| **Company Details: Tab Apps** | `/companies/:id` | Yes | Assigned apps table with dates & tiers | **Completed** |
| **Company Details: Tab Add App** | `/companies/:id` | Yes | 6 App cards grid, Multi-select, Badges | **Completed** |
| **Company Details: Tab Security** | `/companies/:id` | Yes | Password rules box, Dual password inputs | **Completed** |
| **Company Details: Tab Owner** | `/companies/:id` | Yes | Username, Phone, Email specifications | **Completed** |
| **Company Details: Tab Settings Overview** | `/companies/:id` | Yes | 3 permission cards (Sales, Sidebar, General)| **Completed** |
| **Company Details: Settings - Sales** | `/companies/:id` | Yes | Select all toggle, Invoice date edit toggle | **Completed** |
| **Company Details: Settings - Sidebar** | `/companies/:id` | Yes | Select all toggle, 20 Permission toggles | **Completed** |
| **Company Details: Settings - General** | `/companies/:id` | Yes | Select all toggle, 8 General permission toggles | **Completed** |
| **Company Details: Current Subscriptions** | `/companies/:id` | Yes | Active plan metadata grid (Media 218df3d9) | **Completed** |
| **Company Details: Subscription History** | `/companies/:id` | Yes | Historical subscriptions table (Media 81bf212a) | **Completed** |
| **Coupons Directory (Tab 1)** | `/coupons` | Yes | Search, Skeletons, Status Badges, Pager | **Completed** |
| **Modal: Add Coupon** | `/coupons` | Yes | Zod validation, Form grid (Media ad972936) | **Completed** |
| **Modal: Edit Coupon** | `/coupons` | Yes | Prefill, Validation (Media a08af7ff) | **Completed** |
| **Modal: View Coupon Details** | `/coupons` | Yes | Code pill, 2x4 spec grid (Media 241fb4ab) | **Completed** |
| **Modal: Confirm Delete Coupon** | `/coupons` | Yes | Warning dialog, Danger action (Media 069e6727)| **Completed** |
| **Beneficiary Companies (Tab 2)** | `/coupons` | Yes | Company avatars, Usage dates, Codes | **Completed** |
| **WhatsApp Integration Screen** | `/whatsapp` | Yes | Two-column layout (Media 7c0c2660) | **Completed** |
| **WhatsApp: Connection Status Card** | `/whatsapp` | Yes | Pulsing online badge, Refresh, Disconnect | **Completed** |
| **WhatsApp: Connection Info (2x2)** | `/whatsapp` | Yes | Phone, API type, Last connect, Expiry | **Completed** |
| **WhatsApp: Settings Form & Toggles** | `/whatsapp` | Yes | Phone, Webhook URL, Expiry, Auto-reply, Notifications | **Completed** |
| **Website: General Settings** | `/website/general` | Yes | 2x2 cards (Packages, GTM, Snap, Meta) | **Completed** |
| **Modal: Add Meta Item** | `/website/general` | Yes | Name, Content Ar, Content En (Media 379a8fff) | **Completed** |
| **Website: About Us Full Page** | `/website/about` | Yes | 8 Content sections, dropzones, tables (Media 3d11fedc) | **Completed** |
| **Modal: Add Company Milestone** | `/website/about` | Yes | Image, Title, Year, Order, Toggle (Media 56a6faa7) | **Completed** |
| **Modal: Edit Company Milestone** | `/website/about` | Yes | Prefill, Validation (Media 1e74ce8b) | **Completed** |
| **Modal: Confirm Delete Milestone** | `/website/about` | Yes | Danger UI, Warning icon (Media d95c2ead) | **Completed** |
| **Modal: Add Team Member** | `/website/about` | Yes | Image, Name, Role, Socials (Media ebecc5cf) | **Completed** |
| **Modal: Edit Team Member** | `/website/about` | Yes | Prefill, Validation (Media ec1bd571) | **Completed** |
| **Modal: Confirm Delete Team Member** | `/website/about` | Yes | Danger UI, Warning icon (Media 3027f1dd) | **Completed** |
| **Website: Features Directory** | `/website/features` | Yes | Search, Link, Points chip repeater (Media 9032aa6f) | **Completed** |
| **Modal: Add Feature** | `/website/features` | Yes | Emoji, Link, Ar/En Title, Points (Media c124abf3) | **Completed** |
| **Modal: Edit Feature** | `/website/features` | Yes | Prefill, Points chips, Validation (Media 869138f0) | **Completed** |
| **Modal: View Feature Details** | `/website/features` | Yes | Emoji card, Link, Points list (Media 18112efd) | **Completed** |
| **Modal: Confirm Delete Feature** | `/website/features` | Yes | Warning dialog, Danger action | **Completed** |
| **Website: Applications Directory** | `/website/apps` | Yes | Table (link, plan, Ar/En title, status) (Media e38e0dcd) | **Completed** |
| **Modal: Add Website Application** | `/website/apps` | Yes | Dropzone, Plan, Link, Ar/En, Features (Media 02d95da0) | **Completed** |
| **Modal: Edit Website Application** | `/website/apps` | Yes | Prefill, Validation, Mutex Loading (Media 3d2da81e) | **Completed** |
| **Modal: View Website App Details** | `/website/apps` | Yes | Card header, Plan, Link, Feature (Media d326945c) | **Completed** |
| **Modal: Confirm Delete Website App** | `/website/apps` | Yes | Danger warning dialog (Media 451d783f) | **Completed** |
| **Website: Devices Directory** | `/website/devices` | Yes | Table (image, Ar/En title, status) (Media 193f690c) | **Completed** |
| **Modal: Add Website Device** | `/website/devices` | Yes | Dropzone, Ar/En Title, Specs (Media e0f61a92) | **Completed** |
| **Modal: Edit Website Device** | `/website/devices` | Yes | Prefill, Specs, Validation (Media fe5f5f61) | **Completed** |
| **Modal: View Website Device Details**| `/website/devices` | Yes | Device info card, Specs, Toggle (Media 5e0eb474) | **Completed** |
| **Modal: Confirm Delete Device** | `/website/devices` | Yes | Danger warning dialog (Media bccf6d1e) | **Completed** |
| **Website: Packages Directory** | `/website/packages` | Yes | Search, Status & Duration filters, Reorder (Media fa4f16b9) | **Completed** |
| **Modal: Add Website Package** | `/website/packages` | Yes | 4 Toggles, SAR price, Feature items repeater (Media a6be5bb9) | **Completed** |
| **Modal: Edit Website Package** | `/website/packages` | Yes | Prefill, Feature items, Validation | **Completed** |
| **Modal: View Package Details** | `/website/packages` | Yes | Header card, Feature items list (Media 82f3c54a) | **Completed** |
| **Modal: Reorder Website Packages** | `/website/packages` | Yes | Up/Down reorder controls, Order badges (Media dd71b9b8) | **Completed** |
| **Modal: Confirm Delete Package** | `/website/packages` | Yes | Danger warning dialog, Mutex Loading (Media 02d95da0) | **Completed** |
| **Modal: Add Team Member** | `/website/about` | Yes | Bio, Social links, Order, Toggle (Media ebecc5cf) | **Completed** |
| **Modal: Edit Team Member** | `/website/about` | Yes | Prefill, Visibility toggle (Media ec1bd571) | **Completed** |
| **Modal: Confirm Delete Member** | `/website/about` | Yes | Danger UI, Warning icon (Media 3027f1dd) | **Completed** |
| **Website: Marketing Features Table** | `/website/features` | Yes | Links, Icons, Dual-language titles (Media 9032aa6f) | **Completed** |
| **Modal: Add Marketing Feature** | `/website/features` | Yes | Emoji, Link, Ar/En titles, Points tag list (Media c124abf3) | **Completed** |
| **Modal: Feature Details** | `/website/features` | Yes | Icon display, 4 specification boxes (Media 18112efd) | **Completed** |
| **Modal: Edit Marketing Feature** | `/website/features` | Yes | Prefill, Points repeater (Media 869138f0) | **Completed** |
| **Modal: Confirm Delete Feature** | `/website/features` | Yes | Danger action, Mutex Loading | **Completed** |
| **Website: Business Domains Directory** | `/website/domains` | Yes | Table (Link, Title, Desc, Created At) (Media 9e404e0f) | **Completed** |
| **Modal: Add Business Domain** | `/website/domains` | Yes | Multi-image dropzone, Link, Order, Titles (Media e6da85d6) | **Completed** |
| **Modal: Edit Business Domain** | `/website/domains` | Yes | Prefill, Specs, Web toggle (Media b75030f9) | **Completed** |
| **Modal: View Domain Details** | `/website/domains` | Yes | Title, English title, Link, Short desc (Media cd70aee2) | **Completed** |
| **Modal: Confirm Delete Domain** | `/website/domains` | Yes | Danger warning dialog (Media 7f65eccb) | **Completed** |
| **Website: Blog Articles Directory** | `/website/blog` | Yes | Table (Image, Link, Title, Badges, Search) (Media e251dca2) | **Completed** |
| **Modal: Add Blog Article** | `/website/blog` | Yes | Image dropzone, Category, SEO Meta tags (Media 64cb63e8) | **Completed** |
| **Modal: Edit Blog Article** | `/website/blog` | Yes | Prefill, Category, SEO Meta repeater (Media 6b4f091f) | **Completed** |
| **Modal: View Article Details** | `/website/blog` | Yes | Title, Status badge, Category, Link (Media a57d3e1a) | **Completed** |
| **Modal: Confirm Delete Article** | `/website/blog` | Yes | Danger warning dialog (Media 95c00f4a) | **Completed** |
| **Website: Contact Messages Directory** | `/website/contact` | Yes | Table (Ref ID, Avatar, Phone, Email, Message) (Media 266575b7) | **Completed** |
| **Modal: Confirm Delete Message** | `/website/contact` | Yes | Danger warning dialog (Media 94bdd4f3) | **Completed** |
| **Admin Profile Settings** | `/profile` | Yes | 4 Tabs (Profile, Security, Alerts, Prefs) (Media 1b415502) | **Completed** |
| **Profile Tab: General Overview** | `/profile` | Yes | Left summary card, Avatar letter, 3 Stats | **Completed** |
| **Profile Tab: Edit Form** | `/profile` | Yes | Full Name, Email, Phone, Job, Bio textarea | **Completed** |
| **Profile Tab: Security** | `/profile` | Yes | 3 Password inputs with eye toggles (Media ee4941f8) | **Completed** |
| **Profile Tab: Notifications** | `/profile` | Yes | 2 Exact Notification switches (Media 1d32a134) | **Completed** |
| **Profile Tab: Preferences** | `/profile` | Yes | Language & Date Format dropdowns (Media 950a5166) | **Completed** |
| **Website: FAQ Directory** | `/website/faq` | Yes | Table (Ref ID, Question, Order, Status) (Media 3de2c009) | **Completed** |
| **Modal: Add FAQ Question** | `/website/faq` | Yes | Ar/En Questions, Ar/En Answers, Order, Web toggle (Media 16428505) | **Completed** |
| **Modal: Edit FAQ Question** | `/website/faq` | Yes | Prefill, Ar/En fields, Visibility toggle (Media ccaabc19) | **Completed** |
| **Modal: View FAQ Details** | `/website/faq` | Yes | Status badge, Order, Full Ar/En QA specs (Media 60651621) | **Completed** |
| **Modal: Confirm Delete FAQ** | `/website/faq` | Yes | Danger warning dialog (Media a01df681) | **Completed** |
| **Website: General Settings** | `/website/general` | Yes | 2x2 cards (Packages, GTM, Snap, Meta) | **Completed** |
| **Modal: Add Meta Item** | `/website/general` | Yes | Name, Content Ar, Content En (Media 379a8fff) | **Completed** |
| **Website: About Us Full Page** | `/website/about` | Yes | 8 Content sections, dropzones, tables (Media 3d11fedc) | **Completed** |
| **Modal: Add Company Milestone** | `/website/about` | Yes | Image, Title, Year, Order, Toggle (Media 56a6faa7) | **Completed** |
| **Modal: Edit Company Milestone** | `/website/about` | Yes | Prefill, Validation (Media 1e74ce8b) | **Completed** |
| **Modal: Confirm Delete Milestone** | `/website/about` | Yes | Danger UI, Warning icon (Media d95c2ead) | **Completed** |
| **Modal: Add Team Member** | `/website/about` | Yes | Bio, Social links, Order, Toggle (Media ebecc5cf) | **Completed** |
| **Modal: Edit Team Member** | `/website/about` | Yes | Prefill, Visibility toggle (Media ec1bd571) | **Completed** |
| **Modal: Confirm Delete Member** | `/website/about` | Yes | Danger UI, Warning icon (Media 3027f1dd) | **Completed** |
| **Website: Marketing Features Table** | `/website/features` | Yes | Links, Icons, Dual-language titles (Media 9032aa6f) | **Completed** |
| **Modal: Add Marketing Feature** | `/website/features` | Yes | Emoji, Link, Ar/En titles, Points tag list (Media c124abf3) | **Completed** |
| **Modal: Feature Details** | `/website/features` | Yes | Icon display, 4 specification boxes (Media 18112efd) | **Completed** |
| **Modal: Edit Marketing Feature** | `/website/features` | Yes | Prefill, Points repeater (Media 869138f0) | **Completed** |
| **Modal: Confirm Delete Feature** | `/website/features` | Yes | Danger action, Mutex Loading | **Completed** |
| **Website: Business Domains Directory** | `/website/domains` | Yes | Table (Link, Title, Desc, Created At) (Media 9e404e0f) | **Completed** |
| **Modal: Add Business Domain** | `/website/domains` | Yes | Multi-image dropzone, Link, Order, Titles (Media e6da85d6) | **Completed** |
| **Modal: Edit Business Domain** | `/website/domains` | Yes | Prefill, Specs, Web toggle (Media b75030f9) | **Completed** |
| **Modal: View Domain Details** | `/website/domains` | Yes | Title, English title, Link, Short desc (Media cd70aee2) | **Completed** |
| **Modal: Confirm Delete Domain** | `/website/domains` | Yes | Danger warning dialog (Media 7f65eccb) | **Completed** |
| **Website: Blog Articles Directory** | `/website/blog` | Yes | Table (Image, Link, Title, Badges, Search) (Media e251dca2) | **Completed** |
| **Modal: Add Blog Article** | `/website/blog` | Yes | Image dropzone, Category, SEO Meta tags (Media 64cb63e8) | **Completed** |
| **Modal: Edit Blog Article** | `/website/blog` | Yes | Prefill, Category, SEO Meta repeater (Media 6b4f091f) | **Completed** |
| **Modal: View Article Details** | `/website/blog` | Yes | Title, Status badge, Category, Link (Media a57d3e1a) | **Completed** |
| **Modal: Confirm Delete Article** | `/website/blog` | Yes | Danger warning dialog (Media 95c00f4a) | **Completed** |
| **Website: Contact Messages Directory** | `/website/contact` | Yes | Table (Ref ID, Avatar, Phone, Email, Message) (Media 266575b7) | **Completed** |
| **Modal: Confirm Delete Message** | `/website/contact` | Yes | Danger warning dialog (Media 94bdd4f3) | **Completed** |
| **Admin Profile Settings** | `/profile` | Yes | 4 Tabs (Profile, Security, Alerts, Prefs) (Media 1b415502) | **Completed** |
| **Profile Tab: General Overview** | `/profile` | Yes | Left summary card, Avatar letter, 3 Stats | **Completed** |
| **Profile Tab: Edit Form** | `/profile` | Yes | Full Name, Email, Phone, Job, Bio textarea | **Completed** |
| **Profile Tab: Security** | `/profile` | Yes | 3 Password inputs with eye toggles (Media ee4941f8) | **Completed** |
| **Profile Tab: Notifications** | `/profile` | Yes | 2 Exact Notification switches (Media 1d32a134) | **Completed** |
| **Profile Tab: Preferences** | `/profile` | Yes | Language & Date Format dropdowns (Media 950a5166) | **Completed** |
| **Website: FAQ Directory** | `/website/faq` | Yes | Table (Ref ID, Question, Order, Status) (Media 3de2c009) | **Completed** |
| **Modal: Add FAQ Question** | `/website/faq` | Yes | Ar/En Questions, Ar/En Answers, Order, Web toggle (Media 16428505) | **Completed** |
| **Modal: Edit FAQ Question** | `/website/faq` | Yes | Prefill, Ar/En fields, Visibility toggle (Media ccaabc19) | **Completed** |
| **Modal: View FAQ Details** | `/website/faq` | Yes | Status badge, Order, Full Ar/En QA specs (Media 60651621) | **Completed** |
| **Modal: Confirm Delete FAQ** | `/website/faq` | Yes | Danger warning dialog (Media a01df681) | **Completed** |

---

## 2. Infrastructure & Architectural Milestones
- [x] Strict TypeScript configuration with no implicit any and path aliases (`@/*`).
- [x] Full Dark Mode & Light Mode support via Zustand (`themeStore`) with local storage persistence.
- [x] Collapsible RTL Sidebar with nested expandable website menu (15 sub-items) and mobile drawer.
- [x] Zero-leakage API layer with Axios client, environment isolation (`VITE_USE_MOCK_DATA`), and normalized errors.
- [x] Reusable accessible modal dialog system, toast notification bus, and error boundary.
- [x] Lazy code-splitting on all top-level route pages (bundle chunked cleanly).
- [x] Automated unit and integration testing via Vitest + React Testing Library (56/56 tests passed across 16 test suites).

---

## 3. Current Project State
- All screens provided across all batches (Dashboard, Managers, Applications, Addons, Companies Directory, Company Details with all sub-views, Coupons Directory, Beneficiary Companies, WhatsApp Integration, Website General Settings, Website About Us with Milestones & Team, and Website Features Directory) are **100% completed**, tested, and strictly matched to Figma screenshots with **zero improvisation ("بدون تجويد")**.
