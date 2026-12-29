import React, { useMemo } from 'react';
import ReactApexChart from 'react-apexcharts';
import type { ApexOptions } from 'apexcharts';
import { useI18n } from '@/i18n/useI18n';
import { useThemeStore } from '@/stores/themeStore';
import { MdiIcon } from '@/components/ui/MdiIcon';
import { useSalesAnalytics } from '../hooks/useDashboard';
import type { SalesPoint } from '../services/dashboardService';

const MONTHS = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12];

const LIGHT = { primary: '#006c35', previous: '#98a2b3' };
const DARK = { primary: '#3fbf7f', previous: '#6b7689' };
const SURFACE = { light: '#ffffff', dark: '#161b28' };

const sumFormat = new Intl.NumberFormat('en-US', { maximumFractionDigits: 2 });
const axisFormat = new Intl.NumberFormat('en-US', { notation: 'compact', maximumFractionDigits: 1 });

const toMonthMap = (points: SalesPoint[]): Map<number, SalesPoint> => {
  const map = new Map<number, SalesPoint>();
  for (const point of points) {
    const month = point.month ?? Number((point as SalesPoint & { date?: string }).date?.split('-')[1]);
    if (month >= 1 && month <= 12) map.set(month, point);
  }
  return map;
};

const amountOf = (map: Map<number, SalesPoint>, month: number): number =>
  Number(map.get(month)?.amount) || 0;

export const SalesChart: React.FC<{ year: number }> = ({ year }) => {
  const { tk, lang, isRtl } = useI18n();
  const theme = useThemeStore((state) => state.theme);
  const isDark = theme === 'dark';
  const { data, isPending } = useSalesAnalytics({ year });
  const payload = data?.data;
  const points = payload?.points ?? [];
  const previousPoints = payload?.previousPoints ?? [];

  const currentMap = useMemo(() => toMonthMap(points), [points]);
  const previousMap = useMemo(() => toMonthMap(previousPoints), [previousPoints]);
  const months = useMemo(() => (isRtl ? [...MONTHS].reverse() : MONTHS), [isRtl]);
  const hasPrevious = previousPoints.length > 0;

  const total = MONTHS.reduce((sum, month) => sum + amountOf(currentMap, month), 0);
  const currentYear = new Date().getFullYear();
  const cutoffMonth = year === currentYear ? new Date().getMonth() + 1 : 12;
  const previousTotal = MONTHS.filter((month) => month <= cutoffMonth).reduce(
    (sum, month) => sum + amountOf(previousMap, month),
    0
  );
  const change = previousTotal ? ((total - previousTotal) / previousTotal) * 100 : null;

  const colors = isDark ? DARK : LIGHT;
  const surface = isDark ? SURFACE.dark : SURFACE.light;
  const locale = lang === 'ar' ? 'ar-EG' : 'en-US';
  const monthShort = (month: number) =>
    new Date(year, month - 1, 1).toLocaleDateString(locale, { month: 'short' });
  const monthLong = (month: number) =>
    new Date(year, month - 1, 1).toLocaleDateString(locale, { month: 'long' });

  const options = useMemo<ApexOptions>(
    () => ({
      chart: {
        type: 'area',
        parentHeightOffset: 0,
        toolbar: { show: false },
        zoom: { enabled: false },
        animations: { enabled: true },
        fontFamily: 'Cairo, sans-serif',
        background: 'transparent',
      },
      stroke: {
        curve: 'smooth',
        width: [2, 2],
        dashArray: [0, 5],
        colors: [colors.primary, colors.previous],
      },
      colors: [colors.primary, colors.previous],
      fill: {
        type: ['gradient', 'solid'],
        gradient: {
          shadeIntensity: 1,
          opacityFrom: isDark ? 0.3 : 0.2,
          opacityTo: 0,
          stops: [0, 95, 100],
        },
      },
      grid: {
        show: true,
        strokeDashArray: 0,
        xaxis: { lines: { show: false } },
        padding: { top: 10, right: 18, bottom: 0, left: 18 },
      },
      markers: {
        size: 0,
        hover: {
          size: 7,
          strokeWidth: 3,
          strokeColors: surface,
          colors: [colors.primary, colors.previous],
        },
      },
      tooltip: {
        enabled: true,
        shared: false,
        intersect: false,
        custom: ({ dataPointIndex }) => {
          const month = months[dataPointIndex];
          if (month === undefined) return '';
          const point = currentMap.get(month);
          const value = Number(point?.amount) || 0;
          const count = point?.transactions ?? 0;
          const previousLine = hasPrevious
            ? `<div class="sales-tooltip__meta">${year - 1}: ${sumFormat.format(amountOf(previousMap, month))}</div>`
            : '';
          return `
            <div class="sales-tooltip">
              <div class="sales-tooltip__date">${monthLong(month)} ${year}</div>
              <div class="sales-tooltip__value">${sumFormat.format(value)}</div>
              <div class="sales-tooltip__meta">${count} ${tk('transactions')}</div>
              ${previousLine}
            </div>
          `;
        },
      },
      xaxis: {
        categories: months.map(monthShort),
        tickPlacement: 'on',
        labels: {
          rotate: 0,
          hideOverlappingLabels: true,
          style: { fontSize: '12px', fontFamily: 'Cairo, sans-serif' },
        },
        axisBorder: { show: false },
        axisTicks: { show: false },
        crosshairs: {
          show: true,
          width: 1,
          position: 'back',
          stroke: { color: colors.primary, width: 1, dashArray: 4 },
        },
        tooltip: { enabled: false },
      },
      yaxis: {
        opposite: isRtl,
        min: 0,
        forceNiceScale: true,
        tickAmount: 5,
        labels: {
          style: { fontSize: '12px', fontFamily: 'Cairo, sans-serif' },
          formatter: (value: number) => axisFormat.format(value),
        },
      },
      dataLabels: { enabled: false },
      legend: { show: false },
    }),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [colors.primary, colors.previous, surface, isDark, isRtl, year, hasPrevious, currentMap, previousMap, months, lang]
  );

  const series = useMemo(
    () => [
      { name: String(year), type: 'area' as const, data: months.map((month) => amountOf(currentMap, month)) },
      ...(hasPrevious
        ? [
            {
              name: String(year - 1),
              type: 'line' as const,
              data: months.map((month) => amountOf(previousMap, month)),
            },
          ]
        : []),
    ],
    [year, months, currentMap, previousMap, hasPrevious]
  );

  return (
    <div className="dashboard-chart-card">
      <div className="dashboard-card-header">
        <div className="dashboard-card-header__text">
          <h2 className="dashboard-card-header__title">{tk('sales')}</h2>
          <p className="dashboard-card-header__subtitle">{String(year)}</p>
        </div>
      </div>

      {!isPending && (
        <div
          className="sales-summary"
          style={
            { '--sales-current': colors.primary, '--sales-previous': colors.previous } as React.CSSProperties
          }
        >
          <span className="sales-summary__total ds-tabular">
            <bdi>{sumFormat.format(total)}</bdi>
          </span>
          {change !== null && (
            <span className={`sales-summary__change ${change >= 0 ? 'is-up' : 'is-down'}`}>
              <MdiIcon icon={change >= 0 ? 'trending-up' : 'trending-down'} size={14} />
              <bdi className="ds-tabular">
                {change >= 0 ? '+' : ''}
                {change.toFixed(1)}%
              </bdi>
            </span>
          )}
          {hasPrevious && (
            <span className="sales-summary__hint">
              {tk(year === currentYear ? 'vs_same_period' : 'vs_year', { year: year - 1 })}
            </span>
          )}
          {hasPrevious && (
            <span className="sales-summary__legend" aria-hidden="true">
              <span className="sales-summary__key">
                <i className="is-current" />
                {year}
              </span>
              <span className="sales-summary__key">
                <i className="is-previous" />
                {year - 1}
              </span>
            </span>
          )}
        </div>
      )}

      <div className="dashboard-chart-card__body">
        {isPending ? (
          <div className="chart-skeleton" aria-busy="true">
            {Array.from({ length: 12 }).map((_, index) => (
              <span
                key={index}
                className="ds-skel"
                style={{ blockSize: `${30 + ((index * 37) % 60)}%` }}
              />
            ))}
          </div>
        ) : (
          <ReactApexChart
            key={`${isRtl}-${year}`}
            type="area"
            options={options}
            series={series}
            height={320}
          />
        )}
      </div>
    </div>
  );
};
