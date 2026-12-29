import React, { useMemo, useState } from 'react';
import { useI18n } from '@/i18n/useI18n';
import { TrafficSourcesData } from '../types/googleAnalytics.types';
import { AnalyticsWidgetCard } from './AnalyticsWidgetCard';
import { AnalyticsSegmentedControl } from './AnalyticsSegmentedControl';
import { MdiIcon } from './MdiIcon';

interface AnalyticsTrafficSourcesWidgetProps {
  data?: TrafficSourcesData;
  isLoading: boolean;
  error?: string | null;
  onRetry: () => void;
}

const numberFormat = new Intl.NumberFormat('en-US');
const formatNumber = (value: number) => numberFormat.format(value);

const iconFor = (channel: string) => {
  const normalized = channel.toLowerCase();
  if (normalized.includes('search')) return 'magnify';
  if (normalized.includes('direct')) return 'ray-start-arrow';
  if (normalized.includes('social')) return 'share-variant-outline';
  if (normalized.includes('referral')) return 'link-variant';
  if (normalized.includes('email')) return 'email-outline';
  if (normalized.includes('video')) return 'video-outline';
  return 'chart-donut';
};

export const AnalyticsTrafficSourcesWidget: React.FC<AnalyticsTrafficSourcesWidgetProps> = ({
  data,
  isLoading,
  error,
  onRetry,
}) => {
  const { tk } = useI18n();
  const [tab, setTab] = useState<'channels' | 'sources'>('channels');

  const channels = data?.channels ?? [];
  const sources = data?.sources ?? [];

  const rows = useMemo(() => {
    const maxVisitors = Math.max(...channels.map((row) => row.visitors), 1);
    return channels.map((row) => ({
      ...row,
      percentage: maxVisitors > 0 ? Math.round((row.visitors / maxVisitors) * 100) : 0,
    }));
  }, [channels]);

  const isEmpty = tab === 'channels' ? channels.length === 0 : sources.length === 0;

  return (
    <AnalyticsWidgetCard
      title={tk('ga_traffic_sources_title')}
      isLoading={isLoading}
      error={error}
      isEmpty={isEmpty}
      onRetry={onRetry}
      minHeight={250}
      append={
        <AnalyticsSegmentedControl
          value={tab}
          onChange={(value) => setTab(value as 'channels' | 'sources')}
          options={[
            { value: 'channels', label: tk('ga_traffic_channels') },
            { value: 'sources', label: tk('ga_traffic_sources') },
          ]}
        />
      }
    >
      {tab === 'channels' ? (
        <div className="flex flex-col gap-3 py-1">
          {rows.map((row, index) => (
            <div key={`${row.channel}-${index}`} className="p-1 transition-opacity hover:opacity-90">
              <div className="flex items-center justify-between mb-1 gap-2">
                <div className="flex items-center gap-2 min-w-0">
                  <span className="shrink-0" style={{ color: 'var(--ga-primary)' }}>
                    <MdiIcon name={iconFor(row.channel)} size={16} />
                  </span>
                  <span className="text-[14px] leading-5 font-medium text-[color:var(--ga-fg)] truncate">
                    {row.channel}
                  </span>
                </div>
                <div className="flex items-center gap-1 shrink-0">
                  <span className="text-[14px] leading-5 font-bold text-[color:var(--ga-fg)]">
                    {formatNumber(row.visitors)}
                  </span>
                  <span className="text-[12px] leading-[1.375] text-[color:var(--ga-muted)] ms-1">
                    ({row.percentage}%)
                  </span>
                </div>
              </div>
              <div className="h-[5px] w-full rounded ga-track overflow-hidden">
                <div
                  className="h-full rounded transition-all"
                  style={{ width: `${row.percentage}%`, backgroundColor: 'var(--ga-primary)' }}
                />
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full border-collapse whitespace-nowrap">
            <thead>
              <tr className="text-[12px] font-medium text-[color:var(--ga-muted)]">
                <th className="h-[38px] px-4 text-[12px] font-medium uppercase tracking-[0.17px] text-start">{tk('ga_traffic_sources')}</th>
                <th className="h-[38px] px-4 text-[12px] font-medium uppercase tracking-[0.17px] text-end">{tk('ga_visitors')}</th>
                <th className="h-[38px] px-4 text-[12px] font-medium uppercase tracking-[0.17px] text-end">{tk('ga_sessions')}</th>
              </tr>
            </thead>
            <tbody>
              {sources.map((row, index) => (
                <tr
                  key={`${row.source}-${index}`}
                  className="border-t border-[color:var(--ga-border)]"
                >
                  <td className="h-[34px] px-4 text-[14px] leading-5 font-medium text-[color:var(--ga-fg)]">
                    {row.source}
                  </td>
                  <td className="h-[34px] px-4 text-[14px] leading-5 text-end font-bold text-[color:var(--ga-fg)]">
                    {formatNumber(row.visitors)}
                  </td>
                  <td className="h-[34px] px-4 text-[14px] leading-5 text-end font-medium text-[color:var(--ga-muted)]">
                    {formatNumber(row.sessions)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </AnalyticsWidgetCard>
  );
};
