import React, { useEffect, useMemo, useState } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { MdiIcon } from '@/components/ui/MdiIcon';
import { useLayoutStore } from '@/stores/layoutStore';
import { useAuthStore } from '@/features/auth/store/authStore';
import { useThemeStore, type ThemeMode } from '@/stores/themeStore';
import { useI18n, useLangStore } from '@/i18n/useI18n';
import { useAttentionCounts } from '@/features/dashboard/hooks/useDashboard';
import { useMediaQuery } from '@/hooks/useMediaQuery';
import { NavIcon } from './navIcons';
import { useWhatsappSessionStatus } from './shellQueries';

type BadgeTone = 'warning' | 'error';

interface Leaf {
  key: string;
  to: string;
  badge?: BadgeTone;
}
type Entry =
  | { type: 'section'; key: string }
  | { type: 'item'; key: string; to: string; icon: string; badge?: BadgeTone }
  | { type: 'group'; key: string; icon: string; children: Leaf[] };

const ENTRIES: Entry[] = [
  { type: 'item', key: 'home', to: '/', icon: 'home' },
  { type: 'item', key: 'google_analytics', to: '/analytics', icon: 'analytics' },
  { type: 'section', key: 'Modules' },
  { type: 'item', key: 'Admins', to: '/managers', icon: 'users' },
  { type: 'item', key: 'Features', to: '/applications', icon: 'apps' },
  { type: 'item', key: 'Companies', to: '/companies', icon: 'building', badge: 'warning' },
  { type: 'item', key: 'Coupons', to: '/coupons', icon: 'ticket' },
  { type: 'item', key: 'sales_invoice_templates', to: '/sales-invoice-templates', icon: 'receipt' },
  { type: 'item', key: 'whatsapp_link', to: '/whatsapp', icon: 'whatsapp' },
  { type: 'section', key: 'website' },
  {
    type: 'group',
    key: 'nav_website_content',
    icon: 'view-dashboard',
    children: [
      { key: 'about_page_settings', to: '/website/about' },
      { key: 'advantages', to: '/website/features' },
      { key: 'applications', to: '/website/apps' },
      { key: 'devices', to: '/website/devices' },
      { key: 'packages', to: '/website/packages' },
      { key: 'areas_of_work', to: '/website/domains' },
      { key: 'blogs', to: '/website/blog' },
      { key: 'faq', to: '/website/faq' },
      { key: 'customer_reviews', to: '/website/reviews' },
      { key: 'partners_trademarks', to: '/website/brands' },
    ],
  },
  {
    type: 'group',
    key: 'website-settings',
    icon: 'cog',
    children: [
      { key: 'general-settings', to: '/website/general' },
      { key: 'contacts', to: '/website/contact-info' },
      { key: 'privacy_and_terms', to: '/website/privacy' },
    ],
  },
  {
    type: 'group',
    key: 'nav_messages',
    icon: 'email',
    children: [
      { key: 'contact-us', to: '/website/contact', badge: 'error' },
      { key: 'newsletter', to: '/website/newsletter' },
    ],
  },
];

const THEME_ICON: Record<ThemeMode, string> = {
  system: 'laptop',
  light: 'weather-sunny',
  dark: 'weather-night',
};

const normalize = (value: string) =>
  value
    .toLocaleLowerCase()
    .normalize('NFKD')
    .replace(/[\u0300-\u036f\u064B-\u065F\u0670\u0640]/g, '')
    .replace(/[أإآٱ]/g, 'ا')
    .replace(/ى/g, 'ي')
    .replace(/ة/g, 'ه')
    .replace(/ؤ/g, 'و')
    .replace(/ئ/g, 'ي')
    .replace(/[-_/]+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();

export const Sidebar: React.FC = () => {
  const { sidebarCollapsed, mobileMenuOpen, setMobileMenuOpen, toggleSidebar } = useLayoutStore();
  const { mode, cycleTheme } = useThemeStore();
  const user = useAuthStore((state) => state.user);
  const { tk, lang, isRtl } = useI18n();
  const setLang = useLangStore((state) => state.setLang);
  const location = useLocation();
  const isMobile = useMediaQuery('(max-width: 1279.98px)');
  const { data: attention } = useAttentionCounts();
  const { data: whatsapp } = useWhatsappSessionStatus();
  const online = whatsapp?.status === 'online';
  const [query, setQuery] = useState('');
  const [openGroups, setOpenGroups] = useState<Record<string, boolean>>({
    nav_website_content: true,
    'website-settings': true,
    nav_messages: true,
  });

  const name = user?.name || user?.username || 'admin';
  const initial = name.trim().charAt(0).toUpperCase() || 'أ';

  const badgeCount = (tone: BadgeTone) =>
    tone === 'warning'
      ? Number(attention?.about_to_expire ?? 0)
      : Number(attention?.support_messages ?? 0);

  const isActive = (path: string) =>
    path === '/'
      ? location.pathname === '/'
      : location.pathname === path || location.pathname.startsWith(`${path}/`);

  useEffect(() => {
    setMobileMenuOpen(false);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [location.pathname]);

  useEffect(() => {
    if (isMobile) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.code !== 'BracketLeft' || event.ctrlKey || event.metaKey || event.altKey || event.shiftKey) {
        return;
      }
      const target = event.target as HTMLElement | null;
      if (target && (target.isContentEditable || ['INPUT', 'TEXTAREA', 'SELECT'].includes(target.tagName))) {
        return;
      }
      event.preventDefault();
      toggleSidebar();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isMobile, toggleSidebar]);

  const words = useMemo(() => normalize(query).split(' ').filter(Boolean), [query]);
  const searching = words.length > 0;
  const matches = (text: string) => {
    const normalized = normalize(text);
    return words.every((word) => normalized.includes(word));
  };

  const visible = useMemo<Entry[]>(() => {
    if (!searching) return ENTRIES;
    const output: Entry[] = [];
    let pendingSection: Entry | null = null;
    let sectionMatch = false;

    for (const entry of ENTRIES) {
      if (entry.type === 'section') {
        sectionMatch = matches(tk(entry.key));
        pendingSection = entry;
        continue;
      }
      if (entry.type === 'item') {
        if (sectionMatch || matches(tk(entry.key))) {
          if (pendingSection) {
            output.push(pendingSection);
            pendingSection = null;
          }
          output.push(entry);
        }
        continue;
      }
      const groupMatch = matches(tk(entry.key));
      const children = groupMatch
        ? entry.children
        : entry.children.filter((child) => matches(tk(child.key)));
      if (children.length) {
        if (pendingSection) {
          output.push(pendingSection);
          pendingSection = null;
        }
        output.push({ ...entry, children });
      }
    }
    return output;
  }, [searching, words, tk]);

  const noMatches =
    searching && !visible.some((entry) => entry.type !== 'section');

  const toggleGroup = (key: string) =>
    setOpenGroups((previous) => ({ ...previous, [key]: !previous[key] }));

  const badgeClass = (tone: BadgeTone) =>
    `nav-item-badge${tone === 'error' ? ' nav-badge--error' : ' nav-badge--warning'}`;

  const renderLeaf = (leaf: Leaf) => {
    const count = leaf.badge ? badgeCount(leaf.badge) : 0;
    return (
      <li className="nav-link" key={leaf.to}>
        <NavLink to={leaf.to}>
          <span className="nav-item-title">{tk(leaf.key)}</span>
          {leaf.badge && count > 0 ? (
            <span className={badgeClass(leaf.badge)}>{count}</span>
          ) : null}
        </NavLink>
      </li>
    );
  };

  const collapseLabel = sidebarCollapsed ? tk('expand_menu') : tk('collapse_menu');
  const collapseIcon = !sidebarCollapsed === isRtl ? 'chevrons-right' : 'chevrons-left';

  return (
    <>
      {isMobile && (
        <div
          className={`layout-overlay${mobileMenuOpen ? ' visible' : ''}`}
          onClick={() => setMobileMenuOpen(false)}
        />
      )}

      <aside
        className={`layout-vertical-nav${isMobile ? ' overlay-nav' : ''}${
          isMobile && mobileMenuOpen ? ' visible' : ''
        }`}
      >
        <div className="nav-header">
          <NavLink to="/" className="app-logo" onClick={() => setMobileMenuOpen(false)}>
            <img src="/newLogo.png" alt="7L" className="sidebar-logo-img" />
          </NavLink>
          {isMobile && (
            <button
              type="button"
              className="sidebar-overlay-close-btn"
              aria-label={tk('close')}
              onClick={() => setMobileMenuOpen(false)}
            >
              <MdiIcon icon="close" size={20} />
            </button>
          )}
        </div>

        {!sidebarCollapsed && (
          <div className="nav-search">
            <label className="nav-search-field">
              <MdiIcon icon="magnify" size={16} className="nav-search-icon" />
              <input
                type="search"
                className="nav-search-input"
                autoComplete="off"
                spellCheck={false}
                value={query}
                placeholder={tk('nav_search_placeholder')}
                aria-label={tk('nav_search_placeholder')}
                onChange={(event) => setQuery(event.target.value)}
              />
              {query && (
                <button
                  type="button"
                  className="nav-search-clear"
                  aria-label={tk('clear_search')}
                  onClick={() => setQuery('')}
                >
                  <MdiIcon icon="close" size={14} />
                </button>
              )}
            </label>
            <div className="nav-search-empty" role="status" aria-live="polite">
              {noMatches ? tk('nav_search_empty') : ''}
            </div>
          </div>
        )}

        <ul className="nav-items">
          {visible.map((entry) => {
            if (entry.type === 'section') {
              return (
                <li className="nav-section-title" key={`section-${entry.key}`}>
                  <div className="title-wrapper">
                    <span className="title-text">{tk(entry.key)}</span>
                  </div>
                </li>
              );
            }
            if (entry.type === 'item') {
              const count = entry.badge ? badgeCount(entry.badge) : 0;
              return (
                <li className={`nav-link${count > 0 ? ' has-badge' : ''}`} key={entry.to}>
                  <NavLink to={entry.to} end={entry.to === '/'}>
                    <NavIcon icon={entry.icon} className="nav-item-icon" />
                    <span className="nav-item-title">{tk(entry.key)}</span>
                    {entry.badge && count > 0 ? (
                      <span className={badgeClass(entry.badge)}>{count}</span>
                    ) : null}
                  </NavLink>
                </li>
              );
            }
            const expanded = openGroups[entry.key] ?? true;
            const groupActive = entry.children.some((child) => isActive(child.to));
            return (
              <li
                className={`nav-group${expanded ? ' open' : ''}${groupActive ? ' active has-active' : ''}`}
                key={entry.key}
              >
                <div
                  className="nav-group-label"
                  role="button"
                  tabIndex={0}
                  aria-expanded={expanded}
                  onClick={() => toggleGroup(entry.key)}
                  onKeyDown={(event) => {
                    if (event.key === 'Enter' || event.key === ' ') {
                      event.preventDefault();
                      toggleGroup(entry.key);
                    }
                  }}
                >
                  <NavIcon icon={entry.icon} className="nav-item-icon" />
                  <span className="nav-item-title">{tk(entry.key)}</span>
                  <MdiIcon icon="chevron-down" size={16} className="nav-group-arrow" />
                </div>
                {expanded && <ul className="nav-group-children">{entry.children.map(renderLeaf)}</ul>}
              </li>
            );
          })}
        </ul>

        <div className="sidebar-footer">
          {!sidebarCollapsed && (
            <div className="sidebar-user-card d-flex align-center gap-3">
              <div className="sidebar-user-avatar">
                <span>{initial}</span>
              </div>
              <div className="sidebar-user-info d-flex flex-column">
                <span className="user-name" title={name}>
                  {name}
                </span>
                <span className="user-role">{tk('admin_role')}</span>
              </div>
            </div>
          )}

          {isMobile ? (
            <div className="sidebar-mobile-controls d-flex align-center justify-space-between">
              <div className="d-flex align-center gap-2">
                <button
                  type="button"
                  className="navbar-tool-pill theme-switcher-btn"
                  aria-label={`${tk('theme')}: ${mode}`}
                  onClick={cycleTheme}
                >
                  <MdiIcon icon={THEME_ICON[mode]} />
                </button>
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
              <div
                className={`whatsapp-status-indicator${online ? ' is-online' : ' is-offline'}`}
                role="status"
                aria-label={`${tk('whatsapp_status')}: ${online ? tk('online') : tk('offline')}`}
              >
                <span className="status-indicator-dot" aria-hidden="true" />
                <span className="status-word">{online ? tk('online') : tk('offline')}</span>
              </div>
            </div>
          ) : (
            <button
              type="button"
              className="sidebar-collapse-btn d-flex align-center justify-start gap-2"
              aria-label={sidebarCollapsed ? collapseLabel : undefined}
              aria-expanded={!sidebarCollapsed}
              aria-keyshortcuts="["
              title={collapseLabel}
              onClick={toggleSidebar}
            >
              <span className="collapse-icon d-flex align-center">
                <MdiIcon icon={collapseIcon} size={14} />
              </span>
              <span className="collapse-text">{collapseLabel}</span>
            </button>
          )}
        </div>
      </aside>
    </>
  );
};
