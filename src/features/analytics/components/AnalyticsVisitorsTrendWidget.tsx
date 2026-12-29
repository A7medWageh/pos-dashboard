import React, { useMemo } from 'react';
import ReactApexChart from 'react-apexcharts';
import type { ApexOptions } from 'apexcharts';
import { useI18n } from '@/i18n/useI18n';
import { useThemeStore } from '@/stores/themeStore';
import { TrendPoint } from '../types/googleAnalytics.types';
import { AnalyticsWidgetCard } from './AnalyticsWidgetCard';

interface AnalyticsVisitorsTrendWidgetProps {
  points: TrendPoint[];
  isLoading: boolean;
  error?: string | null;
  onRetry: () => void;
}

const formatTrendDate = (date: string, lang: string): string => {
  if (!date) return '';
  const parts = date.split('-');
  if (parts.length === 3) {
    const year = parseInt(parts[0] ?? '', 10);
    const month = parseInt(parts[1] ?? '', 10) - 1;
    const day = parseInt(parts[2] ?? '', 10);
    if (!Number.isNaN(year) && !Number.isNaN(month) && !Number.isNaN(day)) {
      return new Date(year, month, day).toLocaleDateString(lang === 'ar' ? 'ar-EG' : 'en-US', {
        day: 'numeric',
        month: 'short',
      });
    }
  }
  return date;
};

export const AnalyticsVisitorsTrendWidget: React.FC<AnalyticsVisitorsTrendWidgetProps> = ({
  points,
  isLoading,
  error,
  onRetry,
}) => {
  const { tk, lang } = useI18n();
  const theme = useThemeStore((state) => state.theme);
  const isDark = theme === 'dark';

  const series = useMemo(
    () => [
      { name: tk('ga_visitors'), data: points.map((point) => point.visitors) },
      { name: tk('ga_new_visitors'), data: points.map((point) => point.newVisitors) },
      { name: tk('ga_views_page'), data: points.map((point) => point.pageViews) },
    ],
    [points, tk]
  );

  const options = useMemo<ApexOptions>(() => {
    const labelColor = isDark ? '#a3aab8' : '#5f6577';
    return {
      chart: {
        type: 'area',
        height: 320,
        fontFamily: 'Cairo, sans-serif',
        toolbar: { show: false },
        zoom: { enabled: false },
      },
      colors: ['#5F72FF', '#28C76F', '#FF9F43'],
      fill: {
        type: 'gradient',
        gradient: { shadeIntensity: 1, opacityFrom: 0.35, opacityTo: 0.02, stops: [0, 95, 100] },
      },
      dataLabels: { enabled: false },
      stroke: { curve: 'smooth', width: 3 },
      xaxis: {
        categories: points.map((point) => formatTrendDate(point.date, lang)),
        tickAmount: 7,
        labels: {
          rotate: 0,
          rotateAlways: false,
          hideOverlappingLabels: true,
          style: { colors: labelColor, fontSize: '11px', fontFamily: 'Cairo, sans-serif' },
        },
        axisBorder: { show: false },
        axisTicks: { show: false },
      },
      yaxis: {
        labels: {
          style: { colors: labelColor, fontSize: '11px', fontFamily: 'Cairo, sans-serif' },
        },
      },
      grid: { borderColor: isDark ? 'rgba(255, 255, 255, 0.1)' : '#e4e7ef', strokeDashArray: 4 },
      legend: { show: false },
      tooltip: {
        theme: isDark ? 'dark' : 'light',
        style: { fontSize: '12px', fontFamily: 'Cairo, sans-serif' },
      },
    };
  }, [points, lang, isDark]);

  const legend = [
    { label: tk('ga_visitors'), color: '#5F72FF' },
    { label: tk('ga_new_visitors'), color: '#28C76F' },
    { label: tk('ga_views_page'), color: '#FF9F43' },
  ];

  return (
    <AnalyticsWidgetCard
      title={tk('ga_visitors_trend_title')}
      isLoading={isLoading}
      error={error}
      isEmpty={points.length === 0}
      onRetry={onRetry}
      minHeight={320}
      append={
        <div className="flex flex-wrap items-center gap-5">
          {legend.map((item) => (
            <div key={item.label} className="flex items-center gap-2">
              <span className="ga-legend-label">{item.label}</span>
              <span
                className="ga-legend-dot"
                style={{ backgroundColor: item.color }}
              />
            </div>
          ))}
        </div>
      }
    >
      <ReactApexChart
        type="area"
        height={320}
        options={options}
        series={series}
        key={`${lang}-${theme}`}
      />
    </AnalyticsWidgetCard>
  );
};
