import React, { useEffect, useState } from 'react';
import { DsDialog } from '@/components/ui/DsDialog';
import { useI18n } from '@/i18n/useI18n';
import { appT } from '../i18n';
import { useSubscribers } from '../hooks/useApplications';
import { SubscribedCompany, SubscribersQuery } from '../types/application.types';
import { SkeletonDataTable } from './SkeletonDataTable';
import { TablePagination } from './TablePagination';
import { SubscriberShowDialog } from './SubscriberShowDialog';

export interface SubscribersDialogProps {
  isOpen: boolean;
  onClose: () => void;
  targetType: 'application' | 'addon';
  targetId: string | null;
  targetTitle: string;
}

const CloseIcon: React.FC = () => (
  <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
    <path
      d="M10.5 3.5L3.5 10.5M3.5 3.5L10.5 10.5"
      stroke="currentColor"
      strokeWidth="1.4"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const UsersIcon: React.FC = () => (
  <svg
    width="20"
    height="20"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.8"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
    <circle cx="9" cy="7" r="4" />
    <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
    <path d="M16 3.13a4 4 0 0 1 0 7.75" />
  </svg>
);

const SearchIcon: React.FC = () => (
  <svg
    className="subs-dialog__search-icon"
    width="14"
    height="14"
    viewBox="0 0 14 14"
    fill="none"
    aria-hidden="true"
  >
    <path
      d="M6.125 10.5C8.54125 10.5 10.5 8.54125 10.5 6.125C10.5 3.70875 8.54125 1.75 6.125 1.75C3.70875 1.75 1.75 3.70875 1.75 6.125C1.75 8.54125 3.70875 10.5 6.125 10.5Z"
      stroke="currentColor"
      strokeWidth="1.2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path d="M12.25 12.25L9.21667 9.21667" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const TableIcon: React.FC = () => (
  <svg
    width="14"
    height="14"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <rect x="3" y="3" width="18" height="18" rx="2" />
    <path d="M3 9h18M3 15h18M9 3v18" />
  </svg>
);

const CardsIcon: React.FC = () => (
  <svg
    width="14"
    height="14"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <rect x="3" y="3" width="7" height="7" rx="1" />
    <rect x="14" y="3" width="7" height="7" rx="1" />
    <rect x="14" y="14" width="7" height="7" rx="1" />
    <rect x="3" y="14" width="7" height="7" rx="1" />
  </svg>
);

const EyeIcon: React.FC = () => (
  <svg
    width="15"
    height="15"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.8"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z" />
    <circle cx="12" cy="12" r="3" />
  </svg>
);

const formatDateTime = (value: string) => (value ? value.replace('T', ' ').slice(0, 16) : '-');

const dateOnly = (value: string) => {
  if (!value) return '-';
  const trimmed = value.trim();
  if (trimmed.includes(' ')) return trimmed.split(' ')[0];
  if (trimmed.includes('T')) return trimmed.split('T')[0];
  return trimmed;
};

export const SubscribersDialog: React.FC<SubscribersDialogProps> = ({
  isOpen,
  onClose,
  targetType,
  targetId,
  targetTitle,
}) => {
  const { lang } = useI18n();
  const [status, setStatus] = useState<'all' | 'active' | 'expired'>('all');
  const [searchInput, setSearchInput] = useState('');
  const [appliedSearch, setAppliedSearch] = useState('');
  const [view, setView] = useState<'table' | 'cards'>('table');
  const [page, setPage] = useState(1);
  const [selected, setSelected] = useState<SubscribedCompany | null>(null);
  const [showOpen, setShowOpen] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    setStatus('all');
    setSearchInput('');
    setAppliedSearch('');
    setPage(1);
    setSelected(null);
    setShowOpen(false);
  }, [isOpen, targetId]);

  useEffect(() => {
    if (!isOpen) return;
    const timer = setTimeout(() => {
      setAppliedSearch(searchInput.trim());
      setPage(1);
    }, 350);
    return () => clearTimeout(timer);
  }, [searchInput, isOpen]);

  const query: SubscribersQuery = {
    search: appliedSearch || undefined,
    page,
    status,
  };

  const { data, isFetching } = useSubscribers(targetType, targetId, query, isOpen);
  const items = data?.data ?? [];
  const total = data?.meta?.total ?? 0;
  const totalPages = data?.meta?.totalPages ?? 1;

  const statusLabel = (subscriber: SubscribedCompany) => {
    if (subscriber.status === 'active') return appT(lang, 'active');
    if (subscriber.status === 'expired') return appT(lang, 'expired');
    if (subscriber.status === 'un_active' || subscriber.status === 'inactive')
      return appT(lang, 'inactive');
    return subscriber.statusLabel || subscriber.status || '-';
  };

  const periodLabel = (period: string) => {
    const value = period.toLowerCase().trim();
    if (value === 'year' || value === 'yearly' || value === 'annual') return appT(lang, 'yearUnit');
    if (value === 'month' || value === 'monthly') return appT(lang, 'monthUnit');
    if (value === 'day' || value === 'daily') return appT(lang, 'dayUnit');
    return period;
  };

  const openShow = (subscriber: SubscribedCompany) => {
    setSelected(subscriber);
    setShowOpen(true);
  };

  const headers = [
    appT(lang, 'company'),
    appT(lang, 'packageColumn'),
    appT(lang, 'subscriptionDate'),
    appT(lang, 'expirationDate'),
    appT(lang, 'daysRemaining'),
    appT(lang, 'autoRenew'),
    appT(lang, 'status'),
    appT(lang, 'actions'),
  ];

  return (
    <>
      <DsDialog isOpen={isOpen} onClose={onClose} maxWidth={960} dir={lang === 'ar' ? 'rtl' : 'ltr'} className="subs-dialog">
        <div className="ds-dialog__header">
          <div className="subs-dialog__title-box">
            <div className="subs-dialog__icon">
              <UsersIcon />
            </div>
            <div className="ds-dialog__heading">
              <h3 className="ds-dialog__title">{appT(lang, 'subscribersList')}</h3>
              {targetTitle ? (
                <span className="ds-dialog__subtitle">
                  {appT(lang, 'subscribedIn')}: {targetTitle}
                </span>
              ) : null}
            </div>
          </div>
          <button type="button" className="ds-dialog__close" aria-label={appT(lang, 'close')} onClick={onClose}>
            <CloseIcon />
          </button>
        </div>

        <div className="subs-dialog__toolbar">
          <div className="subs-dialog__search">
            <SearchIcon />
            <input
              type="text"
              className="ds-control subs-dialog__search-input"
              placeholder={appT(lang, 'searchSubscribers')}
              value={searchInput}
              onChange={(event) => setSearchInput(event.target.value)}
            />
          </div>
          <div className="subs-dialog__toolbar-end">
            <div className="subs-dialog__segmented">
              <button
                type="button"
                className={`subs-dialog__segment${status === 'all' ? ' is-active' : ''}`}
                onClick={() => {
                  if (status === 'all') return;
                  setStatus('all');
                  setPage(1);
                }}
              >
                <span>{appT(lang, 'allSubscribers')}</span>
              </button>
              <button
                type="button"
                className={`subs-dialog__segment${status === 'active' ? ' is-active' : ''}`}
                onClick={() => {
                  if (status === 'active') return;
                  setStatus('active');
                  setPage(1);
                }}
              >
                <span>{appT(lang, 'activeSubscribers')}</span>
              </button>
              <button
                type="button"
                className={`subs-dialog__segment${status === 'expired' ? ' is-active' : ''}`}
                onClick={() => {
                  if (status === 'expired') return;
                  setStatus('expired');
                  setPage(1);
                }}
              >
                <span>{appT(lang, 'expiredSubscribers')}</span>
              </button>
            </div>
            <div className="subs-dialog__segmented">
              <button
                type="button"
                className={`subs-dialog__segment subs-dialog__segment--icon${view === 'table' ? ' is-active' : ''}`}
                title={appT(lang, 'tableView')}
                onClick={() => setView('table')}
              >
                <TableIcon />
              </button>
              <button
                type="button"
                className={`subs-dialog__segment subs-dialog__segment--icon${view === 'cards' ? ' is-active' : ''}`}
                title={appT(lang, 'cardsView')}
                onClick={() => setView('cards')}
              >
                <CardsIcon />
              </button>
            </div>
          </div>
        </div>

        <div className="ds-dialog__body subs-dialog__body">
          {isFetching ? (
            <SkeletonDataTable
              headers={headers.map((title) => ({ title }))}
              rowCount={5}
            />
          ) : view === 'table' ? (
            <>
              <table className="subs-dialog__table text-no-wrap">
                <colgroup>
                  <col style={{ width: '25%' }} />
                  <col style={{ width: '18%' }} />
                  <col style={{ width: '14%' }} />
                  <col style={{ width: '14%' }} />
                  <col style={{ width: '11%' }} />
                  <col style={{ width: '8%' }} />
                  <col style={{ width: '8%' }} />
                  <col style={{ width: '6%' }} />
                </colgroup>
                <thead>
                  <tr>
                    {headers.map((title) => (
                      <th key={title}>{title}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {items.length === 0 ? (
                    <tr>
                      <td colSpan={8} style={{ textAlign: 'center', padding: '32px' }}>
                        {appT(lang, 'noSubscribersFound')}
                      </td>
                    </tr>
                  ) : (
                    items.map((subscriber) => {
                      const remaining = subscriber.remainingDays;
                      return (
                        <tr key={subscriber.id} onClick={() => openShow(subscriber)}>
                          <td>
                            <div className="subs-cell">
                              <span className="subs-cell__name">{subscriber.companyName || '-'}</span>
                              <div className="subs-cell__meta">
                                {subscriber.ownerName ? (
                                  <span className="subs-cell__owner">{subscriber.ownerName}</span>
                                ) : null}
                                {subscriber.phone ? (
                                  <span className="subs-cell__ltr">{subscriber.phone}</span>
                                ) : null}
                              </div>
                              {subscriber.email ? (
                                <span className="subs-cell__email">{subscriber.email}</span>
                              ) : null}
                            </div>
                          </td>
                          <td>
                            <div className="subs-cell">
                              <span className="subs-cell__package">{subscriber.packageTitle || '-'}</span>
                              <span className="subs-cell__price">
                                {subscriber.price} {appT(lang, 'sar')}{' '}
                                {subscriber.period ? (
                                  <span className="subs-cell__muted"> / {periodLabel(subscriber.period)}</span>
                                ) : null}
                              </span>
                              {targetType === 'addon' && subscriber.quantity !== null ? (
                                <span className="subs-cell__muted">
                                  {appT(lang, 'quantity')}: {subscriber.quantity}
                                </span>
                              ) : null}
                            </div>
                          </td>
                          <td>
                            <span className="subs-cell__date">{formatDateTime(subscriber.startDate)}</span>
                          </td>
                          <td>
                            <span className="subs-cell__date">{formatDateTime(subscriber.endDate)}</span>
                          </td>
                          <td>
                            {remaining !== null ? (
                              <span
                                className={`ds-pill${
                                  remaining <= 0
                                    ? ' ds-pill--destructive'
                                    : remaining <= 7
                                      ? ' ds-pill--warning'
                                      : ''
                                }`}
                              >
                                {remaining} {appT(lang, 'dayUnit')}
                              </span>
                            ) : (
                              <span className="subs-cell__muted">-</span>
                            )}
                          </td>
                          <td>
                            <span className={`ds-pill${subscriber.isAutoRenew ? ' ds-pill--success' : ''}`}>
                              {subscriber.isAutoRenew ? appT(lang, 'yes') : appT(lang, 'no')}
                            </span>
                          </td>
                          <td>
                            <div
                              className={`ds-pill${
                                subscriber.status === 'active'
                                  ? ' ds-pill--success'
                                  : subscriber.status === 'expired'
                                    ? ' ds-pill--destructive'
                                    : ''
                              }`}
                            >
                              <span className="ds-pill__dot" />
                              <span>{statusLabel(subscriber)}</span>
                            </div>
                          </td>
                          <td>
                            <button
                              type="button"
                              className="subs-dialog__action"
                              title={appT(lang, 'view')}
                              aria-label={appT(lang, 'view')}
                              onClick={(event) => {
                                event.stopPropagation();
                                openShow(subscriber);
                              }}
                            >
                              <EyeIcon />
                            </button>
                          </td>
                        </tr>
                      );
                    })
                  )}
                </tbody>
              </table>
              <TablePagination
                page={page}
                itemsPerPage={10}
                totalItems={total}
                totalPages={totalPages}
                loading={isFetching}
                onChange={setPage}
              />
            </>
          ) : (
            <div className="subs-dialog__cards">
              {items.length === 0 ? (
                <div className="subs-dialog__empty">
                  <span>{appT(lang, 'noSubscribersFound')}</span>
                </div>
              ) : (
                <div className="subs-dialog__cards-list">
                  {items.map((subscriber) => {
                    const remaining = subscriber.remainingDays;
                    return (
                      <div key={subscriber.id} className="subs-card" onClick={() => openShow(subscriber)}>
                        <div className="subs-card__top">
                          <div className="subs-card__entity">
                            <div className="subs-card__avatar">
                              {subscriber.companyName.trim().charAt(0).toUpperCase() || '?'}
                            </div>
                            <div className="subs-card__info">
                              <h4 className="subs-card__name">{subscriber.companyName || '-'}</h4>
                              <p className="subs-card__package">{subscriber.packageTitle || '-'}</p>
                            </div>
                          </div>
                          <div
                            className={`ds-pill${
                              subscriber.status === 'active'
                                ? ' ds-pill--success'
                                : subscriber.status === 'expired'
                                  ? ' ds-pill--destructive'
                                  : ''
                            }`}
                          >
                            <span className="ds-pill__dot" />
                            <span>{statusLabel(subscriber)}</span>
                          </div>
                        </div>
                        <div className="subs-card__metrics">
                          <div className="subs-card__metric">
                            <span className="subs-card__metric-label">{appT(lang, 'subscriptionStart')}</span>
                            <span className="subs-card__metric-value">{dateOnly(subscriber.startDate)}</span>
                          </div>
                          <div className="subs-card__metric">
                            <span className="subs-card__metric-label">{appT(lang, 'subscriptionEnd')}</span>
                            <span className="subs-card__metric-value">{dateOnly(subscriber.endDate)}</span>
                          </div>
                          <div className="subs-card__metric">
                            <span className="subs-card__metric-label">{appT(lang, 'daysRemaining')}</span>
                            <span
                              className={`subs-card__metric-value subs-card__metric-value--remaining${
                                (remaining ?? 99) <= 7 ? ' is-urgent' : ''
                              }`}
                            >
                              {remaining ?? '-'} {appT(lang, 'dayUnit')}
                            </span>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
              <div className="subs-dialog__cards-pagination">
                <TablePagination
                  page={page}
                  itemsPerPage={10}
                  totalItems={total}
                  totalPages={totalPages}
                  loading={isFetching}
                  onChange={setPage}
                />
              </div>
            </div>
          )}
        </div>
      </DsDialog>

      <SubscriberShowDialog
        isOpen={showOpen}
        onClose={() => setShowOpen(false)}
        subscriber={selected}
      />
    </>
  );
};
