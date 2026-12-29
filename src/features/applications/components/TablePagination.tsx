import React from 'react';
import { useI18n } from '@/i18n/useI18n';
import { appT } from '../i18n';

export interface TablePaginationProps {
  page: number;
  itemsPerPage: number;
  totalItems: number;
  totalPages?: number;
  loading?: boolean;
  onChange: (page: number) => void;
}

const ArrowPrev: React.FC = () => (
  <svg
    className="custom-arrow-icon flip-in-rtl"
    aria-hidden="true"
    width="14"
    height="14"
    viewBox="0 0 14 14"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      d="M8.75 3.5L5.25 7L8.75 10.5"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const ArrowNext: React.FC = () => (
  <svg
    className="custom-arrow-icon flip-in-rtl"
    aria-hidden="true"
    width="14"
    height="14"
    viewBox="0 0 14 14"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      d="M5.25 3.5L8.75 7L5.25 10.5"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export const TablePagination: React.FC<TablePaginationProps> = ({
  page,
  itemsPerPage,
  totalItems,
  totalPages,
  loading = false,
  onChange,
}) => {
  const { lang } = useI18n();

  const lastPage =
    totalPages && totalPages > 1
      ? totalPages
      : totalItems && itemsPerPage
        ? Math.max(1, Math.ceil(totalItems / itemsPerPage))
        : 1;

  const pages: (number | '...')[] = (() => {
    if (lastPage <= 7) {
      return Array.from({ length: lastPage }, (_, index) => index + 1);
    }
    if (page <= 3) return [1, 2, 3, 4, '...', lastPage];
    if (page >= lastPage - 2) {
      return [1, '...', lastPage - 3, lastPage - 2, lastPage - 1, lastPage];
    }
    return [1, '...', page - 1, page, page + 1, '...', lastPage];
  })();

  const goTo = (nextPage: number) => {
    if (loading || nextPage < 1 || nextPage > lastPage || nextPage === page) return;
    onChange(nextPage);
  };

  const start = totalItems ? (page - 1) * itemsPerPage + 1 : 0;
  const end = totalItems ? Math.min(page * itemsPerPage, totalItems) : 0;

  return (
    <nav
      className="custom-table-pagination"
      aria-label={appT(lang, 'paginationLabel')}
    >
      <div className="custom-pagination-info">
        <span>{appT(lang, 'showing')}</span>
        <span dir="ltr">
          {start}-{end}
        </span>
        <span>{appT(lang, 'ofTotal')}</span>
        <span dir="ltr">{totalItems}</span>
      </div>
      <div className="custom-pagination-controls">
        <button
          type="button"
          className="custom-page-arrow"
          disabled={loading || page <= 1}
          aria-label={appT(lang, 'previousPage')}
          onClick={() => goTo(page - 1)}
        >
          <ArrowPrev />
        </button>
        <div className="custom-page-numbers">
          {pages.map((item, index) =>
            item === '...' ? (
              <span key={`ellipsis-${index}`} className="custom-page-ellipsis" aria-hidden="true">
                ...
              </span>
            ) : (
              <button
                key={item}
                type="button"
                className={`custom-page-num${page === item ? ' custom-page-num--active' : ''}`}
                aria-current={page === item ? 'page' : undefined}
                onClick={() => goTo(item)}
              >
                {item}
              </button>
            )
          )}
        </div>
        <button
          type="button"
          className="custom-page-arrow"
          disabled={loading || page >= lastPage}
          aria-label={appT(lang, 'nextPage')}
          onClick={() => goTo(page + 1)}
        >
          <ArrowNext />
        </button>
      </div>
    </nav>
  );
};
