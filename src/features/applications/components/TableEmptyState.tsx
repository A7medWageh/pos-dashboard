import React from 'react';
import { mdiDatabaseSearchOutline } from '@mdi/js';
import { useI18n } from '@/i18n/useI18n';
import { appT } from '../i18n';

export interface TableEmptyStateProps {
  title?: string;
  hint?: string;
}

export const TableEmptyState: React.FC<TableEmptyStateProps> = ({ title, hint }) => {
  const { lang } = useI18n();
  const resolvedTitle = title ?? appT(lang, 'noDataAvailable');
  const resolvedHint = hint ?? appT(lang, 'tableEmptyHint');

  return (
    <div className="table-empty-state" role="status">
      <span className="table-empty-state__icon" aria-hidden="true">
        <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
          <path d={mdiDatabaseSearchOutline} />
        </svg>
      </span>
      <p className="table-empty-state__title">{resolvedTitle}</p>
      {resolvedHint ? <p className="table-empty-state__hint">{resolvedHint}</p> : null}
    </div>
  );
};
