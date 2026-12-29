import React from 'react';
import { useI18n } from '@/i18n/useI18n';

export interface PageHeaderProps {
  parent?: string;
  current?: string;
  title: string;
  subtitle?: string;
  action?: React.ReactNode;
  breadcrumbs?: string[];
  actionLabel?: string;
  onAction?: () => void;
}

export const PageHeader: React.FC<PageHeaderProps> = ({
  parent = '',
  current,
  title,
  subtitle,
  action,
  breadcrumbs,
  actionLabel,
  onAction,
}) => {
  const { isRtl } = useI18n();
  const sep = isRtl ? '‹' : '›';

  return (
    <div className="page-header">
      <div className="page-header__breadcrumb">
        {breadcrumbs && breadcrumbs.length > 0 ? (
          breadcrumbs.map((crumb, index) => {
            const isCurrent = index === breadcrumbs.length - 1;
            return (
              <React.Fragment key={index}>
                <span
                  className={
                    isCurrent ? 'page-header__breadcrumb-current' : 'page-header__breadcrumb-parent'
                  }
                  aria-current={isCurrent ? 'page' : undefined}
                >
                  {crumb}
                </span>
                {!isCurrent && (
                  <span className="page-header__breadcrumb-sep" aria-hidden="true">
                    {sep}
                  </span>
                )}
              </React.Fragment>
            );
          })
        ) : (
          <>
            <span className="page-header__breadcrumb-parent">{parent}</span>
            <span className="page-header__breadcrumb-sep" aria-hidden="true">
              {sep}
            </span>
            <span className="page-header__breadcrumb-current" aria-current="page">
              {current ?? title}
            </span>
          </>
        )}
      </div>
      <div className="page-header__row">
        <div className="page-header__title-group">
          <h1 className="page-header__title">{title}</h1>
          {subtitle ? <p className="page-header__subtitle">{subtitle}</p> : null}
        </div>
        {action ? (
          <div className="page-header__action">{action}</div>
        ) : actionLabel ? (
          <div className="page-header__action">
            <button type="button" className="page-header__btn" onClick={onAction}>
              <svg
                className="page-header__btn-icon"
                aria-hidden="true"
                width="14"
                height="14"
                viewBox="0 0 14 14"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M7 2.91666V11.0833M2.91666 7H11.0833"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              <span className="page-header__btn-text">{actionLabel}</span>
            </button>
          </div>
        ) : null}
      </div>
    </div>
  );
};
