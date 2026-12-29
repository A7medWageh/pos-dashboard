import React from 'react';
import { MdiIcon } from '@/components/ui/MdiIcon';
import { useLayoutStore } from '@/stores/layoutStore';
import { useI18n } from '@/i18n/useI18n';
import { useMediaQuery } from '@/hooks/useMediaQuery';
import { NavSearchBar } from './NavSearchBar';
import { NotificationsMenu } from './NotificationsMenu';
import { UserProfileMenu } from './UserProfileMenu';

export const Header: React.FC = () => {
  const { toggleMobileMenu } = useLayoutStore();
  const { tk } = useI18n();
  const isMobile = useMediaQuery('(max-width: 1279.98px)');
  const openLabel = tk('open_menu');

  return (
    <header className="layout-navbar">
      <div className="navbar-content-container">
        <div className="navbar-items">
          {isMobile && (
            <button
              id="vertical-nav-toggle-btn"
              type="button"
              aria-label={openLabel}
              title={openLabel}
              onClick={toggleMobileMenu}
            >
              <MdiIcon icon="menu" />
            </button>
          )}

          <NavSearchBar />

          <div className="navbar-spacer" />

          <NotificationsMenu />

          <div className="navbar-vertical-divider" />

          <UserProfileMenu />
        </div>
      </div>
    </header>
  );
};
