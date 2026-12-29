import React from 'react';
import { Link } from 'react-router-dom';
import { useI18n } from '@/i18n/useI18n';
import { MdiIcon } from '@/components/ui/MdiIcon';
import { useDashboardKpis } from '../hooks/useDashboard';
import {
  growthKey,
  type DashboardKpis,
  type DashboardRange,
  type KpiMetric,
} from '../services/dashboardService';

const money = new Intl.NumberFormat('en-US', { minimumFractionDigits: 0, maximumFractionDigits: 2 });
const formatMetric = (value: unknown): string => money.format(Number(value) || 0);

interface CardConfig {
  key: Exclude<keyof DashboardKpis, 'period'>;
  tone: 'oasis' | 'sand' | 'clay' | 'palm';
  titleKey: string;
  subtitleKey: string;
  icon: string;
  unit?: string;
  listQuery?: Record<string, string>;
}

const CARDS: CardConfig[] = [
  {
    key: 'freePlans',
    tone: 'oasis',
    titleKey: 'card_title_new_free_companies',
    subtitleKey: 'card_free_all_time',
    icon: 'gift-outline',
    listQuery: { plan: 'free' },
  },
  {
    key: 'subscriptions',
    tone: 'sand',
    titleKey: 'card_title_subscriptions_started',
    subtitleKey: 'card_active_now',
    icon: 'receipt-text-outline',
  },
  {
    key: 'companies',
    tone: 'clay',
    titleKey: 'card_title_new_companies',
    subtitleKey: 'card_companies_all_time',
    icon: 'office-building-outline',
    listQuery: {},
  },
  {
    key: 'profits',
    tone: 'palm',
    titleKey: 'card_title_profits',
    subtitleKey: 'card_profits_all_time',
    icon: 'wallet-outline',
    unit: 'sar',
  },
];

const EMPTY_METRIC: KpiMetric = { total: 0, inPeriod: 0, growthRate: 0 };

export const KpiCards: React.FC<{ range: DashboardRange }> = ({ range }) => {
  const { tk } = useI18n();
  const { data, isPending } = useDashboardKpis(range);
  const kpis = data?.data;
  const period = kpis?.period ?? null;
  const growthLabel = tk(growthKey(range.period));

  const cardLink = (query: Record<string, string>): string => {
    const params = new URLSearchParams(query);
    if (period) {
      params.set('start_date', period.from);
      params.set('end_date', period.to);
    }
    const qs = params.toString();
    return qs ? `/companies?${qs}` : '/companies';
  };

  return (
    <>
      {CARDS.map((card) => {
        const metric: KpiMetric = kpis?.[card.key] ?? EMPTY_METRIC;
        const positive = metric.growthRate >= 0;
        const growthText = String(metric.growthRate).includes('%')
          ? String(metric.growthRate)
          : `${metric.growthRate}%`;
        const to = card.listQuery ? cardLink(card.listQuery) : undefined;

        const content = (
          <>
            <div className="dashboard-stat-card__top">
              <div className="dashboard-stat-card__text">
                <p className="dashboard-stat-card__label">{tk(card.titleKey)}</p>
                {isPending ? (
                  <span
                    className="ds-skel"
                    style={{ blockSize: '26px', inlineSize: '90px', marginBlock: '4px' }}
                  />
                ) : (
                  <p className="dashboard-stat-card__value ds-tabular">
                    <bdi>{formatMetric(metric.inPeriod)}</bdi>
                    {card.unit && <span className="dashboard-stat-card__unit">{tk(card.unit)}</span>}
                  </p>
                )}
              </div>
              <span className="dashboard-stat-card__tile" aria-hidden="true">
                <MdiIcon icon={card.icon} size={22} />
              </span>
            </div>
            <div className="dashboard-stat-card__footer">
              {isPending ? (
                <span className="ds-skel" style={{ blockSize: '14px', inlineSize: '70%' }} />
              ) : (
                <p className="dashboard-stat-card__subtitle">
                  <span className="dashboard-stat-card__subtitle-value ds-tabular">
                    {formatMetric(metric.total)}
                  </span>{' '}
                  {tk(card.subtitleKey)}
                </p>
              )}
              {!isPending && (
                <div className="dashboard-stat-card__growth">
                  <span className={`dashboard-stat-card__pill ${positive ? 'is-positive' : 'is-negative'}`}>
                    <MdiIcon icon={positive ? 'trending-up' : 'trending-down'} size={14} />
                    <span className="ds-tabular" dir="ltr">
                      {growthText}
                    </span>
                  </span>
                  <span className="dashboard-stat-card__growth-text">{growthLabel}</span>
                </div>
              )}
            </div>
          </>
        );

        const className = `dashboard-stat-card tone-${card.tone}${to ? ' is-link' : ''}`;
        return to ? (
          <Link key={card.key} to={to} className={className}>
            {content}
          </Link>
        ) : (
          <div key={card.key} className={className}>
            {content}
          </div>
        );
      })}
    </>
  );
};
