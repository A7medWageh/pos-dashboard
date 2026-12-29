import React, { useMemo } from 'react';
import ReactApexChart from 'react-apexcharts';
import type { ApexOptions } from 'apexcharts';
import { useI18n } from '@/i18n/useI18n';
import { useThemeStore } from '@/stores/themeStore';
import { UserTypeRow } from '../types/googleAnalytics.types';
import { AnalyticsWidgetCard } from './AnalyticsWidgetCard';

interface AnalyticsUserTypesWidgetProps {
  rows: UserTypeRow[];
  isLoading: boolean;
  error?: string | null;
  onRetry: () => void;
}

const PALETTE = ['#5F72FF', '#FF9F43', '#28C76F', '#FF5F5F'];

export const AnalyticsUserTypesWidget: React.FC<AnalyticsUserTypesWidgetProps> = ({
  rows,
  isLoading,
  error,
  onRetry,
}) => {
  const { tk } = useI18n();
  const theme = useThemeStore((state) => state.theme);
  const isDark = theme === 'dark';

  const labelFor = (type: string) => {
    if (type === 'new') return tk('ga_user_type_new');
    if (type === 'returning') return tk('ga_user_type_returning');
    return type;
  };

  const series = useMemo(() => rows.map((row) => row.visitors), [rows]);
  const labels = useMemo(() => rows.map((row) => labelFor(row.type)), [rows, tk]);
  const total = useMemo(() => series.reduce((sum, value) => sum + value, 0), [series]);

  const options = useMemo<ApexOptions>(() => {
    const nameColor = isDark ? '#a3aab8' : '#5f6577';
    return {
      chart: { type: 'donut', height: 290, fontFamily: 'Cairo, sans-serif', parentHeightOffset: 0 },
      colors: PALETTE,
      labels,
      stroke: { width: 0 },
      legend: { show: false },
      plotOptions: {
        pie: {
          donut: {
            size: '75%',
            labels: {
              show: true,
              name: {
                show: true,
                fontSize: '13px',
                fontFamily: 'Cairo, sans-serif',
                color: nameColor,
                offsetY: -10,
              },
              value: {
                show: true,
                fontSize: '26px',
                fontWeight: 700,
                color: isDark ? '#f5f7fb' : '#101828',
                fontFamily: 'Cairo, sans-serif',
                offsetY: 4,
                formatter: (value: string) => value,
              },
              total: {
                show: true,
                label: tk('ga_visitors'),
                color: nameColor,
                formatter: () => total.toString(),
              },
            },
          },
        },
      },
      dataLabels: {
        enabled: true,
        formatter: (percent: number) => `${Math.round(percent)}%`,
        style: {
          fontSize: '12px',
          fontWeight: 600,
          colors: ['#fff'],
          fontFamily: 'Cairo, sans-serif',
        },
        dropShadow: { enabled: false },
      },
      tooltip: { theme: isDark ? 'dark' : 'light', style: { fontFamily: 'Cairo, sans-serif' } },
    };
  }, [labels, total, isDark, tk]);

  return (
    <AnalyticsWidgetCard
      title={tk('ga_user_types_title')}
      isLoading={isLoading}
      error={error}
      isEmpty={rows.length === 0}
      onRetry={onRetry}
      minHeight={290}
    >
      <div className="flex flex-col justify-between h-full pb-4">
        <div className="flex items-center justify-center my-auto" style={{ minHeight: 290 }}>
          <ReactApexChart
            type="donut"
            height={290}
            width="100%"
            options={options}
            series={series}
            key={`${isDark}-${labels.join('|')}`}
          />
        </div>
        <div className="flex items-center justify-center flex-wrap gap-6 pt-3">
          {rows.map((row, index) => (
            <div key={`${row.type}-${index}`} className="flex items-center gap-2">
              <span className="ga-legend-label">{labelFor(row.type)}</span>
              <span
                className="ga-legend-dot"
                style={{ backgroundColor: PALETTE[index % PALETTE.length] }}
              />
            </div>
          ))}
        </div>
      </div>
    </AnalyticsWidgetCard>
  );
};
