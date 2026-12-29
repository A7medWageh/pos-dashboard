import React, { useMemo, useState } from 'react';
import ReactApexChart from 'react-apexcharts';
import type { ApexOptions } from 'apexcharts';
import { useI18n } from '@/i18n/useI18n';
import { useThemeStore } from '@/stores/themeStore';
import { DevicesData } from '../types/googleAnalytics.types';
import { AnalyticsWidgetCard } from './AnalyticsWidgetCard';
import { AnalyticsSegmentedControl } from './AnalyticsSegmentedControl';

interface AnalyticsDevicesWidgetProps {
  data?: DevicesData;
  isLoading: boolean;
  error?: string | null;
  onRetry: () => void;
}

const PALETTE = ['#5F72FF', '#FF9F43', '#28C76F'];
const numberFormat = new Intl.NumberFormat('en-US');
const formatNumber = (value: number) => numberFormat.format(value);
const capitalize = (value: string) =>
  value ? value.charAt(0).toUpperCase() + value.slice(1).toLowerCase() : '';

type DevicesTab = 'categories' | 'browsers' | 'os';

export const AnalyticsDevicesWidget: React.FC<AnalyticsDevicesWidgetProps> = ({
  data,
  isLoading,
  error,
  onRetry,
}) => {
  const { tk } = useI18n();
  const theme = useThemeStore((state) => state.theme);
  const isDark = theme === 'dark';
  const [tab, setTab] = useState<DevicesTab>('categories');

  const categories = data?.categories ?? [];
  const browsers = data?.browsers ?? [];
  const operatingSystems = data?.operatingSystems ?? [];

  const categorySeries = useMemo(
    () => categories.map((row) => row.visitors),
    [categories]
  );
  const categoryLabels = useMemo(
    () => categories.map((row) => capitalize(row.category)),
    [categories]
  );
  const categoryTotal = useMemo(
    () => categorySeries.reduce((sum, value) => sum + value, 0),
    [categorySeries]
  );

  const browserRows = useMemo(() => {
    const max = Math.max(...browsers.map((row) => row.visitors), 1);
    return browsers.slice(0, 7).map((row) => ({
      ...row,
      percentage: max > 0 ? Math.round((row.visitors / max) * 100) : 0,
    }));
  }, [browsers]);

  const osRows = useMemo(() => {
    const max = Math.max(...operatingSystems.map((row) => row.visitors), 1);
    return operatingSystems.slice(0, 7).map((row) => ({
      ...row,
      percentage: max > 0 ? Math.round((row.visitors / max) * 100) : 0,
    }));
  }, [operatingSystems]);

  const options = useMemo<ApexOptions>(() => {
    const labelColor = isDark ? '#a3aab8' : '#5f6577';
    return {
      chart: { type: 'donut', height: 290, fontFamily: 'Cairo, sans-serif' },
      colors: PALETTE,
      labels: categoryLabels,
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
                color: labelColor,
                fontFamily: 'Cairo, sans-serif',
              },
              value: {
                show: true,
                fontSize: '26px',
                fontWeight: 700,
                color: isDark ? '#f5f7fb' : '#101828',
              },
              total: {
                show: true,
                label: tk('ga_visitors'),
                color: labelColor,
                formatter: () => categoryTotal.toString(),
              },
            },
          },
        },
      },
      tooltip: { theme: isDark ? 'dark' : 'light' },
    };
  }, [categoryLabels, categoryTotal, isDark, tk]);

  const isEmpty =
    tab === 'categories'
      ? categories.length === 0
      : tab === 'browsers'
        ? browsers.length === 0
        : operatingSystems.length === 0;

  return (
    <AnalyticsWidgetCard
      title={tk('ga_devices_title')}
      isLoading={isLoading}
      error={error}
      isEmpty={isEmpty}
      onRetry={onRetry}
      minHeight={290}
      append={
        <AnalyticsSegmentedControl
          value={tab}
          onChange={(value) => setTab(value as DevicesTab)}
          options={[
            { value: 'categories', label: tk('ga_device_categories') },
            { value: 'browsers', label: tk('ga_browsers') },
            { value: 'os', label: tk('ga_operating_systems') },
          ]}
        />
      }
    >
      {tab === 'categories' && (
        <div className="flex flex-col justify-between h-full">
          <div className="flex items-center justify-center my-auto" style={{ minHeight: 290 }}>
            <ReactApexChart
              type="donut"
              height={290}
              width="100%"
              options={options}
              series={categorySeries}
              key={`${isDark}-${categoryLabels.join('|')}`}
            />
          </div>
          <div className="flex items-center justify-center flex-wrap gap-6 pt-3">
            {categories.map((row, index) => (
              <div key={`${row.category}-${index}`} className="flex items-center gap-2">
                <span className="ga-legend-label">{capitalize(row.category)}</span>
                <span
                  className="ga-legend-dot"
                  style={{ backgroundColor: PALETTE[index % PALETTE.length] }}
                />
              </div>
            ))}
          </div>
        </div>
      )}

      {tab === 'browsers' && (
        <div className="flex flex-col gap-3 py-1">
          {browserRows.map((row, index) => (
            <div key={`${row.browser}-${index}`} className="p-1">
              <div className="flex items-center justify-between mb-1 gap-2">
                <span className="text-[14px] leading-5 font-medium text-[color:var(--ga-fg)] truncate">
                  {row.browser}
                </span>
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
      )}

      {tab === 'os' && (
        <div className="flex flex-col gap-3 py-1">
          {osRows.map((row, index) => (
            <div key={`${row.operatingSystem}-${index}`} className="p-1">
              <div className="flex items-center justify-between mb-1 gap-2">
                <span className="text-[14px] leading-5 font-medium text-[color:var(--ga-fg)] truncate">
                  {row.operatingSystem}
                </span>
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
      )}
    </AnalyticsWidgetCard>
  );
};
