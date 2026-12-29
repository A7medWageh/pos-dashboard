import React from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { Sidebar } from './Sidebar';
import { Header } from './Header';
import { Footer } from './Footer';
import { useLayoutStore } from '@/stores/layoutStore';
import { useI18n } from '@/i18n/useI18n';

export const AppShell: React.FC = () => {
  const location = useLocation();
  const { isRtl } = useI18n();
  const sidebarCollapsed = useLayoutStore((state) => state.sidebarCollapsed);

  return (
    <div
      className={`layout-wrapper layout-nav-type-vertical${sidebarCollapsed ? ' is-nav-collapsed' : ''}`}
      dir={isRtl ? 'rtl' : 'ltr'}
    >
      <Sidebar />
      <div className="layout-content-wrapper">
        <Header />
        <main className="layout-page-content">
          <div key={location.pathname} className="page-content-container">
            <Outlet />
          </div>
        </main>
        <Footer />
      </div>
    </div>
  );
};
