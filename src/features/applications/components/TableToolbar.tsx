import React from 'react';
import { useI18n } from '@/i18n/useI18n';
import { appT, type AppLabelKey } from '../i18n';

export interface TableToolbarProps {
  value: string;
  onChange: (value: string) => void;
  onSearch: (value: string) => void;
  totalCount: number;
  countLabel: AppLabelKey;
  searchPlaceholder: AppLabelKey;
}

export const TableToolbar: React.FC<TableToolbarProps> = ({
  value,
  onChange,
  onSearch,
  totalCount,
  countLabel,
  searchPlaceholder,
}) => {
  const { lang } = useI18n();
  const placeholder = appT(lang, searchPlaceholder);

  return (
    <div className="table-toolbar">
      <div className="table-toolbar__search">
        <div className="table-toolbar__search-box">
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
          <input
            type="search"
            className="table-toolbar__search-input"
            placeholder={placeholder}
            aria-label={placeholder}
            value={value}
            onChange={(event) => onChange(event.target.value)}
            onKeyUp={(event) => {
              if (event.key === 'Enter') onSearch(value);
            }}
          />
          {value ? (
            <button
              type="button"
              className="table-toolbar__clear-btn"
              aria-label={appT(lang, 'clearSearch')}
              onClick={() => {
                onChange('');
                onSearch('');
              }}
            >
              <svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden="true">
                <path d="M9 3L3 9M3 3l6 6" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
              </svg>
            </button>
          ) : null}
        </div>
      </div>
      <div className="table-toolbar__end-group">
        <div className="table-toolbar__count">
          <span>
            {totalCount} {appT(lang, countLabel)}
          </span>
        </div>
      </div>
    </div>
  );
};
