import React, { Suspense, lazy } from 'react';
import { createBrowserRouter } from 'react-router-dom';
import { AppShell } from '@/components/layout/AppShell';
import { RequireAuth } from '@/features/auth/components/RequireAuth';

const LoginPage = lazy(() =>
  import('@/features/auth/pages/LoginPage').then((m) => ({ default: m.LoginPage }))
);

// Lazy-loaded route pages for optimal bundle chunking
const DashboardPage = lazy(() =>
  import('@/features/dashboard/pages/DashboardPage').then((m) => ({ default: m.DashboardPage }))
);
const ManagersPage = lazy(() =>
  import('@/features/managers/pages/ManagersPage').then((m) => ({ default: m.ManagersPage }))
);
const ApplicationsPage = lazy(() =>
  import('@/features/applications/pages/ApplicationsPage').then((m) => ({ default: m.ApplicationsPage }))
);
const CompaniesPage = lazy(() =>
  import('@/features/companies/pages/CompaniesPage').then((m) => ({ default: m.CompaniesPage }))
);
const CompanyDetailsPage = lazy(() =>
  import('@/features/companies/pages/CompanyDetailsPage').then((m) => ({ default: m.CompanyDetailsPage }))
);
const CouponsPage = lazy(() =>
  import('@/features/coupons/pages/CouponsPage').then((m) => ({ default: m.CouponsPage }))
);
const InvoiceTemplatesPage = lazy(() =>
  import('@/features/invoice-templates/pages/InvoiceTemplatesPage').then((m) => ({
    default: m.InvoiceTemplatesPage,
  }))
);
const WhatsAppPage = lazy(() =>
  import('@/features/whatsapp/pages/WhatsAppPage').then((m) => ({ default: m.WhatsAppPage }))
);
const ProfilePage = lazy(() =>
  import('@/features/profile/pages/ProfilePage').then((m) => ({ default: m.ProfilePage }))
);
const GoogleAnalyticsPage = lazy(() =>
  import('@/features/analytics/pages/GoogleAnalyticsPage').then((m) => ({
    default: m.GoogleAnalyticsPage,
  }))
);

// Website Pages
const WebsiteGeneralPage = lazy(() =>
  import('@/features/website/general/pages/WebsiteGeneralPage').then((m) => ({
    default: m.WebsiteGeneralPage,
  }))
);
const WebsiteAboutPage = lazy(() =>
  import('@/features/website/about/pages/WebsiteAboutPage').then((m) => ({
    default: m.WebsiteAboutPage,
  }))
);
const WebsiteFeaturesPage = lazy(() =>
  import('@/features/website/features/pages/WebsiteFeaturesPage').then((m) => ({
    default: m.WebsiteFeaturesPage,
  }))
);
const WebsiteAppsPage = lazy(() =>
  import('@/features/website/apps/pages/WebsiteAppsPage').then((m) => ({
    default: m.WebsiteAppsPage,
  }))
);
const WebsiteDevicesPage = lazy(() =>
  import('@/features/website/devices/pages/WebsiteDevicesPage').then((m) => ({
    default: m.WebsiteDevicesPage,
  }))
);
const WebsitePackagesPage = lazy(() =>
  import('@/features/website/packages/pages/WebsitePackagesPage').then((m) => ({
    default: m.WebsitePackagesPage,
  }))
);
const WebsiteDomainsPage = lazy(() =>
  import('@/features/website/domains/pages/WebsiteDomainsPage').then((m) => ({
    default: m.WebsiteDomainsPage,
  }))
);
const WebsiteBlogPage = lazy(() =>
  import('@/features/website/blog/pages/WebsiteBlogPage').then((m) => ({
    default: m.WebsiteBlogPage,
  }))
);
const WebsiteContactPage = lazy(() =>
  import('@/features/website/contact/pages/WebsiteContactPage').then((m) => ({
    default: m.WebsiteContactPage,
  }))
);
const WebsiteFaqPage = lazy(() =>
  import('@/features/website/faq/pages/WebsiteFaqPage').then((m) => ({
    default: m.WebsiteFaqPage,
  }))
);
const WebsiteReviewsPage = lazy(() =>
  import('@/features/website/reviews/pages/WebsiteReviewsPage').then((m) => ({
    default: m.WebsiteReviewsPage,
  }))
);
const WebsiteBrandsPage = lazy(() =>
  import('@/features/website/brands/pages/WebsiteBrandsPage').then((m) => ({
    default: m.WebsiteBrandsPage,
  }))
);
const WebsiteNewsletterPage = lazy(() =>
  import('@/features/website/newsletter/pages/WebsiteNewsletterPage').then((m) => ({
    default: m.WebsiteNewsletterPage,
  }))
);
const NewsletterSubscriberViewPage = lazy(() =>
  import('@/features/website/newsletter/pages/NewsletterSubscriberViewPage').then((m) => ({
    default: m.NewsletterSubscriberViewPage,
  }))
);
const WebsiteContactInfoPage = lazy(() =>
  import('@/features/website/contactInfo/pages/ContactInfoLivePage').then((m) => ({
    default: m.ContactInfoLivePage,
  }))
);
const WebsitePrivacyPage = lazy(() =>
  import('@/features/website/privacy/pages/PrivacyLivePage').then((m) => ({
    default: m.PrivacyLivePage,
  }))
);

const PlaceholderPage = lazy(() =>
  import('@/features/common/PlaceholderPage').then((m) => ({ default: m.PlaceholderPage }))
);
const NotFoundPage = lazy(() =>
  import('@/features/common/NotFoundPage').then((m) => ({ default: m.NotFoundPage }))
);

const PageLoader: React.FC = () => (
  <div className="space-y-6 animate-pulse p-4">
    <div className="h-8 bg-slate-200 dark:bg-dark-card w-48 rounded-lg" />
    <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
      {Array.from({ length: 4 }).map((_, i) => (
        <div key={i} className="h-28 bg-slate-200 dark:bg-dark-card rounded-xl" />
      ))}
    </div>
    <div className="h-96 bg-slate-200 dark:bg-dark-card rounded-xl" />
  </div>
);

const lazily = (node: React.ReactNode) => (
  <Suspense fallback={<PageLoader />}>{node}</Suspense>
);

export const router = createBrowserRouter([
  {
    path: '/auth/login',
    element: <Suspense fallback={null}><LoginPage /></Suspense>,
  },
  {
    path: '/',
    element: (
      <RequireAuth>
        <AppShell />
      </RequireAuth>
    ),
    children: [
      { index: true, element: lazily(<DashboardPage />) },
      { path: 'analytics', element: lazily(<GoogleAnalyticsPage />) },
      { path: 'managers', element: lazily(<ManagersPage />) },
      { path: 'applications', element: lazily(<ApplicationsPage />) },
      { path: 'companies', element: lazily(<CompaniesPage />) },
      { path: 'companies/:id', element: lazily(<CompanyDetailsPage />) },
      { path: 'coupons', element: lazily(<CouponsPage />) },
      { path: 'sales-invoice-templates', element: lazily(<InvoiceTemplatesPage />) },
      { path: 'whatsapp', element: lazily(<WhatsAppPage />) },
      { path: 'profile', element: lazily(<ProfilePage />) },
      { path: 'website/general', element: lazily(<WebsiteGeneralPage />) },
      { path: 'website/about', element: lazily(<WebsiteAboutPage />) },
      { path: 'website/features', element: lazily(<WebsiteFeaturesPage />) },
      { path: 'website/apps', element: lazily(<WebsiteAppsPage />) },
      { path: 'website/devices', element: lazily(<WebsiteDevicesPage />) },
      { path: 'website/packages', element: lazily(<WebsitePackagesPage />) },
      { path: 'website/domains', element: lazily(<WebsiteDomainsPage />) },
      { path: 'website/blog', element: lazily(<WebsiteBlogPage />) },
      { path: 'website/contact', element: lazily(<WebsiteContactPage />) },
      { path: 'website/faq', element: lazily(<WebsiteFaqPage />) },
      { path: 'website/reviews', element: lazily(<WebsiteReviewsPage />) },
      { path: 'website/brands', element: lazily(<WebsiteBrandsPage />) },
      { path: 'website/newsletter', element: lazily(<WebsiteNewsletterPage />) },
      { path: 'newsletter/list', element: lazily(<WebsiteNewsletterPage />) },
      { path: 'newsletter/view/:id', element: lazily(<NewsletterSubscriberViewPage />) },
      { path: 'website/contact-info', element: lazily(<WebsiteContactInfoPage />) },
      { path: 'website/privacy', element: lazily(<WebsitePrivacyPage />) },
      {
        path: 'website/*',
        element: lazily(<PlaceholderPage title="إعدادات الموقع الإلكتروني" />),
      },
      { path: '*', element: lazily(<NotFoundPage />) },
    ],
  },
]);
