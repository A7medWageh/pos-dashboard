import React from 'react';
import ReactDOM from 'react-dom/client';
import type { AxiosAdapter, AxiosResponse } from 'axios';
import { apiClient } from '@/services/api/client';
import {
  aboutCoreValuesFixture,
  aboutMilestonesFixture,
  aboutPageFixture,
  aboutTeamFixture,
  advantagesFixture,
  applicationPlansFixtureAr,
  applicationPlansFixtureEn,
  applicationSlugsFixtureAr,
  applicationSlugsFixtureEn,
  applicationsSectionFixture,
  areasOfWorkFixture,
  blogCategoriesFixture,
  blogsFixture,
  ceoMessageFixture,
  devicesSectionFixture,
  faqsFixture,
  findNewsletterSubscriberFixture,
  invoiceTemplatesFixture,
  newsletterSubscribersFixture,
  packageFeatureSlugsFixture,
  packagesFixture,
  unreadCountFixture,
  whatsappStatusFixture,
} from './fixtures';
import '../styles/index.css';
import '../styles/ds.css';
import '../components/layout/shell.css';

/*
 * Visual-QA entry: renders the real app shell + routes against captured live
 * fixtures. Localhost-only tooling — never referenced by index.html or the
 * production build, and never shipped to users.
 */

const SEEDED_USER = {
  id: 1,
  name: 'Admin',
  email: 'qa@localhost.invalid',
  phone: '',
  user_type: 'admin',
  username: 'admin',
  is_super_admin: true,
  avatar: '',
};

const qaLang = new URLSearchParams(window.location.search).get('lang') === 'en' ? 'en' : 'ar';

localStorage.setItem('lang', qaLang);
localStorage.setItem('7l-access-token', 'visual-qa-harness');
localStorage.setItem('7l-auth-user', JSON.stringify(SEEDED_USER));

const envelope = (body: unknown, message = '') => ({ status: true, message, body });

const ok = (config: AxiosResponse['config'], body: unknown, message = ''): AxiosResponse => ({
  data: envelope(body, message),
  status: 200,
  statusText: 'OK',
  headers: {},
  config,
});

const qaAdapter: AxiosAdapter = async (config) => {
  const path = (config.url || '').replace(/^https?:\/\/[^/]+/, '');
  const method = (config.method || 'get').toLowerCase();

  if (path === '/sale/sales-invoice-templates' && method === 'get') {
    return ok(config, { templates: invoiceTemplatesFixture.templates });
  }
  if (path === '/sale/sales-invoice-template' && method === 'get') {
    return ok(config, { sales_invoice_template: invoiceTemplatesFixture.activeName });
  }
  if (path === '/sale/sales-invoice-template' && method === 'post') {
    return ok(config, {}, 'تم تحديث القالب الافتراضي بنجاح');
  }
  if (path === '/sale/sales-invoice-template-previews' && method === 'post') {
    return ok(config, {}, 'تم رفع معاينات القوالب بنجاح');
  }
  if (path.startsWith('/sale/sales-invoice-template-previews/') && method === 'delete') {
    return ok(config, {}, 'تم حذف معاينة القالب بنجاح');
  }
  if (path === '/notification/unread-count') {
    return ok(config, unreadCountFixture);
  }
  if (path === '/whats-app/account/status') {
    return ok(config, whatsappStatusFixture);
  }
  if (path === '/whats-app/account/qr-code') {
    return ok(config, { qr: null });
  }
  if (path === '/whats-app/account/logout' && method === 'post') {
    return ok(config, {});
  }
  if (path === '/newsletter/newsletter-subscribers' && method === 'get') {
    return ok(config, newsletterSubscribersFixture);
  }
  const newsletterDetail = /^\/newsletter\/newsletter-subscribers\/(\d+)$/.exec(path);
  if (newsletterDetail && method === 'get') {
    const subscriber = findNewsletterSubscriberFixture(Number(newsletterDetail[1]));
    return ok(config, subscriber ? { newsletter_subscriber: subscriber } : {});
  }

  const params = (config.params ?? {}) as Record<string, unknown>;
  if (path === '/web-setting/webSettings' && method === 'get') {
    if (params.section_type === 'about_page') return ok(config, aboutPageFixture);
    if (params.section_type === 'ceo_message') return ok(config, ceoMessageFixture);
  }
  if (path === '/website-section/website_sections' && method === 'get') {
    return ok(config, aboutCoreValuesFixture);
  }
  if (path === '/company-milestone/company-milestones' && method === 'get') {
    return ok(config, aboutMilestonesFixture);
  }
  if (path === '/team-member/team-members' && method === 'get') {
    return ok(config, aboutTeamFixture);
  }
  if (path === '/advantage/advantages' && method === 'get') {
    const term = String(params.search ?? '').trim().toLowerCase();
    if (!term) return ok(config, advantagesFixture);
    const rows = advantagesFixture.advantages.data.filter((row) => {
      const titles = [row.title, row.translation?.title?.ar, row.translation?.title?.en, row.slug];
      return titles.some((value) => String(value ?? '').toLowerCase().includes(term));
    });
    return ok(config, {
      advantages: {
        data: rows,
        paginate: {
          ...advantagesFixture.advantages.paginate,
          count: rows.length,
          total: rows.length,
          last_page: Math.max(1, Math.ceil(rows.length / 9)),
        },
      },
    });
  }
  if (/^\/advantage\/advantages\/[^/]+$/.test(path) && method === 'post') {
    return ok(config, {}, 'تم الحفظ بنجاح');
  }
  if (/^\/advantage\/advantages\/[^/]+$/.test(path) && method === 'delete') {
    return ok(config, {}, 'تم الحذف بنجاح');
  }

  if (path === '/applications-section/applications-section' && method === 'get') {
    const term = String(params.search ?? '').trim().toLowerCase();
    const localized = applicationsSectionFixture.applications_section.data.map((row) => ({
      ...row,
      slug: {
        value: row.slug.value,
        label:
          qaLang === 'en'
            ? applicationSlugsFixtureEn.applications[
                row.slug.value as keyof typeof applicationSlugsFixtureEn.applications
              ] ?? row.slug.label
            : row.slug.label,
      },
      plan:
        row.plan && qaLang === 'en'
          ? {
              value: row.plan.value,
              label:
                applicationPlansFixtureEn.plans[
                  row.plan.value as keyof typeof applicationPlansFixtureEn.plans
                ] ?? row.plan.label,
            }
          : row.plan,
    }));
    const rows = term
      ? localized.filter((row) => {
          const titles = [
            row.title,
            row.translation?.title?.ar,
            row.translation?.title?.en,
            row.short_description,
            row.translation?.short_description?.ar,
            row.translation?.short_description?.en,
          ];
          return titles.some((value) => String(value ?? '').toLowerCase().includes(term));
        })
      : localized;
    return ok(config, {
      applications_section: {
        data: rows,
        paginate: {
          ...applicationsSectionFixture.applications_section.paginate,
          count: rows.length,
          total: rows.length,
        },
      },
    });
  }
  if (path === '/applications-section/applications-slugs' && method === 'get') {
    return ok(config, qaLang === 'en' ? applicationSlugsFixtureEn : applicationSlugsFixtureAr);
  }
  if (path === '/applications-section/application-plans' && method === 'get') {
    return ok(config, qaLang === 'en' ? applicationPlansFixtureEn : applicationPlansFixtureAr);
  }
  if (path === '/applications-section/applications-section' && method === 'post') {
    return ok(config, {}, 'تم الحفظ بنجاح');
  }
  if (/^\/applications-section\/applications-section\/[^/]+$/.test(path) && method === 'post') {
    return ok(config, {}, 'تم الحفظ بنجاح');
  }
  if (/^\/applications-section\/applications-section\/[^/]+$/.test(path) && method === 'delete') {
    return ok(config, {}, 'تم الحذف بنجاح');
  }

  if (path === '/devices/devices' && method === 'get') {    const term = String(params.search ?? '').trim().toLowerCase();
    const rows = term
      ? devicesSectionFixture.devices.data.filter((row) => {
          const values = [
            row.title,
            row.label,
            row.slug,
            row.translation?.title?.ar,
            row.translation?.title?.en,
            row.translation?.label?.ar,
            row.translation?.label?.en,
          ];
          return values.some((value) => String(value ?? '').toLowerCase().includes(term));
        })
      : devicesSectionFixture.devices.data;
    return ok(config, {
      devices: {
        data: rows,
        paginate: {
          ...devicesSectionFixture.devices.paginate,
          count: rows.length,
          total: rows.length,
          last_page: Math.max(1, Math.ceil(rows.length / 10)),
        },
      },
    });
  }
  const deviceDetail = /^\/devices\/devices\/([^/]+)$/.exec(path);
  if (deviceDetail && method === 'get') {
    const key = decodeURIComponent(deviceDetail[1] ?? '');
    const row = devicesSectionFixture.devices.data.find(
      (item) => String(item.id) === key || String(item.slug) === key
    );
    return ok(config, row ? { devices: row } : {});
  }
  if (path === '/devices/devices' && method === 'post') {
    return ok(config, {}, 'تمت الإضافة بنجاح');
  }
  if (deviceDetail && method === 'post') {
    return ok(config, {}, 'تم الحفظ بنجاح');
  }
  if (deviceDetail && method === 'delete') {
    return ok(config, {}, 'تم الحذف بنجاح');
  }

  if (path === '/area-of-work/area_of_works' && method === 'get') {
    const term = String(params.search ?? '').trim().toLowerCase();
    const rows = term
      ? areasOfWorkFixture.area_of_works.data.filter((row) => {
          const values = [
            row.slug,
            row.title,
            row.translation?.title?.ar,
            row.translation?.title?.en,
          ];
          return values.some((value) => String(value ?? '').toLowerCase().includes(term));
        })
      : areasOfWorkFixture.area_of_works.data;
    const perPage = Number(params.per_page ?? 10) || 10;
    const currentPage = Number(params.page ?? 1) || 1;
    const lastPage = Math.max(1, Math.ceil(rows.length / perPage));
    const pageRows = rows.slice((currentPage - 1) * perPage, currentPage * perPage);
    return ok(config, {
      area_of_works: {
        data: pageRows,
        paginate: {
          count: pageRows.length,
          total: rows.length,
          per_page: perPage,
          current_page: currentPage,
          last_page: lastPage,
        },
      },
    });
  }
  if (path === '/area-of-work/area_of_works' && method === 'post') {
    return ok(config, {}, 'تمت الإضافة بنجاح');
  }
  if (/^\/area-of-work\/area_of_works\/[^/]+$/.test(path) && method === 'post') {
    return ok(config, {}, 'تم الحفظ بنجاح');
  }
  if (/^\/area-of-work\/area_of_works\/[^/]+$/.test(path) && method === 'delete') {
    return ok(config, {}, 'تم الحذف بنجاح');
  }

  if (path === '/blog/blogs' && method === 'get') {
    const term = String(params.search ?? '').trim().toLowerCase();
    const rows = term
      ? blogsFixture.blogs.data.filter((row) => {
          const values = [
            row.slug,
            row.title,
            row.translation?.title?.ar,
            row.translation?.title?.en,
            row.short_description,
          ];
          return values.some((value) => String(value ?? '').toLowerCase().includes(term));
        })
      : blogsFixture.blogs.data;
    const perPage = Number(params.per_page ?? 9) || 9;
    const currentPage = Number(params.page ?? 1) || 1;
    const lastPage = Math.max(1, Math.ceil(rows.length / perPage));
    const pageRows = rows.slice((currentPage - 1) * perPage, currentPage * perPage);
    return ok(config, {
      blogs: {
        data: pageRows,
        paginate: {
          count: pageRows.length,
          total: rows.length,
          per_page: perPage,
          current_page: currentPage,
          last_page: lastPage,
        },
      },
    });
  }
  const blogDetail = /^\/blog\/blogs\/([^/]+)$/.exec(path);
  if (blogDetail && method === 'get') {
    const key = decodeURIComponent(blogDetail[1] ?? '');
    const row = blogsFixture.blogs.data.find((item) => String(item.slug) === key);
    return ok(config, row ? { blog: row } : {});
  }
  if (path === '/blog/blogs' && method === 'post') {
    return ok(config, {}, 'تمت الإضافة بنجاح');
  }
  if (blogDetail && method === 'post') {
    return ok(config, {}, 'تم الحفظ بنجاح');
  }
  if (blogDetail && method === 'delete') {
    return ok(config, {}, 'تم الحذف بنجاح');
  }

  if (path === '/blog-category/blog-categories' && method === 'get') {
    const term = String(params.search ?? '').trim().toLowerCase();
    const rows = term
      ? blogCategoriesFixture.blog_category.data.filter((row) => {
          const values = [
            String(row.id),
            row.name,
            row.translation?.name?.ar,
            row.translation?.name?.en,
          ];
          return values.some((value) => String(value ?? '').toLowerCase().includes(term));
        })
      : blogCategoriesFixture.blog_category.data;
    const perPage = 10;
    const currentPage = Number(params.page ?? 1) || 1;
    const lastPage = Math.max(1, Math.ceil(rows.length / perPage));
    const pageRows = rows.slice((currentPage - 1) * perPage, currentPage * perPage);
    return ok(config, {
      blog_category: {
        data: pageRows,
        paginate: {
          count: pageRows.length,
          total: rows.length,
          per_page: perPage,
          current_page: currentPage,
          last_page: lastPage,
        },
      },
    });
  }
  const blogCategoryDetail = /^\/blog-category\/blog-categories\/([^/]+)$/.exec(path);
  if (path === '/blog-category/blog-categories' && method === 'post') {
    return ok(config, {}, 'تم الحفظ بنجاح');
  }
  if (blogCategoryDetail && method === 'post') {
    return ok(config, {}, 'تم الحفظ بنجاح');
  }
  if (blogCategoryDetail && method === 'delete') {
    return ok(config, {}, 'تم الحذف بنجاح');
  }

  if (path === '/f-a-q/faqs/admin' && method === 'get') {
    const term = String(params.search ?? '').trim().toLowerCase();
    const rows = term
      ? faqsFixture.faqs.data.filter((row) =>
          [String(row.id), row.question?.ar, row.question?.en, row.answer?.ar, row.answer?.en].some((v) =>
            String(v ?? '').toLowerCase().includes(term)
          )
        )
      : faqsFixture.faqs.data;
    return ok(config, {
      faqs: {
        data: rows,
        paginate: {
          count: rows.length,
          total: rows.length,
          per_page: 10,
          current_page: 1,
          last_page: 1,
        },
      },
    });
  }
  if (path === '/f-a-q/faqs' && method === 'post') {
    return ok(config, {}, 'تمت الإضافة بنجاح');
  }
  if (/^\/f-a-q\/faqs\/\d+$/.test(path) && method === 'patch') {
    return ok(config, {}, 'تم الحفظ بنجاح');
  }
  if (/^\/f-a-q\/faqs\/\d+$/.test(path) && method === 'delete') {
    return ok(config, {}, 'تم الحذف بنجاح');
  }

  const packageRows = packagesFixture.packages.data;
  const findPackage = (id: string) => packageRows.find((row) => String(row.id) === id);

  if (path === '/package/feature-slugs' && method === 'get') {
    return ok(config, packageFeatureSlugsFixture);
  }
  if (path === '/package/all-packages' && method === 'get') {
    const rows = [...packageRows].sort((a, b) => {
      const orderA = Number(a.order ?? 0);
      const orderB = Number(b.order ?? 0);
      return orderA !== orderB ? orderA - orderB : Number(b.id ?? 0) - Number(a.id ?? 0);
    });
    return ok(config, { packages: rows });
  }
  if (path === '/package/packages' && method === 'get') {
    const term = String(params.search ?? '').trim().toLowerCase();
    const status = String(params.status ?? '');
    const period = String(params.period ?? '');
    let rows = packageRows.filter((row) => {
      if (term) {
        const titles = [
          row.title,
          (row.translation as { title?: { ar?: string; en?: string } } | undefined)?.title?.ar,
          (row.translation as { title?: { ar?: string; en?: string } } | undefined)?.title?.en,
          row.slug,
        ];
        if (!titles.some((value) => String(value ?? '').toLowerCase().includes(term))) {
          return false;
        }
      }
      if (status && String(row.is_active ? 'active' : 'inactive') !== status) return false;
      if (period && String(row.period ?? '') !== period) return false;
      return true;
    });

    const sortBy = String(params.sort_by ?? '');
    const direction = params.sort_order === 'desc' ? -1 : 1;
    const titleOf = (row: Record<string, unknown>) =>
      String(
        (row.translation as { title?: { ar?: string } } | undefined)?.title?.ar ??
          row.title ??
          ''
      );
    if (sortBy) {
      rows = [...rows].sort((a, b) => {
        if (sortBy === 'title') return titleOf(a).localeCompare(titleOf(b), 'ar') * direction;
        if (sortBy === 'status' || sortBy === 'is_active') {
          return (Number(Boolean(a.is_active)) - Number(Boolean(b.is_active))) * direction;
        }
        if (sortBy === 'is_free_trial') {
          return (Number(Boolean(a.is_free_trial)) - Number(Boolean(b.is_free_trial))) * direction;
        }
        if (sortBy === 'price' || sortBy === 'order') {
          return (Number(a[sortBy] ?? 0) - Number(b[sortBy] ?? 0)) * direction;
        }
        return String(a[sortBy] ?? '').localeCompare(String(b[sortBy] ?? '')) * direction;
      });
    }

    const perPage = Number(params.per_page ?? 10) || 10;
    const currentPage = Number(params.page ?? 1) || 1;
    const lastPage = Math.max(1, Math.ceil(rows.length / perPage));
    const pageRows = rows.slice((currentPage - 1) * perPage, currentPage * perPage);
    return ok(config, {
      packages: {
        data: pageRows,
        paginate: {
          count: pageRows.length,
          total: rows.length,
          per_page: perPage,
          current_page: currentPage,
          last_page: lastPage,
        },
      },
    });
  }
  if (path === '/package/packages' && method === 'post') {
    const payload = JSON.parse(String(config.data ?? '{}')) as Record<string, unknown>;
    const nextId = packageRows.reduce((max, row) => Math.max(max, Number(row.id ?? 0)), 0) + 1;
    const created = {
      ...payload,
      id: nextId,
      package_items: Array.isArray(payload.package_items)
        ? payload.package_items.map((item, index) => ({
            id: 90000 + index,
            ...(item as Record<string, unknown>),
          }))
        : [],
    };
    packageRows.push(created as Record<string, unknown>);
    return ok(config, { package: created }, 'تمت الإضافة بنجاح');
  }
  if (path === '/package/packages/reorder' && method === 'post') {
    const payload = JSON.parse(String(config.data ?? '{}')) as {
      packages?: { id: number; order: number }[];
    };
    (payload.packages ?? []).forEach((entry) => {
      const row = findPackage(String(entry.id));
      if (row) row.order = entry.order;
    });
    return ok(config, {}, 'تم ترتيب الباقات بنجاح');
  }
  const packageDetail = /^\/package\/packages\/([^/]+)$/.exec(path);
  if (packageDetail) {
    const row = findPackage(decodeURIComponent(packageDetail[1] ?? ''));
    if (method === 'get') {
      return ok(config, row ? { package: row } : {});
    }
    if (method === 'patch' || method === 'post') {
      const payload = JSON.parse(String(config.data ?? '{}')) as Record<string, unknown>;
      if (row) Object.assign(row, payload);
      return ok(config, { package: row }, 'تم الحفظ بنجاح');
    }
    if (method === 'delete') {
      const index = row ? packageRows.indexOf(row) : -1;
      if (index !== -1) packageRows.splice(index, 1);
      return ok(config, {}, 'تم الحذف بنجاح');
    }
  }

  // Explicitly surface uncaptured endpoints instead of pretending they succeeded.
  console.warn('[visual-qa] fixture missing for', method.toUpperCase(), path);
  return ok(config, {});
};

apiClient.defaults.adapter = qaAdapter;

const qaPage = new URLSearchParams(window.location.search).get('page');
const qaPaths: Record<string, string> = {
  about: '/website/about',
  advantages: '/website/features',
  apps: '/website/apps',
  blog: '/website/blog',
  devices: '/website/devices',
  domains: '/website/domains',
  faq: '/website/faq',
  packages: '/website/packages',
  whatsapp: '/whatsapp',
  newsletter: '/newsletter/list',
  'newsletter-view': '/newsletter/view/6',
  'newsletter-400': '/newsletter/view/999999',
};
window.history.replaceState({}, '', qaPaths[qaPage ?? ''] ?? '/sales-invoice-templates');

const main = async () => {
  const { App } = await import('../app/App');
  ReactDOM.createRoot(document.getElementById('root')!).render(
    <React.StrictMode>
      <App />
    </React.StrictMode>
  );
};

void main();
