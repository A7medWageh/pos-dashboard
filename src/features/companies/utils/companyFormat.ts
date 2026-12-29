import { AppPlanInfo, BadgeTone, SubscriptionStatusKey } from '../types/company.types';

export const EXPIRY_WARNING_DAYS = 15;

const STATUS_META: Record<SubscriptionStatusKey, { label: string; tone: BadgeTone }> = {
  active: { label: 'نشط', tone: 'success' },
  about_to_expire: { label: 'على وشك الانتهاء', tone: 'warning' },
  un_active: { label: 'غير مفعل', tone: 'danger' },
  inactive: { label: 'غير نشط', tone: 'danger' },
  expired: { label: 'منتهي', tone: 'danger' },
  pending: { label: 'قيد الانتظار', tone: 'neutral' },
  suspended: { label: 'موقوف', tone: 'neutral' },
  no_subscription: { label: 'بدون اشتراك', tone: 'neutral' },
};

export const subscriptionStatusMeta = (key?: string | null) =>
  STATUS_META[(key || 'no_subscription').toLowerCase() as SubscriptionStatusKey] ?? {
    label: key || 'بدون اشتراك',
    tone: 'neutral' as BadgeTone,
  };

export const planLabel = (plan?: string) => (plan === 'free' ? 'مجانية' : plan === 'paid' ? 'مدفوعة' : plan || '—');

export const dateOnly = (value?: string | null) => (value ? value.slice(0, 10) : '-');

export const dateTimeLabel = (value?: string | null) => {
  if (!value) return '-';
  const d = new Date(value);
  if (Number.isNaN(d.getTime())) return value;
  const pad = (n: number) => String(n).padStart(2, '0');
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())} ${pad(d.getHours())}:${pad(d.getMinutes())}`;
};

const arabicDays = (n: number) => {
  if (n === 1) return 'يوم واحد';
  if (n === 2) return 'يومان';
  if (n >= 3 && n <= 10) return `${n} أيام`;
  return `${n} يومًا`;
};

const daysUntil = (value?: string | null): number | null => {
  if (!value) return null;
  const end = new Date(value);
  if (Number.isNaN(end.getTime())) return null;
  const start = new Date();
  start.setHours(0, 0, 0, 0);
  end.setHours(0, 0, 0, 0);
  return Math.round((end.getTime() - start.getTime()) / 86_400_000);
};

/** Expiry badge text/tone — mirrors the live dashboard (`days_left`, `expired_days_ago`). */
export const expiryBadge = (value?: string | null): { text: string; tone: 'warning' | 'danger' | 'muted' } | null => {
  const days = daysUntil(value);
  if (days === null) return null;
  if (days === 0) return { text: 'ينتهي اليوم', tone: 'warning' };
  if (days > 0) return { text: `متبقي ${arabicDays(days)}`, tone: days <= EXPIRY_WARNING_DAYS ? 'warning' : 'muted' };
  return { text: `انتهى منذ ${arabicDays(Math.abs(days))}`, tone: 'danger' };
};

const relative = new Intl.RelativeTimeFormat('ar-EG-u-nu-latn', { numeric: 'auto' });

/** Relative Arabic time for last-login ("قبل شهرين", "اليوم"). */
export const relativeTimeArabic = (value?: string | null): string => {
  if (!value) return '';
  const d = new Date(value);
  if (Number.isNaN(d.getTime())) return '';
  const diffDays = Math.round((d.getTime() - Date.now()) / 86_400_000);
  const abs = Math.abs(diffDays);
  if (abs < 30) return relative.format(diffDays, 'day');
  if (abs < 365) return relative.format(Math.round(diffDays / 30), 'month');
  return relative.format(Math.round(diffDays / 365), 'year');
};

export const lastLoginTitle = (value?: string | null) =>
  value ? new Date(value).toLocaleDateString('en-GB', { dateStyle: 'medium' }) : '';

/** `current_app_plan` may arrive as an object, a JSON string, or null. */
export const parseAppPlan = (plan?: AppPlanInfo | string | null): AppPlanInfo | null => {
  if (!plan) return null;
  if (typeof plan === 'object') return plan;
  if (typeof plan === 'string' && plan.trim().startsWith('{')) {
    try {
      return JSON.parse(plan) as AppPlanInfo;
    } catch {
      return null;
    }
  }
  return null;
};

export const appPlanTier = (plan?: AppPlanInfo | string | null): 'paid' | 'free' => {
  const parsed = parseAppPlan(plan);
  return Number(parsed?.package_price ?? 0) > 0 ? 'paid' : 'free';
};

export const appPackageName = (plan?: AppPlanInfo | string | null): string => {
  const parsed = parseAppPlan(plan);
  return parsed?.package_name || '-';
};

const arabicUnit = (n: number, one: string, two: string, few: string, many: string) => {
  if (n === 1) return one;
  if (n === 2) return two;
  if (n >= 3 && n <= 10) return `${n} ${few}`;
  return `${n} ${many}`;
};

/** Duration between subscription_start_date and subscription_end_date. */
export const appPlanDuration = (plan?: AppPlanInfo | string | null): string => {
  const parsed = parseAppPlan(plan);
  if (!parsed?.subscription_start_date || !parsed?.subscription_end_date) return '-';
  const start = new Date(`${parsed.subscription_start_date}T00:00:00`).getTime();
  const end = new Date(`${parsed.subscription_end_date}T00:00:00`).getTime();
  if (Number.isNaN(start) || Number.isNaN(end)) return '-';
  const days = Math.ceil(Math.abs(end - start) / 86_400_000);
  const months = Math.floor(days / 30);
  const years = Math.floor(months / 12);
  if (years > 0) return arabicUnit(years, 'سنة', 'سنتان', 'سنوات', 'سنة');
  if (months > 0) return arabicUnit(months, 'شهر', 'شهران', 'أشهر', 'شهرًا');
  return arabicUnit(days, 'يوم', 'يومان', 'أيام', 'يومًا');
};

const DAY_LABEL = (n: number) => arabicUnit(n, 'يوم', 'يومان', 'أيام', 'يومًا');
const MONTH_LABEL = (n: number) => arabicUnit(n, 'شهر', 'شهران', 'أشهر', 'شهرًا');
const YEAR_LABEL = (n: number) => arabicUnit(n, 'سنة', 'سنتان', 'سنوات', 'سنة');

/** `period_type` arrives as free text like "14 day", "3 months", "1 year". */
export const timeDurationLabel = (periodType?: string, periodDays?: number): string => {
  if (periodDays) return DAY_LABEL(periodDays);
  if (!periodType) return '-';
  const raw = periodType.trim();
  const match = raw.match(/^(\d+)\s*(.*)$/);
  if (match && match[1]) {
    const n = Number(match[1]);
    const unit = (match[2] || '').toLowerCase();
    if (unit === '' || /^(day|days|daily|يوم|أيام)/.test(unit)) return DAY_LABEL(n);
    if (/^(month|months|monthly|شهر|أشهر|شهور)/.test(unit)) return MONTH_LABEL(n);
    if (/^(year|years|yearly|سنة|سنوات|سنو|عام)/.test(unit)) return YEAR_LABEL(n);
    return raw;
  }
  const map: Record<string, string> = {
    yearly: 'سنة',
    year: 'سنة',
    annually: 'سنة',
    monthly: 'شهر',
    month: 'شهر',
    daily: 'يوم',
    day: 'يوم',
    weekly: 'أسبوع',
    week: 'أسبوع',
  };
  return map[raw.toLowerCase()] || raw;
};
