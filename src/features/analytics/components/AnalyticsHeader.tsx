import React, { useEffect, useState } from 'react';
import { Card } from '@/components/ui/Card';
import { useI18n } from '@/i18n/useI18n';
import { AnalyticsPeriod, AnalyticsQuery } from '../types/googleAnalytics.types';
import { MdiIcon } from './MdiIcon';
import { GaSpinner } from './GaSpinner';

interface RealtimeState {
  activeVisitors: number | null;
  isLoading: boolean;
  isUnavailable: boolean;
  onRetry: () => void;
}

interface AnalyticsHeaderProps {
  query: AnalyticsQuery;
  onChange: (next: AnalyticsQuery) => void;
  isConfigured?: boolean;
  realtime: RealtimeState;
  onOpenSettings: () => void;
}

const PERIOD_KEYS: Array<{ value: AnalyticsPeriod; key: string }> = [
  { value: '30d', key: 'ga_period_30d' },
  { value: 'today', key: 'ga_period_today' },
  { value: 'yesterday', key: 'ga_period_yesterday' },
  { value: '7d', key: 'ga_period_7d' },
  { value: '14d', key: 'ga_period_14d' },
  { value: '90d', key: 'ga_period_90d' },
  { value: '6m', key: 'ga_period_6m' },
  { value: '12m', key: 'ga_period_12m' },
  { value: 'custom', key: 'ga_period_custom' },
];

export const AnalyticsHeader: React.FC<AnalyticsHeaderProps> = ({
  query,
  onChange,
  realtime,
  onOpenSettings,
}) => {
  const { tk } = useI18n();
  const [selectedPeriod, setSelectedPeriod] = useState<AnalyticsPeriod>(query.period);
  const [fromDate, setFromDate] = useState(query.from ?? '');
  const [toDate, setToDate] = useState(query.to ?? '');
  const [validationError, setValidationError] = useState('');

  useEffect(() => {
    setSelectedPeriod(query.period);
  }, [query.period]);

  useEffect(() => {
    setFromDate(query.from ?? '');
    setToDate(query.to ?? '');
  }, [query.from, query.to]);

  const handlePeriodChange = (value: AnalyticsPeriod) => {
    setSelectedPeriod(value);
    if (value !== 'custom') {
      setValidationError('');
      onChange({ period: value });
    }
  };

  const applyCustomRange = () => {
    setValidationError('');
    if (!fromDate || !toDate) {
      setValidationError(tk('filter_date_placeholder'));
      return;
    }
    if (fromDate > toDate) {
      setValidationError(`${tk('ga_from_date')} > ${tk('ga_to_date')}`);
      return;
    }
    onChange({ period: 'custom', from: fromDate, to: toDate });
  };

  const visitorsLabel =
    realtime.activeVisitors === null ? '0' : new Intl.NumberFormat('en-US').format(realtime.activeVisitors);

  return (
    <Card className="mb-6 ga-card" padding="none">
      <div className="p-4">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3 min-w-0">
            <span
              className="w-11 h-11 rounded-lg flex items-center justify-center shrink-0"
              style={{ backgroundColor: 'var(--ga-primary-soft)', color: 'var(--ga-primary)' }}
            >
              <MdiIcon name="chart-box-outline" size={24} />
            </span>
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <h1 className="text-[20px] leading-[1.5] font-bold text-[color:var(--ga-fg)] tracking-normal m-0">
                  {tk('google_analytics')}
                </h1>
                <div
                  className={`ga-live-pill inline-flex items-center gap-2 px-2 py-1 rounded-full text-[12px] font-medium ${
                    realtime.isUnavailable ? 'ga-live-pill--error' : ''
                  }`}
                  {...(realtime.isUnavailable
                    ? {
                        role: 'button',
                        tabIndex: 0,
                        title: tk('ga_realtime_retry'),
                        onClick: realtime.onRetry,
                        onKeyUp: (event: React.KeyboardEvent) => {
                          if (event.key === 'Enter') realtime.onRetry();
                        },
                      }
                    : {})}
                >
                  <span className="ga-live-dot" />
                  <span className="min-w-0">
                    {realtime.isLoading ? (
                      <GaSpinner size={10} width={2} />
                    ) : realtime.isUnavailable ? (
                      <span className="inline-flex items-center gap-1">
                        <span>{tk('ga_realtime_unavailable')}</span>
                        <MdiIcon name="refresh" size={12} />
                      </span>
                    ) : (
                      <>
                        <span className="font-bold mx-1">{visitorsLabel}</span>
                        <span>{tk('ga_active_visitors')}</span>
                      </>
                    )}
                  </span>
                </div>
              </div>
              <p className="text-[12px] leading-[1.375] text-[color:var(--ga-muted)] mt-1 mb-0">
                {tk('ga_realtime_subtitle')}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={onOpenSettings}
              title={tk('ga_settings_title')}
              aria-label={tk('ga_settings_title')}
              className="w-[38px] h-[38px] rounded-lg border text-[#6D788D] hover:bg-[#6D788D]/10 transition-colors flex items-center justify-center focus:outline-none focus:ring-2 focus:ring-[color:var(--ga-primary)]"
              style={{ borderColor: '#6D788D' }}
            >
              <MdiIcon name="cog-outline" size={20} />
            </button>

            <div className="relative min-w-[180px]">
              <select
                value={selectedPeriod}
                onChange={(event) => handlePeriodChange(event.target.value as AnalyticsPeriod)}
                className="ga-field appearance-none w-full pe-9 ps-9 h-[38px] text-[13px] font-medium text-[color:var(--ga-fg)] focus:outline-none focus:ring-2 focus:ring-[color:var(--ga-primary)] cursor-pointer"
                aria-label={tk('ga_period_custom')}
              >
                {PERIOD_KEYS.map((option) => (
                  <option key={option.value} value={option.value}>
                    {tk(option.key)}
                  </option>
                ))}
              </select>
              <span className="absolute start-2.5 top-1/2 -translate-y-1/2 pointer-events-none text-[color:var(--ga-muted)] flex items-center">
                <MdiIcon name="calendar-range" size={18} />
              </span>
              <span className="absolute end-2.5 top-1/2 -translate-y-1/2 pointer-events-none text-[color:var(--ga-muted)] flex items-center">
                <MdiIcon name="chevron-down" size={18} />
              </span>
            </div>

            {selectedPeriod === 'custom' && (
              <>
                <div className="relative min-w-[140px]">
                  <label className="absolute -top-2 start-2 px-1 bg-[color:var(--ga-card)] text-[11px] text-[color:var(--ga-muted)] z-10">
                    {tk('ga_from_date')}
                  </label>
                  <input
                    type="date"
                    value={fromDate}
                    onChange={(event) => setFromDate(event.target.value)}
                    aria-label={tk('ga_from_date')}
                    className="ga-field w-full px-2 h-[38px] text-[14px] text-[color:var(--ga-fg)] focus:outline-none focus:ring-2 focus:ring-[color:var(--ga-primary)]"
                  />
                </div>
                <div className="relative min-w-[140px]">
                  <label className="absolute -top-2 start-2 px-1 bg-[color:var(--ga-card)] text-[11px] text-[color:var(--ga-muted)] z-10">
                    {tk('ga_to_date')}
                  </label>
                  <input
                    type="date"
                    value={toDate}
                    onChange={(event) => setToDate(event.target.value)}
                    aria-label={tk('ga_to_date')}
                    className="ga-field w-full px-2 h-[38px] text-[14px] text-[color:var(--ga-fg)] focus:outline-none focus:ring-2 focus:ring-[color:var(--ga-primary)]"
                  />
                </div>
                <button
                  type="button"
                  onClick={applyCustomRange}
                  className="ga-primary-fill h-[38px] px-4 rounded-lg text-[14px] font-bold text-none transition-colors focus:outline-none focus:ring-2 focus:ring-offset-1 focus:ring-[color:var(--ga-primary)]"
                >
                  {tk('filter')}
                </button>
              </>
            )}
          </div>
        </div>

        {validationError && (
          <div
            role="alert"
            className="mt-3 mb-0 rounded-lg flex items-start justify-between gap-3 px-4 py-2 text-[color:var(--ga-destructive)]"
            style={{ backgroundColor: 'var(--ga-destructive-soft)' }}
          >
            <span className="inline-flex items-center gap-2 me-2 text-[12px] font-medium">
              <MdiIcon name="alert-circle-outline" size={18} />
              {validationError}
            </span>
            <button
              type="button"
              onClick={() => setValidationError('')}
              className="shrink-0 opacity-80 hover:opacity-100"
              aria-label={tk('close')}
            >
              <MdiIcon name="close" size={18} />
            </button>
          </div>
        )}
      </div>
    </Card>
  );
};
