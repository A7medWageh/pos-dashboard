import React, { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { MdiIcon } from '@/components/ui/MdiIcon';
import { useAuthStore } from '@/features/auth/store/authStore';
import { authService } from '@/features/auth/services/authService';
import { useI18n, useLangStore } from '@/i18n/useI18n';
import { useThemeStore, type ThemeMode } from '@/stores/themeStore';
import { useWhatsappSessionStatus } from './shellQueries';

const THEME_ICON: Record<ThemeMode, string> = {
  system: 'laptop',
  light: 'weather-sunny',
  dark: 'weather-night',
};

export const UserProfileMenu: React.FC = () => {
  const navigate = useNavigate();
  const user = useAuthStore((state) => state.user);
  const clearSession = useAuthStore((state) => state.clearSession);
  const { tk, lang } = useI18n();
  const setLang = useLangStore((state) => state.setLang);
  const { mode, cycleTheme } = useThemeStore();
  const { data: whatsapp } = useWhatsappSessionStatus();
  const online = whatsapp?.status === 'online';
  const [open, setOpen] = useState(false);
  const anchorRef = useRef<HTMLDivElement>(null);

  const name = user?.name || user?.username || 'admin';
  const initial = name.trim().charAt(0).toUpperCase() || 'A';

  useEffect(() => {
    if (!open) return;
    const onPointerDown = (event: MouseEvent) => {
      if (!anchorRef.current?.contains(event.target as Node)) setOpen(false);
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false);
    };
    document.addEventListener('mousedown', onPointerDown);
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('mousedown', onPointerDown);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [open]);

  const handleLogout = async () => {
    setOpen(false);
    await authService.logout();
    clearSession();
    navigate('/auth/login', { replace: true });
  };

  return (
    <div className="navbar-menu-anchor" ref={anchorRef}>
      <button
        type="button"
        className="navbar-user-profile"
        aria-label={name ? `${tk('account')}: ${name}` : tk('account')}
        aria-haspopup="menu"
        aria-expanded={open}
        onClick={() => setOpen((value) => !value)}
      >
        <div className="navbar-avatar-squircle">
          {user?.avatar ? (
            <img src={user.avatar} alt="" className="avatar-img" />
          ) : (
            <span className="avatar-letter">{initial}</span>
          )}
        </div>
        <span className="user-info-text d-none d-sm-flex">
          <span className="user-name">{name}</span>
        </span>
        <MdiIcon
          icon="chevron-down"
          size={14}
          className={`menu-chevron${open ? ' chevron-rotated' : ''}`}
        />
      </button>

      {open && (
        <div className="shell-popover user-dropdown-list" role="menu">
          <div className="user-menu-header">
            <div className="navbar-avatar-squircle menu-avatar">
              {user?.avatar ? (
                <img src={user.avatar} alt="" className="avatar-img" />
              ) : (
                <span className="avatar-letter">{initial}</span>
              )}
            </div>
            <div className="user-menu-header-text">
              <span className="user-menu-name">{name}</span>
              <span className="user-menu-role">{tk('admin_role')}</span>
            </div>
          </div>

          <hr className="user-menu-divider" />

          <div className="menu-controls-section">
            <div className="menu-control-row">
              <span className="control-label">{tk('theme')}</span>
              <button
                type="button"
                className="navbar-tool-pill theme-switcher-btn"
                aria-label={`${tk('theme')}: ${mode}`}
                onClick={cycleTheme}
              >
                <MdiIcon icon={THEME_ICON[mode]} />
              </button>
            </div>
            <div className="menu-control-row">
              <span className="control-label">{tk('language')}</span>
              <button
                type="button"
                className="navbar-tool-pill i18n-switcher-btn"
                aria-label={`${tk('language')}: ${lang === 'ar' ? 'English' : 'العربية'}`}
                title={`${tk('language')}: ${lang === 'ar' ? 'English' : 'العربية'}`}
                onClick={() => setLang(lang === 'ar' ? 'en' : 'ar')}
              >
                <img
                  width={22}
                  height={22}
                  alt=""
                  src={
                    lang === 'ar'
                      ? 'https://img.icons8.com/emoji/48/united-kingdom-emoji.png'
                      : 'https://img.icons8.com/color/48/saudi-arabia.png'
                  }
                />
              </button>
            </div>
            <div className="menu-control-row">
              <span className="control-label">{tk('whatsapp_status')}</span>
              <div
                className={`whatsapp-status-indicator${online ? ' is-online' : ' is-offline'}`}
                role="status"
                aria-label={`${tk('whatsapp_status')}: ${online ? tk('online') : tk('offline')}`}
              >
                <span className="status-indicator-dot" aria-hidden="true" />
                <span className="status-word">{online ? tk('online') : tk('offline')}</span>
              </div>
            </div>
          </div>

          <hr className="user-menu-divider" />

          <button
            type="button"
            className="dropdown-nav-item"
            onClick={() => {
              setOpen(false);
              navigate('/profile');
            }}
          >
            <MdiIcon icon="account-outline" size={18} />
            <span className="dropdown-item-title">{tk('profile')}</span>
          </button>
          <button
            type="button"
            className="dropdown-nav-item"
            onClick={() => {
              setOpen(false);
              navigate('/profile?tab=preferences');
            }}
          >
            <MdiIcon icon="cog-outline" size={18} />
            <span className="dropdown-item-title">{tk('settings')}</span>
          </button>

          <button type="button" className="dropdown-nav-item" onClick={handleLogout}>
            <MdiIcon icon="logout" size={18} />
            <span className="dropdown-item-title">{tk('logout')}</span>
          </button>
        </div>
      )}
    </div>
  );
};
