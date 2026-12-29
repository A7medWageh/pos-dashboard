import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { useQueryClient, useIsFetching } from '@tanstack/react-query';
import { KpiCards } from '../components/KpiCards';
import { SalesChart } from '../components/SalesChart';
import { SubscriptionsDonut } from '../components/SubscriptionsDonut';
import { RecentSubscriptionsTable } from '../components/RecentSubscriptionsTable';
import { InactiveCustomersTable } from '../components/InactiveCustomersTable';
import { SupportTicketsTable } from '../components/SupportTicketsTable';
import { useAttentionCounts } from '../hooks/useDashboard';
import type { DashboardRange } from '../services/dashboardService';
import { useAuthStore } from '@/features/auth/store/authStore';
import { useThemeStore } from '@/stores/themeStore';
import { useI18n } from '@/i18n/useI18n';
import { cn } from '@/utils/cn';
import { MdiIcon } from '@/components/ui/MdiIcon';
import '../dashboard.css';

type Period = NonNullable<DashboardRange['period']>;

const PERIODS: Period[] = ['today', 'this_week', 'this_month', 'this_year'];

interface AttentionMeta {
  key: 'about_to_expire' | 'pending' | 'un_active' | 'support_messages';
  labelKey: string;
  hintKey: string;
  icon: string;
  tone: string;
  to: string;
}

const ATTENTION: AttentionMeta[] = [
  {
    key: 'about_to_expire',
    labelKey: 'attention_expiring',
    hintKey: 'attention_expiring_hint',
    icon: 'timer-sand',
    tone: 'attention__item--warning',
    to: '/companies?tab=about_to_expire',
  },
  {
    key: 'pending',
    labelKey: 'attention_pending',
    hintKey: 'attention_pending_hint',
    icon: 'progress-clock',
    tone: 'attention__item--info',
    to: '/companies?status=pending',
  },
  {
    key: 'un_active',
    labelKey: 'attention_inactive',
    hintKey: 'attention_inactive_hint',
    icon: 'account-off-outline',
    tone: 'attention__item--neutral',
    to: '/companies?status=un_active',
  },
  {
    key: 'support_messages',
    labelKey: 'attention_messages',
    hintKey: 'attention_messages_hint',
    icon: 'email-outline',
    tone: 'attention__item--destructive',
    to: '/website/contact',
  },
];

const hijriDate = (lang: string): string => {
  try {
    const value = new Intl.DateTimeFormat(
      lang === 'ar' ? 'ar-SA-u-ca-islamic-umalqura-nu-latn' : 'en-US-u-ca-islamic-umalqura',
      { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' }
    )
      .format(new Date())
      .replace('،', '');
    return lang === 'ar' && !value.includes('هـ') ? `${value} هـ` : value;
  } catch {
    return '';
  }
};

const gregorianDate = (lang: string): string => {
  try {
    return new Intl.DateTimeFormat(lang === 'ar' ? 'ar-EG-u-nu-latn' : 'en-US', {
      day: 'numeric',
      month: 'long',
      year: 'numeric',
    })
      .format(new Date())
      .replace('،', '');
  } catch {
    return '';
  }
};

export const DashboardPage: React.FC = () => {
  const user = useAuthStore((s) => s.user);
  const theme = useThemeStore((s) => s.theme);
  const queryClient = useQueryClient();
  const { lang, tk } = useI18n();
  const [searchParams, setSearchParams] = useSearchParams();

  const [period, setPeriod] = useState<Period>(() => {
    const value = searchParams.get('period');
    return PERIODS.includes(value as Period) ? (value as Period) : 'this_month';
  });
  const [year, setYear] = useState<number>(() => {
    const current = new Date().getFullYear();
    const parsed = Number(searchParams.get('year'));
    return Number.isInteger(parsed) && parsed >= current - 2 && parsed <= current ? parsed : current;
  });
  const [yearOpen, setYearOpen] = useState(false);
  const yearRef = useRef<HTMLDivElement>(null);

  const currentYear = new Date().getFullYear();
  const yearOptions = [currentYear, currentYear - 1, currentYear - 2];

  const range = useMemo<DashboardRange>(() => ({ year, period }), [year, period]);
  const periodLabel = period === 'this_year' ? String(year) : `${tk(period)} · ${year}`;

  const { data: attention, isPending: attentionLoading } = useAttentionCounts();
  const fetching = useIsFetching({ queryKey: ['dashboard'] }) > 0;

  const [now, setNow] = useState(() => Date.now());
  const [lastUpdated, setLastUpdated] = useState<Date | null>(null);
  const wasFetching = useRef(false);

  useEffect(() => {
    const timer = setInterval(() => setNow(Date.now()), 30_000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    if (fetching) {
      wasFetching.current = true;
    } else if (wasFetching.current) {
      wasFetching.current = false;
      setLastUpdated(new Date());
    }
  }, [fetching]);

  useEffect(() => {
    if (!yearOpen) return;
    const handler = (e: MouseEvent) => {
      if (yearRef.current && !yearRef.current.contains(e.target as Node)) setYearOpen(false);
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, [yearOpen]);

  useEffect(() => {
    const next = new URLSearchParams(searchParams);
    next.set('year', String(year));
    next.set('period', period);
    setSearchParams(next, { replace: true });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [year, period]);

  const hijri = hijriDate(lang);
  const gregorian = gregorianDate(lang);
  const hour = new Date().getHours();
  const greeting = hour >= 4 && hour < 12 ? tk('good_morning') : tk('good_evening');
  const comma = lang === 'ar' ? '،' : ',';
  const name = user?.name || user?.username || 'admin';

  const updatedText = useMemo(() => {
    if (!lastUpdated) return '';
    const seconds = Math.round((lastUpdated.getTime() - now) / 1000);
    const formatter = new Intl.RelativeTimeFormat(lang === 'ar' ? 'ar-EG-u-nu-latn' : 'en', {
      numeric: 'auto',
    });
    const when =
      Math.abs(seconds) < 45
        ? tk('just_now')
        : Math.abs(seconds) < 3600
          ? formatter.format(Math.round(seconds / 60), 'minute')
          : formatter.format(Math.round(seconds / 3600), 'hour');
    return tk('last_updated_ago', { when });
  }, [lastUpdated, now, lang, tk]);

  const refresh = () => {
    void queryClient.invalidateQueries({ queryKey: ['dashboard'] });
  };

  const attentionItems = ATTENTION.map((item) => ({
    ...item,
    count: attention?.[item.key] ?? null,
  }));
  const allClear = !attentionLoading && attentionItems.every((item) => item.count === 0);

  return (
    <div className="dashboard-page">
      <header className="dashboard-header">
        <span className="dashboard-header__pattern" aria-hidden="true" />
        <div className="dashboard-header__greeting">
          <p className="dashboard-header__eyebrow">
            <span className="dashboard-header__eyebrow-mark" aria-hidden="true" />
            {tk('dashboard_hero_eyebrow')}
          </p>
          <h1 className="dashboard-header__title">
            {greeting}
            {comma} <span className="dashboard-header__name">{name}</span>
          </h1>
          {hijri && (
            <p className="dashboard-header__date">
              <span className="dashboard-header__hijri">{hijri}</span>
              <span className="dashboard-header__date-sep" aria-hidden="true" />
              <span>{gregorian}</span>
            </p>
          )}
        </div>

        <div className="dashboard-header__filters" role="group" aria-label={tk('filter')}>
          <div className="dashboard-header__periods">
            {PERIODS.map((value) => (
              <button
                key={value}
                type="button"
                className={cn('dashboard-header__period', period === value && 'is-active')}
                aria-pressed={period === value}
                onClick={() => setPeriod(value)}
              >
                {tk(value)}
              </button>
            ))}
          </div>

          <div className="relative" ref={yearRef}>
            <button
              type="button"
              onClick={() => setYearOpen((open) => !open)}
              className="dashboard-header__year"
              aria-label={`${tk('year')}: ${year}`}
              aria-haspopup="listbox"
              aria-expanded={yearOpen}
            >
              <MdiIcon icon="calendar-blank-outline" size={16} className="dashboard-header__year-icon" />
              <span className="ds-tabular">{year}</span>
              <MdiIcon
                icon="chevron-down"
                size={16}
                className={cn('dashboard-header__year-chevron', yearOpen && 'is-open')}
              />
            </button>
            {yearOpen && (
              <div
                className="dashboard-header__year-list"
                role="listbox"
                aria-label={tk('year')}
                style={{
                  position: 'absolute',
                  insetInlineEnd: 0,
                  top: 'calc(100% + 6px)',
                  zIndex: 50,
                  minInlineSize: 120,
                  padding: 4,
                  background: 'var(--ds-popover)',
                  border: '1px solid var(--ds-border)',
                  borderRadius: 'var(--ds-radius)',
                  boxShadow: 'var(--ds-shadow-md)',
                }}
              >
                {yearOptions.map((option) => (
                  <button
                    key={option}
                    type="button"
                    role="option"
                    aria-selected={option === year}
                    onClick={() => {
                      setYear(option);
                      setYearOpen(false);
                    }}
                    className="ds-tabular"
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      width: '100%',
                      blockSize: 40,
                      padding: '4px 16px',
                      border: 0,
                      borderRadius: 16,
                      background: 'transparent',
                      color:
                        option === year
                          ? theme === 'dark'
                            ? '#7aa0e8'
                            : '#0d52d6'
                          : 'var(--ds-fg)',
                      fontWeight: 400,
                      fontSize: 16,
                      cursor: 'pointer',
                    }}
                  >
                    {option}
                  </button>
                ))}
              </div>
            )}
          </div>

          <button
            type="button"
            onClick={refresh}
            disabled={fetching}
            className="dashboard-header__refresh"
            aria-label={tk('refresh')}
            title={updatedText}
          >
            <MdiIcon icon="refresh" size={18} className={cn(fetching && 'is-spinning')} />
          </button>

          {updatedText && (
            <span className="dashboard-header__updated" aria-live="polite">
              {updatedText}
            </span>
          )}
        </div>
      </header>

      <section className="attention" aria-label={tk('needs_attention')} aria-busy={attentionLoading}>
        <div className="attention__head">
          <h2 className="attention__title">{tk('needs_attention')}</h2>
          {allClear && (
            <span className="attention__clear">
              <MdiIcon icon="check-circle-outline" size={16} /> {tk('attention_all_clear')}
            </span>
          )}
        </div>
        <div className="attention__grid">
          {attentionItems.map((item) => (
            <Link
              key={item.key}
              to={item.to}
              className={cn(
                'attention__item',
                item.tone,
                !attentionLoading && !item.count && 'is-zero'
              )}
            >
              <span className="attention__icon" aria-hidden="true">
                <MdiIcon icon={item.icon} size={20} />
              </span>
              <span className="attention__body">
                {attentionLoading ? (
                  <span className="attention__skeleton attention__skeleton--count" />
                ) : (
                  <span className="attention__count">{item.count ?? '—'}</span>
                )}
                <span className="attention__label">{tk(item.labelKey)}</span>
                <span className="attention__hint">{tk(item.hintKey)}</span>
              </span>
              <MdiIcon icon="chevron-right" size={18} className="attention__chevron flip-in-rtl" />
            </Link>
          ))}
        </div>
      </section>

      <section className="dashboard-grid dashboard-grid--kpi">
        <KpiCards range={range} />
      </section>

      <section className="dashboard-grid dashboard-grid--charts">
        <SalesChart year={year} />
        <SubscriptionsDonut range={range} subtitle={tk('registered_in_period', { period: periodLabel })} />
      </section>

      <section className="dashboard-grid dashboard-grid--tables">
        <RecentSubscriptionsTable range={range} subtitle={periodLabel} />
        <InactiveCustomersTable range={range} subtitle={periodLabel} />
      </section>

      <SupportTicketsTable range={range} subtitle={periodLabel} />
    </div>
  );
};
