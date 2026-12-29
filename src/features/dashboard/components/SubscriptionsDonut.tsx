import React, { useMemo } from 'react';
import { Link } from 'react-router-dom';
import ReactApexChart from 'react-apexcharts';
import type { ApexOptions } from 'apexcharts';
import { useI18n } from '@/i18n/useI18n';
import { useThemeStore } from '@/stores/themeStore';
import { useSubscriptionStats } from '../hooks/useDashboard';
import type { DashboardRange, SubscriptionStatusKey } from '../services/dashboardService';

const COUNT_FORMAT = new Intl.NumberFormat('en-US');

const COLORS_LIGHT: Record<SubscriptionStatusKey, string> = {
  active: '#16a34a',
  un_active: '#dc3d43',
  pending: '#e59208',
  no_subscription: '#98a2b3',
};

const COLORS_DARK: Record<SubscriptionStatusKey, string> = {
  active: '#3fbf72',
  un_active: '#ef6a6f',
  pending: '#f2b04a',
  no_subscription: '#6b7689',
};

const SURFACE = { light: '#ffffff', dark: '#161b28' };

export const SubscriptionsDonut: React.FC<{ range: DashboardRange; subtitle?: string }> = ({
  range,
  subtitle,
}) => {
  const { tk } = useI18n();
  const theme = useThemeStore((state) => state.theme);
  const isDark = theme === 'dark';
  const { data, isPending } = useSubscriptionStats(range);
  const stats = data?.data;
  const colors = isDark ? COLORS_DARK : COLORS_LIGHT;
  const surface = isDark ? SURFACE.dark : SURFACE.light;

  const total = Number(stats?.total) || 0;
  const slices = stats?.slices ?? [];

  const options = useMemo<ApexOptions>(
    () => ({
      chart: {
        type: 'donut',
        height: 280,
        fontFamily: 'Cairo, sans-serif',
        parentHeightOffset: 0,
      },
      labels: slices.map((slice) => tk(slice.key)),
      colors: slices.map((slice) => colors[slice.key]),
      stroke: { width: 2, colors: [surface] },
      plotOptions: {
        pie: {
          donut: {
            size: '72%',
            labels: {
              show: true,
              name: {
                show: true,
                fontSize: '14px',
                fontFamily: 'Cairo, sans-serif',
                offsetY: -10,
                formatter: () => '',
              },
              value: {
                show: true,
                fontSize: '28px',
                fontWeight: 700,
                fontFamily: 'Cairo, sans-serif',
                offsetY: 0,
                formatter: () => COUNT_FORMAT.format(total),
              },
              total: { show: true, label: '', formatter: () => COUNT_FORMAT.format(total) },
            },
          },
        },
      },
      dataLabels: { enabled: false },
      legend: { show: false },
      tooltip: {
        enabled: true,
        theme: isDark ? 'dark' : 'light',
        y: {
          formatter: (value: number, opts?: { dataPointIndex: number }) => {
            const slice = slices[opts?.dataPointIndex ?? 0];
            if (!slice) return String(value);
            return `${tk(slice.key)}: ${slice.percentage.toFixed(1)}% (${slice.count})`;
          },
        },
      },
    }),
    [slices, colors, surface, isDark, total, tk]
  );

  const series = slices.map((slice) => slice.percentage);

  const linkFor = (key: SubscriptionStatusKey): string => {
    const params = new URLSearchParams({ status: key });
    if (stats?.period) {
      params.set('start_date', stats.period.from);
      params.set('end_date', stats.period.to);
    }
    return `/companies?${params.toString()}`;
  };

  return (
    <div className="dashboard-chart-card">
      <div className="dashboard-card-header">
        <div className="dashboard-card-header__text">
          <h2 className="dashboard-card-header__title">{tk('companies_by_subscription_status')}</h2>
          {subtitle && <p className="dashboard-card-header__subtitle">{subtitle}</p>}
        </div>
      </div>

      <div className="dashboard-chart-card__donut">
        {isPending ? (
          <div className="donut-skeleton" aria-busy="true">
            <span className="donut-skeleton__ring" />
          </div>
        ) : (
          <ReactApexChart type="donut" options={options} series={series} height={240} />
        )}
      </div>

      <ul className="donut-legend">
        {slices.map((slice) => (
          <li key={slice.key} className="donut-legend__item">
            <Link to={linkFor(slice.key)} className="donut-legend__link">
              <span
                className="donut-legend__dot"
                style={{ backgroundColor: colors[slice.key] }}
                aria-hidden="true"
              />
              <span className="donut-legend__label">{tk(slice.key)}</span>
              <span className="donut-legend__value ds-tabular">{COUNT_FORMAT.format(slice.count)}</span>
              <span className="donut-legend__share ds-tabular">{Math.round(slice.percentage || 0)}%</span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
};
