import React from 'react';
import { Button } from '@/components/ui/Button';
import { useI18n } from '@/i18n/useI18n';
import { AnalyticsOverview, AnalyticsStat } from '../types/googleAnalytics.types';
import { MdiIcon } from './MdiIcon';

interface AnalyticsOverviewWidgetProps {
  overview?: AnalyticsOverview;
  isLoading: boolean;
  error?: string | null;
  onRetry: () => void;
}

const numberFormat = new Intl.NumberFormat('en-US');

const formatNumber = (value: number | undefined) =>
  value === undefined || Number.isNaN(value) ? '0' : numberFormat.format(value);

const formatDuration = (seconds: number | undefined) => {
  if (!seconds || Number.isNaN(seconds)) return '0s';
  const rounded = Math.round(seconds);
  const minutes = Math.floor(rounded / 60);
  const remainder = rounded % 60;
  return minutes > 0 ? `${minutes}m ${remainder}s` : `${remainder}s`;
};

const formatPercent = (value: number | undefined) =>
  value === undefined || Number.isNaN(value) ? '0%' : `${value.toFixed(2)}%`;

type MetricColor = 'primary' | 'success' | 'info' | 'warning' | 'purple' | 'error' | 'teal';

const TONAL_VAR: Record<MetricColor, string> = {
  primary: 'var(--ga-primary)',
  success: 'var(--ga-success)',
  info: 'var(--ga-info)',
  warning: 'var(--ga-warning)',
  purple: 'var(--ga-purple)',
  error: 'var(--ga-error)',
  teal: 'var(--ga-teal)',
};

interface MetricCardConfig {
  key: string;
  titleKey: string;
  stat: AnalyticsStat;
  value: string;
  icon: string;
  color: MetricColor;
  isReverse?: boolean;
  wide?: boolean;
}

const SkeletonCard: React.FC = () => (
  <div className="ga-card border p-3 animate-pulse" style={{ borderColor: 'var(--ga-border)' }}>
    <div className="h-6 w-1/2 rounded bg-[color:var(--ga-border)] mb-3" />
    <div className="h-3 w-full rounded bg-[color:var(--ga-border)] mb-2" />
    <div className="h-3 w-4/5 rounded bg-[color:var(--ga-border)] mb-2" />
    <div className="h-3 w-3/5 rounded bg-[color:var(--ga-border)]" />
  </div>
);

export const AnalyticsOverviewWidget: React.FC<AnalyticsOverviewWidgetProps> = ({
  overview,
  isLoading,
  error,
  onRetry,
}) => {
  const { tk } = useI18n();

  if (isLoading) {
    return (
      <div className="mb-5">
        <div className="flex items-center justify-between mb-3">
          <h2 className="ga-overview-title">{tk('ga_overview_title')}</h2>
        </div>
        <div className="grid grid-cols-12 gap-4">
          {Array.from({ length: 7 }).map((_, index) => (
            <div key={index} className="col-span-12 sm:col-span-6 md:col-span-4 lg:col-span-3">
              <SkeletonCard />
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (error || !overview) {
    return (
      <div className="mb-5">
        <div className="flex items-center justify-between mb-3">
          <h2 className="ga-overview-title">{tk('ga_overview_title')}</h2>
        </div>
        <div className="ga-error-container flex flex-col items-center justify-center text-center p-6 mb-3">
          <h5 className="text-[14px] font-bold text-[color:var(--ga-fg)] mb-1">
            {tk('ga_error_fetch')}
          </h5>
          {error && (
            <p className="text-[12px] text-[color:var(--ga-muted)] max-w-[350px] mb-3">{error}</p>
          )}
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={onRetry}
            leftIcon={<MdiIcon name="refresh" size={16} />}
            className="px-4 font-medium"
          >
            {tk('ga_retry')}
          </Button>
        </div>
      </div>
    );
  }

  const cards: MetricCardConfig[] = [
    {
      key: 'visitors',
      titleKey: 'ga_visitors',
      stat: overview.visitors,
      value: formatNumber(overview.visitors.value),
      icon: 'account-group-outline',
      color: 'primary',
    },
    {
      key: 'newVisitors',
      titleKey: 'ga_new_visitors',
      stat: overview.newVisitors,
      value: formatNumber(overview.newVisitors.value),
      icon: 'account-plus-outline',
      color: 'success',
    },
    {
      key: 'sessions',
      titleKey: 'ga_sessions',
      stat: overview.sessions,
      value: formatNumber(overview.sessions.value),
      icon: 'clock-check-outline',
      color: 'info',
    },
    {
      key: 'pageViews',
      titleKey: 'ga_views_page',
      stat: overview.pageViews,
      value: formatNumber(overview.pageViews.value),
      icon: 'file-eye-outline',
      color: 'warning',
    },
    {
      key: 'duration',
      titleKey: 'ga_duration_session_average',
      stat: overview.averageSessionDuration,
      value: formatDuration(overview.averageSessionDuration.value),
      icon: 'timer-sand',
      color: 'purple',
      wide: true,
    },
    {
      key: 'bounce',
      titleKey: 'ga_rate_bounce',
      stat: overview.bounceRate,
      value: formatPercent(overview.bounceRate.value),
      icon: 'arrow-top-right-bold-box-outline',
      color: 'error',
      isReverse: true,
      wide: true,
    },
    {
      key: 'engagement',
      titleKey: 'ga_rate_engagement',
      stat: overview.engagementRate,
      value: formatPercent(overview.engagementRate.value),
      icon: 'heart-pulse',
      color: 'teal',
      wide: true,
    },
  ];

  const previousFormatted = (key: string, stat: AnalyticsStat) => {
    if (key === 'duration') return formatDuration(stat.previous);
    if (key === 'bounce' || key === 'engagement') return formatPercent(stat.previous);
    return formatNumber(stat.previous);
  };

  return (
    <div className="mb-5">
      <div className="flex items-center justify-between mb-3">
        <h2 className="ga-overview-title">{tk('ga_overview_title')}</h2>
      </div>
      <div className="grid grid-cols-12 gap-4">
        {cards.map((card) => {
          const growth = card.stat.growthRate ?? 0;
          const positive = card.isReverse ? growth <= 0 : growth >= 0;
          return (
            <div
              key={card.key}
              className={`col-span-12 sm:col-span-6 ${card.wide ? 'lg:col-span-4' : 'lg:col-span-3'}`}
            >
              <div className="h-full ga-card ga-stat-card">
                <div className="p-3 pb-1 flex items-center justify-between">
                  <span
                    className="w-9 h-9 rounded-full flex items-center justify-center shrink-0 ga-tonal"
                    style={{ color: TONAL_VAR[card.color] }}
                  >
                    <MdiIcon name={card.icon} size={20} />
                  </span>
                  <div
                    className="flex items-center font-bold text-[12px] leading-[1.375]"
                    style={{ color: positive ? 'var(--ga-success)' : 'var(--ga-error)' }}
                  >
                    <span>
                      {growth >= 0 ? '+' : ''}
                      {growth.toFixed(1)}%
                    </span>
                    <MdiIcon name={positive ? 'chevron-up' : 'chevron-down'} size={16} />
                  </div>
                </div>
                <div className="px-3 pt-1 pb-3">
                  <div className="text-[24px] leading-[32px] font-bold text-[color:var(--ga-fg)] my-1">
                    {card.value}
                  </div>
                  <div className="text-[12px] leading-[1.375] font-medium text-[color:var(--ga-muted)]">
                    {tk(card.titleKey)}
                  </div>
                  <div className="ga-divider-dashed mt-2 pt-2 text-[color:var(--ga-disabled)]">
                    <span>{tk('ga_previous_period')}: </span>
                    <span className="font-medium" style={{ color: 'var(--ga-muted)' }}>
                      {previousFormatted(card.key, card.stat)}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
