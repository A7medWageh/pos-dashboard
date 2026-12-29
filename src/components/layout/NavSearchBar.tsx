import React, { useEffect, useMemo, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { MdiIcon } from '@/components/ui/MdiIcon';
import { useI18n } from '@/i18n/useI18n';
import { fetchGlobalSearch, ShellSearchGroup, ShellSearchItem } from './shellQueries';

const QUICK_LINKS: { title: string; route: string }[] = [
  { title: 'Companies', route: '/companies' },
  { title: 'applications', route: '/applications' },
  { title: 'addons', route: '/applications' },
  { title: 'coupons', route: '/coupons' },
  { title: 'Admins', route: '/managers' },
];

interface FlatResult {
  item: ShellSearchItem;
  groupType: string;
}

export const NavSearchBar: React.FC = () => {
  const navigate = useNavigate();
  const { tk, t } = useI18n();
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [debounced, setDebounced] = useState('');
  const [focused, setFocused] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const timer = setTimeout(() => setDebounced(query.trim()), 300);
    return () => clearTimeout(timer);
  }, [query]);

  useEffect(() => {
    if (open) {
      setFocused(0);
      const id = requestAnimationFrame(() => inputRef.current?.focus());
      return () => cancelAnimationFrame(id);
    }
    setQuery('');
    setDebounced('');
  }, [open]);

  const { data: groups = [], isFetching } = useQuery({
    queryKey: ['shell', 'search', debounced],
    queryFn: () => fetchGlobalSearch(debounced),
    enabled: open && debounced.length >= 2,
    staleTime: 30_000,
  });

  const flat = useMemo<FlatResult[]>(
    () => groups.flatMap((group) => group.items.map((item) => ({ item, groupType: group.type }))),
    [groups]
  );

  useEffect(() => {
    if (!open) return;
    const id = flat[focused]?.item?.id;
    if (id !== undefined) {
      document
        .querySelector(`[data-search-item="${String(id).replace(/"/g, '')}"]`)
        ?.scrollIntoView({ block: 'nearest' });
    }
  }, [focused, flat, open]);

  const close = () => setOpen(false);

  const navigateResult = (item: ShellSearchItem, groupType: string) => {
    close();
    const meta = item.meta ?? {};
    const companySearch = meta.company_name || item.title || meta.tenant_id || '';
    switch (groupType) {
      case 'companies':
        navigate(`/companies?search=${encodeURIComponent(companySearch)}`);
        break;
      case 'transactions':
        navigate(`/companies?search=${encodeURIComponent(meta.tenant_id || item.subtitle || '')}`);
        break;
      case 'support_tickets':
        navigate('/website/contact');
        break;
      case 'coupons':
        navigate(`/coupons?search=${encodeURIComponent(item.title || '')}`);
        break;
      case 'packages':
      case 'applications':
      case 'addons':
        navigate(`/applications?search=${encodeURIComponent(item.title || '')}`);
        break;
      default:
        if (meta.tenant_id) {
          navigate(`/companies?search=${encodeURIComponent(String(meta.tenant_id))}`);
        }
        break;
    }
  };

  const onKeyDown = (event: React.KeyboardEvent) => {
    if (event.key === 'ArrowDown') {
      event.preventDefault();
      if (flat.length) setFocused((index) => (index + 1) % flat.length);
    } else if (event.key === 'ArrowUp') {
      event.preventDefault();
      if (flat.length) setFocused((index) => (index - 1 + flat.length) % flat.length);
    } else if (event.key === 'Enter') {
      event.preventDefault();
      const target = flat[focused];
      if (target) navigateResult(target.item, target.groupType);
    } else if (event.key === 'Escape') {
      close();
    }
  };

  const isFocused = (item: ShellSearchItem) => flat[focused]?.item.id === item.id;
  const showResults = debounced.length >= 2 && groups.length > 0;
  const showEmpty = debounced.length >= 2 && !isFetching && groups.length === 0;

  return (
    <>
      <button
        type="button"
        className="navbar-quick-search-box"
        aria-haspopup="dialog"
        onClick={() => setOpen(true)}
      >
        <MdiIcon icon="magnify" size={18} className="search-pill-icon" />
        <span className="search-placeholder-text">{tk('quick_search')}</span>
      </button>

      {open && (
        <div
          className="global-search-overlay"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) close();
          }}
        >
          <div
            className="global-search-dialog"
            role="dialog"
            aria-modal="true"
            onKeyDown={onKeyDown}
          >
            <div className="global-search-card">
              <div className="search-input-wrapper">
                <MdiIcon icon="magnify" size={20} className="search-input-icon" />
                <input
                  ref={inputRef}
                  type="text"
                  className="global-search-input"
                  value={query}
                  placeholder={tk('global_search_placeholder')}
                  onChange={(event) => {
                    setQuery(event.target.value);
                    setFocused(0);
                  }}
                />
                <div className="d-flex align-center gap-2">
                  {isFetching ? <span className="shell-spinner" /> : null}
                  {query ? (
                    <button
                      type="button"
                      className="clear-btn"
                      aria-label={tk('clear_selection')}
                      onClick={() => {
                        setQuery('');
                        setDebounced('');
                        setFocused(0);
                        inputRef.current?.focus();
                      }}
                    >
                      ✕
                    </button>
                  ) : null}
                  <button
                    type="button"
                    className="search-close-dialog-btn"
                    aria-label={tk('close')}
                    onClick={close}
                  >
                    ✕
                  </button>
                </div>
              </div>

              <hr className="search-dialog-divider" />

              <div className="search-scroll">
                {showResults ? (
                  <div className="search-results-container">
                    {groups.map((group: ShellSearchGroup) => (
                      <div className="search-group" key={group.type}>
                        <div className="search-group-header">
                          <span className="search-group-title">{group.label || group.type}</span>
                          <span className="search-group-count">{group.items.length}</span>
                        </div>
                        <div className="search-group-items">
                          {group.items.map((item) => (
                            <div
                              key={String(item.id)}
                              data-search-item={String(item.id)}
                              className={`search-result-item${isFocused(item) ? ' is-focused' : ''}`}
                              onClick={() => navigateResult(item, group.type)}
                            >
                              <div className="search-item-info">
                                <div className="d-flex align-center gap-2">
                                  <span className="search-item-title">{item.title}</span>
                                  {item.meta?.status ? (
                                    <span className="search-item-status-pill">{item.meta.status}</span>
                                  ) : null}
                                </div>
                                {item.subtitle ? (
                                  <span className="search-item-subtitle">{item.subtitle}</span>
                                ) : null}
                                {item.meta?.phone || item.meta?.amount ? (
                                  <div className="search-item-meta">
                                    {item.meta?.phone ? (
                                      <span dir="ltr" className="meta-tag">
                                        {item.meta.phone}
                                      </span>
                                    ) : null}
                                    {item.meta?.amount ? (
                                      <span className="meta-tag">
                                        {item.meta.amount} {tk('sar')}
                                      </span>
                                    ) : null}
                                  </div>
                                ) : null}
                              </div>
                              <MdiIcon icon="keyboard-return" size={16} className="search-item-arrow" />
                            </div>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                ) : showEmpty ? (
                  <div className="search-empty-state">
                    <h4 className="search-empty-title">{tk('no_search_results')}</h4>
                    <p className="search-empty-caption">
                      {t('لا توجد نتائج مطابقة لـ')} &quot;{debounced}&quot;
                    </p>
                  </div>
                ) : (
                  <div className="search-default-state">
                    <p className="quick-title">{tk('shortcuts')}</p>
                    <div className="quick-links-grid">
                      {QUICK_LINKS.map((link) => (
                        <div
                          key={link.title}
                          className="quick-link-chip"
                          onClick={() => {
                            close();
                            navigate(link.route);
                          }}
                        >
                          <span>{tk(link.title)}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
