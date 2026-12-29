import { apiGet, normalizePage } from '@/services/api/helpers';
import { API_ENDPOINTS } from '@/services/api/endpoints';
import { ApiResponse, PaginatedSection } from '@/services/api/types';

interface CardMetric {
  value: number;
  in_period: number;
  growth_rate: number;
}

interface PeriodDates {
  from: string;
  to: string;
}

interface CardsBody {
  cards: {
    free_package_customers: CardMetric;
    active_subscriptions: CardMetric;
    total_customers: CardMetric;
    total_profits: CardMetric;
  };
  period: PeriodDates | null;
}

interface BreakdownItem {
  count: number;
  percentage: number;
}

interface BreakdownBody {
  companies_by_status: {
    total: number;
    active: BreakdownItem;
    un_active: BreakdownItem;
    pending: BreakdownItem;
    no_subscription: BreakdownItem;
  };
  period: PeriodDates | null;
}

interface TrendRow {
  month: number;
  year: number;
  total_amount: number;
  transactions_count: number;
  date: string;
  month_name: string;
}

interface SalesTrendsBody {
  sales_trends: TrendRow[];
  available_years: number[];
}

interface LatestSubscriptionRow {
  id: number | string;
  company_name?: string;
  package_title?: string;
  package_name?: string;
  subscription_date?: string;
  end_date?: string;
  expiry_date?: string;
  amount?: number;
  currency?: string;
  status?: string;
  status_label?: string;
  is_expired?: boolean;
}

interface InactiveUserRow {
  id: number | string;
  company_name: string;
  last_activity_date: string;
  subscription_type: string;
  subscription_date: string;
  amount: number;
  currency: string;
  status: string;
  status_label: string;
  tenant_owner_phone?: string;
  tenant_owner_email?: string;
}

interface SupportTicketRow {
  id: number | string;
  name: string;
  email: string;
  phone: string;
  message: string;
  created_at: string;
  created_at_time?: string;
  updated_at?: string;
}

type TenantsBody = { tenants: PaginatedSection<unknown> };
type SupportTicketsBody = { support_tickets: PaginatedSection<SupportTicketRow> };

export interface DashboardRange {
  year?: number;
  period?: 'today' | 'this_week' | 'this_month' | 'this_year';
}

export interface KpiMetric {
  total: number;
  inPeriod: number;
  growthRate: number;
}

export interface DashboardKpis {
  freePlans: KpiMetric;
  subscriptions: KpiMetric;
  companies: KpiMetric;
  profits: KpiMetric;
  period: PeriodDates | null;
}

export interface SalesPoint {
  month: number;
  amount: number;
  transactions: number;
}

export interface SalesAnalytics {
  points: SalesPoint[];
  previousPoints: SalesPoint[];
}

export type SubscriptionStatusKey = 'active' | 'un_active' | 'pending' | 'no_subscription';

export interface SubscriptionSlice {
  key: SubscriptionStatusKey;
  count: number;
  percentage: number;
}

export interface SubscriptionStats {
  total: number;
  slices: SubscriptionSlice[];
  period: PeriodDates | null;
}

export interface RecentSubscription {
  id: string;
  companyName: string;
  packageName: string;
  subscriptionDate: string;
  expiryDate: string;
  amount: string;
  status: string;
  statusLabel: string;
  isExpired: boolean;
}

export interface InactiveCustomer {
  id: string;
  companyName: string;
  lastActivity: string;
  subscription: string;
  subscriptionDate: string;
  amount: string;
  status: string;
  statusLabel: string;
  phone: string | null;
  email: string | null;
}

export interface SupportTicket {
  id: number | string;
  name: string;
  email: string;
  phone: string;
  message: string;
  createdAt: string;
  createdAtTime?: string;
  updatedAt: string;
}

export interface DashboardAttentionCounts {
  about_to_expire: number | null;
  pending: number | null;
  un_active: number | null;
  support_messages: number | null;
}

const ok = <T>(data: T): ApiResponse<T> => ({ success: true, data });

export const periodKey = (period?: DashboardRange['period']): string => {
  switch (period) {
    case 'today':
      return 'today';
    case 'this_week':
      return 'this_week';
    case 'this_year':
      return 'this_year';
    default:
      return 'this_month';
  }
};

export const growthKey = (period?: DashboardRange['period']): string => {
  switch (period) {
    case 'today':
      return 'growth_vs_yesterday';
    case 'this_week':
      return 'growth_vs_last_week';
    case 'this_year':
      return 'growth_vs_last_year';
    default:
      return 'growth_vs_last_month';
  }
};

const breakdownPeriod = (period?: DashboardRange['period']): string => {
  switch (period) {
    case 'today':
      return 'daily';
    case 'this_week':
      return 'weekly';
    case 'this_year':
      return 'yearly';
    default:
      return 'monthly';
  }
};

const toPoint = (row: TrendRow): SalesPoint => ({
  month: row.month ?? Number(row.date?.split('-')[1]),
  amount: row.total_amount || 0,
  transactions: row.transactions_count || 0,
});

const money = (amount: number | null | undefined, currency: string | null | undefined): string =>
  amount != null ? `${amount} ${currency || ''}`.trim() : '—';

const SUPPORT_SEEN_KEY = 'nav-badges:support-tickets-last-seen-id';

function readSupportSeen(): number | null {
  try {
    const raw = localStorage.getItem(SUPPORT_SEEN_KEY);
    if (raw === null || raw === '') return null;
    const value = Number(raw);
    return Number.isFinite(value) ? value : null;
  } catch {
    return null;
  }
}

function writeSupportSeen(id: number): void {
  try {
    localStorage.setItem(SUPPORT_SEEN_KEY, String(id));
  } catch {
    /* storage unavailable — ignore */
  }
}

async function countNewSupportTickets(): Promise<number> {
  const body = await apiGet<SupportTicketsBody>(API_ENDPOINTS.SUPPORT_TICKETS.LIST, { params: { page: 1 } });
  const ids = (body.support_tickets?.data ?? [])
    .map((ticket) => Number(ticket.id))
    .filter((id) => Number.isFinite(id));
  const maxId = ids.length ? Math.max(...ids) : 0;
  const seen = readSupportSeen();
  if (seen === null) {
    writeSupportSeen(maxId);
    return 0;
  }
  return ids.filter((id) => id > seen).length;
}

async function countTenants(params: Record<string, string | number>): Promise<number> {
  const body = await apiGet<TenantsBody>(API_ENDPOINTS.TENANTS.LIST, { params: { page: 1, ...params } });
  return normalizePage(body.tenants).total;
}

export const dashboardService = {
  async getKpis(range: DashboardRange = {}): Promise<ApiResponse<DashboardKpis>> {
    const body = await apiGet<CardsBody>(API_ENDPOINTS.DASHBOARD.CARDS, { params: range });
    const { cards } = body;
    return ok({
      freePlans: {
        total: cards.free_package_customers.value,
        inPeriod: cards.free_package_customers.in_period,
        growthRate: cards.free_package_customers.growth_rate,
      },
      subscriptions: {
        total: cards.active_subscriptions.value,
        inPeriod: cards.active_subscriptions.in_period,
        growthRate: cards.active_subscriptions.growth_rate,
      },
      companies: {
        total: cards.total_customers.value,
        inPeriod: cards.total_customers.in_period,
        growthRate: cards.total_customers.growth_rate,
      },
      profits: {
        total: cards.total_profits.value,
        inPeriod: cards.total_profits.in_period,
        growthRate: cards.total_profits.growth_rate,
      },
      period: body.period ?? null,
    });
  },

  async getSalesAnalytics(range: DashboardRange = {}): Promise<ApiResponse<SalesAnalytics>> {
    const year = range.year ?? new Date().getFullYear();
    const [current, previous] = await Promise.allSettled([
      apiGet<SalesTrendsBody>(API_ENDPOINTS.DASHBOARD.SALES_TRENDS, { params: { year } }),
      apiGet<SalesTrendsBody>(API_ENDPOINTS.DASHBOARD.SALES_TRENDS, { params: { year: year - 1 } }),
    ]);
    return ok({
      points: current.status === 'fulfilled' ? (current.value.sales_trends ?? []).map(toPoint) : [],
      previousPoints: previous.status === 'fulfilled' ? (previous.value.sales_trends ?? []).map(toPoint) : [],
    });
  },

  async getSubscriptionStats(range: DashboardRange = {}): Promise<ApiResponse<SubscriptionStats>> {
    const body = await apiGet<BreakdownBody>(API_ENDPOINTS.DASHBOARD.SUBSCRIPTIONS_BREAKDOWN, {
      params: { year: range.year, period: breakdownPeriod(range.period) },
    });
    const s = body.companies_by_status;
    return ok({
      total: s.total,
      slices: [
        { key: 'active', count: s.active.count, percentage: s.active.percentage },
        { key: 'un_active', count: s.un_active.count, percentage: s.un_active.percentage },
        { key: 'pending', count: s.pending.count, percentage: s.pending.percentage },
        { key: 'no_subscription', count: s.no_subscription.count, percentage: s.no_subscription.percentage },
      ],
      period: body.period ?? null,
    });
  },

  async getRecentSubscriptions(range: DashboardRange = {}): Promise<ApiResponse<RecentSubscription[]>> {
    const body = await apiGet<{ subscriptions: LatestSubscriptionRow[] }>(
      API_ENDPOINTS.DASHBOARD.LATEST_SUBSCRIPTIONS,
      { params: range }
    );
    return ok(
      (body.subscriptions ?? []).map((row) => ({
        id: String(row.id),
        companyName: row.company_name || '—',
        packageName: row.package_title || row.package_name || '—',
        subscriptionDate: row.subscription_date || '—',
        expiryDate: row.end_date || row.expiry_date || '—',
        amount: money(row.amount, row.currency),
        status: row.status ?? '',
        statusLabel: row.status_label || (row.status === 'active' ? 'نشط' : 'غير نشط'),
        isExpired: Boolean(row.is_expired),
      }))
    );
  },

  async getInactiveCustomers(range: DashboardRange = {}): Promise<ApiResponse<InactiveCustomer[]>> {
    const body = await apiGet<{ inactive_users: InactiveUserRow[] }>(
      API_ENDPOINTS.DASHBOARD.INACTIVE_USERS,
      { params: range }
    );
    return ok(
      (body.inactive_users ?? []).map((row) => ({
        id: String(row.id),
        companyName: row.company_name,
        lastActivity: row.last_activity_date,
        subscription: row.subscription_type,
        subscriptionDate: row.subscription_date,
        amount: money(row.amount, row.currency),
        status: row.status,
        statusLabel: row.status_label || row.status,
        phone: row.tenant_owner_phone || null,
        email: row.tenant_owner_email || null,
      }))
    );
  },

  async getSupportTickets(range: DashboardRange = {}): Promise<ApiResponse<SupportTicket[]>> {
    const body = await apiGet<SupportTicketsBody>(API_ENDPOINTS.DASHBOARD.LATEST_SUPPORT_TICKETS, {
      params: range,
    });
    const rows = body.support_tickets?.data ?? [];
    return ok(
      rows.map((row) => ({
        id: row.id,
        name: row.name,
        email: row.email,
        phone: row.phone,
        message: row.message,
        createdAt: row.created_at,
        createdAtTime: row.created_at_time,
        updatedAt: row.updated_at || row.created_at,
      }))
    );
  },

  async getAttentionCounts(): Promise<DashboardAttentionCounts> {
    const results = await Promise.allSettled([
      countTenants({ tab: 'about_to_expire' }),
      countTenants({ status: 'pending' }),
      countTenants({ status: 'un_active' }),
      countNewSupportTickets(),
    ]);
    const value = (settled: PromiseSettledResult<number>): number | null =>
      settled.status === 'fulfilled' ? settled.value : null;
    return {
      about_to_expire: value(results[0]!),
      pending: value(results[1]!),
      un_active: value(results[2]!),
      support_messages: value(results[3]!),
    };
  },
};
