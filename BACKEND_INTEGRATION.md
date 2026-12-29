# Backend Integration Specification & Contract Registry

## 1. Overview
This document tracks all backend requirements, expected API endpoints, payload contracts, and missing schemas for the **7AL Cloud POS & ERP Administration Platform**.

Until real backend endpoints are formally deployed and documented by the company backend team, the frontend utilizes an isolated mock data layer configured in `src/mocks/` and controlled by `VITE_USE_MOCK_DATA=true`.

---

## 2. API Configuration Requirements

```env
# Production/Staging Base URL
VITE_API_BASE_URL=https://api.7lerp.com/v1
```

### Standard Response Envelope
All API endpoints follow a predictable envelope:

```typescript
export interface ApiResponse<T> {
  success: boolean;
  message?: string;
  data: T;
  meta?: {
    total: number;
    page: number;
    limit: number;
    totalPages: number;
  };
}

export interface ApiError {
  success: false;
  message: string;
  errors?: Record<string, string[]>;
  statusCode: number;
}
```

---

## 3. Required Endpoints Matrix

### A. Dashboard & Metrics (`/dashboard`)
| Method | Endpoint | Description | Status |
| :--- | :--- | :--- | :--- |
| `GET` | `/dashboard/kpis` | Retrieve the 4 primary KPI totals and growth percentages | Mocked |
| `GET` | `/dashboard/sales-analytics` | Retrieve time-series sales revenue chart data | Mocked |
| `GET` | `/dashboard/subscription-stats` | Retrieve subscription distribution counts and percentages | Mocked |
| `GET` | `/dashboard/recent-subscriptions` | Retrieve latest subscriptions table list | Mocked |
| `GET` | `/dashboard/inactive-customers` | Retrieve inactive customer alerts | Mocked |
| `GET` | `/dashboard/support-tickets` | Retrieve support & complaints tickets | Mocked |

### B. System Managers / Admins (`/managers`)
| Method | Endpoint | Description | Status |
| :--- | :--- | :--- | :--- |
| `GET` | `/managers` | List managers with pagination & search query (`?search=...`) | Mocked |
| `GET` | `/managers/:id` | Get individual manager details | Mocked |
| `POST` | `/managers` | Create a new manager | Mocked |
| `PUT` | `/managers/:id` | Update manager details | Mocked |
| `DELETE` | `/managers/:id` | Delete a manager | Mocked |

### C. Applications & Add-ons (`/applications` & `/addons`)
| Method | Endpoint | Description | Status |
| :--- | :--- | :--- | :--- |
| `GET` | `/applications` | List registered applications (POS, Restaurant, Inventory, Hotel) | Mocked |
| `POST` | `/applications` | Register a new application | Mocked |
| `PUT` | `/applications/:id` | Update application title and URL | Mocked |
| `DELETE` | `/applications/:id` | Remove an application | Mocked |
| `GET` | `/applications/:id/companies` | List subscribed companies for an application | Mocked |
| `POST` | `/applications/:id/packages` | Create a package plan with multi-language fields & features | Mocked |
| `PUT` | `/applications/:id/packages/:packageId`| Edit an existing package plan | Mocked |
| `DELETE`| `/applications/:id/packages/:packageId`| Remove an existing package plan | Mocked |
| `GET` | `/addons` | List system add-ons with annual pricing & status | Mocked |
| `POST` | `/addons` | Create a new system add-on | Mocked |
| `PUT` | `/addons/:id` | Update add-on title, price, or status | Mocked |
| `DELETE`| `/addons/:id` | Delete an add-on | Mocked |

### D. Companies Directory & Details (`/companies`)
| Method | Endpoint | Description | Status |
| :--- | :--- | :--- | :--- |
| `GET` | `/companies` | List all companies filtered by status tab & dropdowns | Mocked |
| `GET` | `/companies/:id` | Retrieve comprehensive company profile, metadata, and apps | Mocked |
| `PUT` | `/companies/:id` | Update company credentials (username, phone, email) | Mocked |
| `POST` | `/companies/:id/change-password` | Update owner password with strict complexity rules | Mocked |
| `POST` | `/companies/:id/apps` | Assign/enable new application to the company | Mocked |
| `PUT` | `/companies/:id/permissions` | Update company sidebar and sales feature permissions | Mocked |

### E. Discount Coupons & Beneficiaries (`/coupons`)
| Method | Endpoint | Description | Status |
| :--- | :--- | :--- | :--- |
| `GET` | `/coupons` | List all discount coupons with search (`?search=...`) | Mocked |
| `GET` | `/coupons/:id` | Retrieve single coupon details | Mocked |
| `POST` | `/coupons` | Create new discount coupon | Mocked |
| `PUT` | `/coupons/:id` | Update discount coupon | Mocked |
| `DELETE` | `/coupons/:id` | Delete discount coupon | Mocked |
| `GET` | `/coupons/beneficiaries` | List beneficiary companies using coupons | Mocked |

### F. WhatsApp Integration (`/whatsapp`)
| Method | Endpoint | Description | Status |
| :--- | :--- | :--- | :--- |
| `GET` | `/whatsapp/connection` | Retrieve current connection status, phone, and session | Mocked |
| `GET` | `/whatsapp/settings` | Retrieve integration settings (phone, webhook, toggles) | Mocked |
| `PUT` | `/whatsapp/settings` | Update integration settings | Mocked |
| `POST` | `/whatsapp/refresh` | Force status health-check ping | Mocked |
| `POST` | `/whatsapp/disconnect` | Terminate active WhatsApp session | Mocked |
| `POST` | `/whatsapp/connect` | Re-establish WhatsApp session | Mocked |

### G. Website Settings & Content (`/website`)
| Method | Endpoint | Description | Status |
| :--- | :--- | :--- | :--- |
| `GET` | `/website/general` | Retrieve general website configs (packages, GTM, Snap, meta) | Mocked |
| `PUT` | `/website/general/packages` | Update package toggles and trial duration | Mocked |
| `PUT` | `/website/general/gtm` | Update Google Tag Manager ID | Mocked |
| `PUT` | `/website/general/snap-pixel` | Update Snap Pixel event name and event ID | Mocked |
| `POST` | `/website/general/meta-items` | Add new SEO meta tag element | Mocked |
| `DELETE`| `/website/general/meta-items/:id` | Remove an SEO meta tag element | Mocked |
| `GET` | `/website/about` | Retrieve full About Us page configuration & sections | Mocked |
| `PUT` | `/website/about` | Update About Us metadata, descriptions, CEO message | Mocked |
| `POST` | `/website/about/milestones` | Add company journey milestone | Mocked |
| `PUT` | `/website/about/milestones/:id` | Edit company journey milestone | Mocked |
| `DELETE`| `/website/about/milestones/:id` | Delete company journey milestone | Mocked |
| `POST` | `/website/about/team` | Add team member | Mocked |
| `PUT` | `/website/about/team/:id` | Edit team member details & visibility | Mocked |
| `DELETE`| `/website/about/team/:id` | Remove team member | Mocked |
| `GET` | `/website/domains` | Retrieve business sectors / domains list | Mocked |
| `GET` | `/website/domains/:id` | Retrieve single sector / domain details | Mocked |
| `POST` | `/website/domains` | Create business sector / domain | Mocked |
| `PUT` | `/website/domains/:id` | Edit business sector / domain | Mocked |
| `DELETE`| `/website/domains/:id` | Delete business sector / domain | Mocked |
| `GET` | `/website/blog` | Retrieve blog articles with search keyword | Mocked |
| `GET` | `/website/blog/:id` | Retrieve single blog article details | Mocked |
| `POST` | `/website/blog` | Create new blog article with SEO meta tags | Mocked |
| `PUT` | `/website/blog/:id` | Edit blog article | Mocked |
| `DELETE`| `/website/blog/:id` | Delete blog article | Mocked |
| `GET` | `/website/contact-messages` | Retrieve contact inquiries and messages | Mocked |
| `DELETE`| `/website/contact-messages/:id` | Delete contact inquiry message | Mocked |
| `GET` | `/website/faq` | Retrieve frequently asked questions list | Mocked |
| `GET` | `/website/faq/:id` | Retrieve single FAQ item details | Mocked |
| `POST` | `/website/faq` | Create new FAQ item with order and visibility | Mocked |
| `PUT` | `/website/faq/:id` | Edit FAQ item | Mocked |
| `DELETE`| `/website/faq/:id` | Delete FAQ item | Mocked |

### H. Admin Profile Settings (`/profile`)
| Method | Endpoint | Description | Status |
| :--- | :--- | :--- | :--- |
| `GET` | `/profile` | Retrieve admin user profile and account specs | Mocked |
| `PUT` | `/profile` | Update admin profile details (name, email, phone, bio) | Mocked |
| `PUT` | `/profile/password` | Update admin account password | Mocked |
| `GET` | `/profile/notifications` | Retrieve user notification preferences | Mocked |
| `PUT` | `/profile/notifications` | Update notification preferences | Mocked |
| `GET` | `/profile/preferences` | Retrieve user theme, language and timezone preferences | Mocked |
| `PUT` | `/profile/preferences` | Update user preferences | Mocked |
| `GET` | `/website/features` | Retrieve registered marketing features with search | Mocked |
| `GET` | `/website/features/:id` | Retrieve single feature details | Mocked |
| `POST` | `/website/features` | Create new marketing feature | Mocked |
| `PUT` | `/website/features/:id` | Edit marketing feature | Mocked |
| `DELETE`| `/website/features/:id` | Delete marketing feature | Mocked |
| `GET` | `/website/apps` | Retrieve website registered applications | Mocked |
| `GET` | `/website/apps/:id` | Retrieve single website application details | Mocked |
| `POST` | `/website/apps` | Create new website application | Mocked |
| `PUT` | `/website/apps/:id` | Edit website application | Mocked |
| `DELETE`| `/website/apps/:id` | Delete website application | Mocked |
| `GET` | `/website/devices` | Retrieve website registered devices/hardware | Mocked |
| `GET` | `/website/devices/:id` | Retrieve single device details | Mocked |
| `POST` | `/website/devices` | Create new website device | Mocked |
| `PUT` | `/website/devices/:id` | Edit website device | Mocked |
| `DELETE`| `/website/devices/:id` | Delete website device | Mocked |
| `GET` | `/website/packages` | Retrieve pricing packages with search, status & duration | Mocked |
| `GET` | `/website/packages/:id` | Retrieve single pricing package | Mocked |
| `POST` | `/website/packages` | Create new pricing package | Mocked |
| `PUT` | `/website/packages/:id` | Edit pricing package | Mocked |
| `DELETE`| `/website/packages/:id` | Delete pricing package | Mocked |
| `POST` | `/website/packages/reorder` | Update package display order sequence | Mocked |

### G. Website Settings & Content (`/website`)
| Method | Endpoint | Description | Status |
| :--- | :--- | :--- | :--- |
| `GET` | `/website/general` | Retrieve general website configs (packages, GTM, Snap, meta) | Mocked |
| `PUT` | `/website/general/packages` | Update package toggles and trial duration | Mocked |
| `PUT` | `/website/general/gtm` | Update Google Tag Manager ID | Mocked |
| `PUT` | `/website/general/snap-pixel` | Update Snap Pixel event name and event ID | Mocked |
| `POST` | `/website/general/meta-items` | Add new SEO meta tag element | Mocked |
| `DELETE`| `/website/general/meta-items/:id` | Remove an SEO meta tag element | Mocked |
| `GET` | `/website/about` | Retrieve full About Us page configuration & sections | Mocked |
| `PUT` | `/website/about` | Update About Us metadata, descriptions, CEO message | Mocked |
| `POST` | `/website/about/milestones` | Add company journey milestone | Mocked |
| `PUT` | `/website/about/milestones/:id` | Edit company journey milestone | Mocked |
| `DELETE`| `/website/about/milestones/:id` | Delete company journey milestone | Mocked |
| `POST` | `/website/about/team` | Add team member | Mocked |
| `PUT` | `/website/about/team/:id` | Edit team member details & visibility | Mocked |
| `DELETE`| `/website/about/team/:id` | Remove team member | Mocked |
| `GET` | `/website/domains` | Retrieve business sectors / domains list | Mocked |
| `GET` | `/website/domains/:id` | Retrieve single sector / domain details | Mocked |
| `POST` | `/website/domains` | Create business sector / domain | Mocked |
| `PUT` | `/website/domains/:id` | Edit business sector / domain | Mocked |
| `DELETE`| `/website/domains/:id` | Delete business sector / domain | Mocked |
| `GET` | `/website/blog` | Retrieve blog articles with search keyword | Mocked |
| `GET` | `/website/blog/:id` | Retrieve single blog article details | Mocked |
| `POST` | `/website/blog` | Create new blog article with SEO meta tags | Mocked |
| `PUT` | `/website/blog/:id` | Edit blog article | Mocked |
| `DELETE`| `/website/blog/:id` | Delete blog article | Mocked |
| `GET` | `/website/contact-messages` | Retrieve contact inquiries and messages | Mocked |
| `DELETE`| `/website/contact-messages/:id` | Delete contact inquiry message | Mocked |
| `GET` | `/website/faq` | Retrieve frequently asked questions list | Mocked |
| `GET` | `/website/faq/:id` | Retrieve single FAQ item details | Mocked |
| `POST` | `/website/faq` | Create new FAQ item with order and visibility | Mocked |
| `PUT` | `/website/faq/:id` | Edit FAQ item | Mocked |
| `DELETE`| `/website/faq/:id` | Delete FAQ item | Mocked |

### H. Admin Profile Settings (`/profile`)
| Method | Endpoint | Description | Status |
| :--- | :--- | :--- | :--- |
| `GET` | `/profile` | Retrieve admin user profile and account specs | Mocked |
| `PUT` | `/profile` | Update admin profile details (name, email, phone, bio) | Mocked |
| `PUT` | `/profile/password` | Update admin account password | Mocked |
| `GET` | `/profile/notifications` | Retrieve user notification preferences | Mocked |
| `PUT` | `/profile/notifications` | Update notification preferences | Mocked |
| `GET` | `/profile/preferences` | Retrieve user theme, language and timezone preferences | Mocked |
| `PUT` | `/profile/preferences` | Update user preferences | Mocked |
| `GET` | `/website/features` | Retrieve registered marketing features with search | Mocked |
| `GET` | `/website/features/:id` | Retrieve single feature details | Mocked |
| `POST` | `/website/features` | Create new marketing feature | Mocked |
| `PUT` | `/website/features/:id` | Edit marketing feature | Mocked |
| `DELETE`| `/website/features/:id` | Delete marketing feature | Mocked |

---

## 4. Authentication & Security
- **Mechanism**: HTTP Authorization header with Bearer JWT (`Authorization: Bearer <token>`).
- **Refresh Flow**: Interceptor catches HTTP 401, issues refresh request, and retries original request.
- **Complexity Enforcements**: 8+ characters, uppercase, lowercase, and number required for password resets.

---

## 5. Outstanding Backend Dependencies
1. Confirm final field names for user roles and permission sets in Manager accounts.
2. Confirm payment gateway webhook states for Subscription status (`active`, `expired`, `trial`, `cancelled`).
3. Confirm file upload endpoint for logo, invoices, and application icons.
