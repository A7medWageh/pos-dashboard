import React, { useCallback, useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { PageHeader } from '@/components/layout/PageHeader';
import { TablePagination } from '@/features/applications/components/TablePagination';
import { tr } from '@/i18n';
import { useNewsletterSubscribers } from '../hooks/useNewsletter';
import { formatNewsletterDate, NEWSLETTER_PER_PAGE } from '../services/newsletterService';
import { NewsletterPageData, NewsletterSubscriber } from '../types/newsletter.types';
import { NewsletterDetailsDialog } from '../components/NewsletterDetailsDialog';
import '../newsletter.css';

const HEADERS: (string | null)[] = [
  null,
  'الرقم التعريفي',
  'البريد الالكتروني',
  'الحالة',
  'تم الانشاء  في',
  'الاجراءات',
];

const PlusIcon: React.FC = () => (
  <svg
    aria-hidden="true"
    width="21"
    height="21"
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path fill="currentColor" d="M19 13h-6v6h-2v-6H5v-2h6V5h2v6h6v2Z" />
  </svg>
);

const SearchIcon: React.FC = () => (
  <svg
    className="table-toolbar__search-icon"
    aria-hidden="true"
    width="14"
    height="14"
    viewBox="0 0 14 14"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      d="M6.125 10.5C8.54125 10.5 10.5 8.54125 10.5 6.125C10.5 3.70875 8.54125 1.75 6.125 1.75C3.70875 1.75 1.75 3.70875 1.75 6.125C1.75 8.54125 3.70875 10.5 6.125 10.5Z"
      stroke="currentColor"
      strokeWidth="1.2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M12.25 12.25L9.21667 9.21667"
      stroke="currentColor"
      strokeWidth="1.2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const ClearIcon: React.FC = () => (
  <svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden="true">
    <path d="M9 3L3 9M3 3l6 6" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
  </svg>
);

const EyeIcon: React.FC = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="14"
    height="14"
    viewBox="0 0 14 14"
    fill="none"
    aria-hidden="true"
  >
    <path
      d="M8.75 7C8.75 7.46413 8.56563 7.90925 8.23744 8.23744C7.90925 8.56563 7.46413 8.75 7 8.75C6.53587 8.75 6.09075 8.56563 5.76256 8.23744C5.43437 7.90925 5.25 7.46413 5.25 7C5.25 6.53587 5.43437 6.09075 5.76256 5.76256C6.09075 5.43437 6.53587 5.25 7 5.25C7.46413 5.25 7.90925 5.43437 8.23744 5.76256C8.56563 6.09075 8.75 6.53587 8.75 7Z"
      stroke="currentColor"
      strokeWidth="1.16667"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M1.43384 6.99984C2.177 4.63325 4.38842 2.9165 7 2.9165C9.61217 2.9165 11.823 4.63325 12.5662 6.99984C11.823 9.36642 9.61217 11.0832 7 11.0832C4.38842 11.0832 2.177 9.36642 1.43384 6.99984Z"
      stroke="currentColor"
      strokeWidth="1.16667"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const EmailOutlineIcon: React.FC = () => (
  <svg
    aria-hidden="true"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      d="M22 6c0-1.1-.9-2-2-2H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2zm-2 0-8 5-8-5zm0 12H4V8l8 5 8-5z"
      fill="currentColor"
    />
  </svg>
);

const HeaderRow: React.FC = () => (
  <thead>
    <tr>
      {HEADERS.map((header, index) => (
        <th key={index}>
          <div className="newsletter-table__th-content">
            <span>{header ? tr(header) : ''}</span>
          </div>
        </th>
      ))}
    </tr>
  </thead>
);

const SkeletonTable: React.FC = () => (
  <div className="newsletter-table__scroll">
    <table className="newsletter-data-table newsletter-skeleton-table">
      <HeaderRow />
      <tbody>
        {Array.from({ length: 7 }).map((_, row) => (
          <tr key={row}>
            {HEADERS.map((__, col) => (
              <td key={col}>
                <div className="skeleton-cell" />
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  </div>
);

const EmptyTable: React.FC = () => (
  <div className="newsletter-table__scroll">
    <table className="newsletter-data-table">
      <HeaderRow />
      <tbody>
        <tr className="newsletter-table__no-data-row">
          <td colSpan={HEADERS.length}>
            <div className="ds-empty">
              <span className="ds-empty__icon">
                <EmailOutlineIcon />
              </span>
              <p className="ds-empty__title">{tr('لا يوجد بيانات')}</p>
              <p className="ds-empty__hint">{tr('جرّب تعديل البحث أو أضف عنصرًا جديدًا')}</p>
            </div>
          </td>
        </tr>
      </tbody>
    </table>
  </div>
);

export const WebsiteNewsletterPage: React.FC = () => {
  const [search, setSearch] = useState('');
  const [appliedSearch, setAppliedSearch] = useState('');
  const [page, setPage] = useState(1);
  const [selected, setSelected] = useState<NewsletterSubscriber | null>(null);

  const query = useNewsletterSubscribers(appliedSearch, page);

  // The live page keeps the previously loaded rows when a request fails (search
  // errors are only logged), so remember the last successful payload.
  const lastData = useRef<NewsletterPageData | null>(null);
  useEffect(() => {
    if (query.data) lastData.current = query.data;
  }, [query.data]);

  const data = query.data ?? lastData.current;
  const items = data?.items ?? [];
  const total = data?.total ?? 0;
  const isLoading = query.isFetching;

  const submitSearch = useCallback(() => {
    if (page !== 1) {
      setPage(1);
      setAppliedSearch(search);
      return;
    }
    if (search === appliedSearch) {
      void query.refetch();
      return;
    }
    setAppliedSearch(search);
  }, [page, search, appliedSearch, query]);

  const clearSearch = () => {
    setSearch('');
    if (page !== 1) {
      setPage(1);
      setAppliedSearch('');
    } else if (appliedSearch === '') {
      void query.refetch();
    } else {
      setAppliedSearch('');
    }
  };

  return (
    <div className="newsletter-page">
      <PageHeader
        breadcrumbs={[tr('الرئيسية'), tr('الموقع الإلكتروني'), tr('النشرة البريدية')]}
        title={tr('النشرة البريدية')}
      />

      <div className="newsletter-table-wrapper">
        <div className="newsletter-table-card newsletterList">
          <div className="table-toolbar">
            <div className="table-toolbar__search">
              <div className="table-toolbar__search-box">
                <SearchIcon />
                <input
                  type="search"
                  className="table-toolbar__search-input"
                  placeholder={tr('بحث')}
                  aria-label={tr('بحث')}
                  value={search}
                  onChange={(event) => setSearch(event.target.value)}
                  onKeyUp={(event) => {
                    if (event.key === 'Enter') submitSearch();
                  }}
                />
                {search ? (
                  <button
                    type="button"
                    className="table-toolbar__clear-btn"
                    aria-label={tr('مسح البحث')}
                    onClick={clearSearch}
                  >
                    <ClearIcon />
                  </button>
                ) : null}
              </div>
            </div>
            <div className="table-toolbar__end-group" />
          </div>

          {isLoading ? (
            <SkeletonTable />
          ) : items.length === 0 ? (
            <EmptyTable />
          ) : (
            <div className="newsletter-table__scroll">
              <table className="newsletter-data-table">
                <HeaderRow />
                <tbody>
                  {items.map((subscriber) => (
                    <tr key={subscriber.id}>
                      <td>
                        <div
                          className="show_icon"
                          role="button"
                          tabIndex={0}
                          aria-label={tr('عرض')}
                          onClick={() => setSelected(subscriber)}
                          onKeyDown={(event) => {
                            if (event.key === 'Enter' || event.key === ' ') {
                              event.preventDefault();
                              setSelected(subscriber);
                            }
                          }}
                        >
                          <PlusIcon />
                        </div>
                      </td>
                      <td>
                        <span className="newsletter-table__muted view_item">
                          {subscriber.id}
                        </span>
                      </td>
                      <td>
                        <span className="newsletter-table__email">{subscriber.email}</span>
                      </td>
                      <td>
                        <span
                          className={`newsletter-table__status ${
                            subscriber.isActive ? 'is-active' : 'is-inactive'
                          }`}
                        >
                          <span className="newsletter-table__status-dot" />
                          {subscriber.isActive ? tr('نشط') : tr('غير نشط')}
                        </span>
                      </td>
                      <td>
                        <span className="newsletter-table__muted">
                          {formatNewsletterDate(subscriber.createdAt, 'short')}
                        </span>
                      </td>
                      <td>
                        <div className="view_item">
                          <div className="table-actions">
                            <Link
                              to={`/newsletter/view/${subscriber.id}`}
                              className="table-actions__btn table-actions__btn--view"
                              aria-label={tr('عرض')}
                            >
                              <EyeIcon />
                            </Link>
                          </div>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {!isLoading && items.length > 0 ? (
            <TablePagination
              page={page}
              itemsPerPage={NEWSLETTER_PER_PAGE}
              totalItems={total}
              loading={false}
              onChange={setPage}
            />
          ) : null}
        </div>
      </div>

      <NewsletterDetailsDialog subscriber={selected} onClose={() => setSelected(null)} />
    </div>
  );
};
