import React from 'react';
import { useI18n } from '@/i18n/useI18n';
import { CountryRow } from '../types/googleAnalytics.types';
import { AnalyticsWidgetCard } from './AnalyticsWidgetCard';
import { MdiIcon } from './MdiIcon';

interface AnalyticsCountriesWidgetProps {
  rows: CountryRow[];
  isLoading: boolean;
  error?: string | null;
  onRetry: () => void;
}

const numberFormat = new Intl.NumberFormat('en-US');
const formatNumber = (value: number) => numberFormat.format(value);

const flagUrl = (code: string): string | null => {
  if (!code || code === '(not set)') return null;
  return `https://flagcdn.com/24x18/${code.toLowerCase()}.png`;
};

export const AnalyticsCountriesWidget: React.FC<AnalyticsCountriesWidgetProps> = ({
  rows,
  isLoading,
  error,
  onRetry,
}) => {
  const { tk } = useI18n();

  return (
    <AnalyticsWidgetCard
      title={tk('ga_countries_title')}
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
              <th className="h-[38px] px-4 text-[12px] font-medium uppercase tracking-[0.17px] text-start">{tk('ga_country')}</th>
              <th className="h-[38px] px-4 text-[12px] font-medium uppercase tracking-[0.17px] text-end">{tk('ga_visitors')}</th>
              <th className="h-[38px] px-4 text-[12px] font-medium uppercase tracking-[0.17px] text-end">{tk('ga_sessions')}</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((row, index) => {
              const flag = flagUrl(row.countryCode);
              return (
                <tr key={`${row.countryCode}-${index}`} className="border-t border-[color:var(--ga-border)]">
                  <td className="h-[34px] px-4">
                    <div className="flex items-center gap-2">
                      {flag ? (
                        <img
                          src={flag}
                          alt={row.country}
                          width={20}
                          height={15}
                          className="rounded-sm border border-[color:var(--ga-border)] me-1 shrink-0"
                        />
                      ) : (
                        <span className="me-1 flex items-center text-[color:var(--ga-muted)] shrink-0">
                          <MdiIcon name="earth" size={20} />
                        </span>
                      )}
                      <span className="text-[14px] leading-5 font-medium text-[color:var(--ga-fg)]">
                        {row.country === '(not set)' ? tk('ga_not_set') : row.country}
                      </span>
                    </div>
                  </td>
                  <td className="h-[34px] px-4 text-[14px] leading-5 text-end font-bold text-[color:var(--ga-fg)]">
                    {formatNumber(row.visitors)}
                  </td>
                  <td className="h-[34px] px-4 text-[14px] leading-5 text-end font-medium text-[color:var(--ga-muted)]">
                    {formatNumber(row.sessions)}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </AnalyticsWidgetCard>
  );
};
