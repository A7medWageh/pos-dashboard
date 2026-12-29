import React from 'react';
import { useI18n } from '@/i18n/useI18n';
import { TopPageRow } from '../types/googleAnalytics.types';
import { AnalyticsWidgetCard } from './AnalyticsWidgetCard';

interface AnalyticsTopPagesWidgetProps {
  rows: TopPageRow[];
  isLoading: boolean;
  error?: string | null;
  onRetry: () => void;
}

const numberFormat = new Intl.NumberFormat('en-US');
const formatNumber = (value: number) => numberFormat.format(value);

const truncate = (value: string, length = 40) =>
  value.length <= length ? value : `${value.substring(0, length)}...`;

export const AnalyticsTopPagesWidget: React.FC<AnalyticsTopPagesWidgetProps> = ({
  rows,
  isLoading,
  error,
  onRetry,
}) => {
  const { tk } = useI18n();

  return (
    <AnalyticsWidgetCard
      title={tk('ga_top_pages_title')}
      isLoading={isLoading}
      error={error}
      isEmpty={rows.length === 0}
      onRetry={onRetry}
      minHeight={250}
    >
      <div className="overflow-x-auto">
        <table className="w-full border-collapse whitespace-nowrap">
          <thead>
            <tr className="text-[12px] font-medium text-[color:var(--ga-muted)]">
              <th className="h-[38px] px-4 text-[12px] font-medium uppercase tracking-[0.17px] text-start">{tk('ga_page_path')}</th>
              <th className="h-[38px] px-4 text-[12px] font-medium uppercase tracking-[0.17px] text-start">{tk('ga_page_title')}</th>
              <th className="h-[38px] px-4 text-[12px] font-medium uppercase tracking-[0.17px] text-end">{tk('ga_views_page')}</th>
              <th className="h-[38px] px-4 text-[12px] font-medium uppercase tracking-[0.17px] text-end">{tk('ga_visitors')}</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((row, index) => (
              <tr key={`${row.path}-${index}`} className="border-t border-[color:var(--ga-border)]">
                <td
                  className="h-[34px] px-4 font-mono text-[13px] text-[color:var(--ga-primary)] truncate"
                  style={{ maxWidth: 140, overflow: 'hidden', textOverflow: 'ellipsis' }}
                  title={row.path}
                >
                  {row.path}
                </td>
                <td
                  className="h-[34px] px-4 text-[14px] leading-5 text-[color:var(--ga-fg)] font-medium"
                  style={{ maxWidth: 220, overflow: 'hidden', textOverflow: 'ellipsis' }}
                  title={row.title}
                >
                  {row.title && row.title.length > 40 ? truncate(row.title) : row.title}
                </td>
                <td className="h-[34px] px-4 text-[14px] leading-5 text-end font-bold text-[color:var(--ga-fg)]">
                  {formatNumber(row.pageViews)}
                </td>
                <td className="h-[34px] px-4 text-[14px] leading-5 text-end font-medium text-[color:var(--ga-muted)]">
                  {formatNumber(row.visitors)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </AnalyticsWidgetCard>
  );
};
