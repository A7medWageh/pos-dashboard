import { apiGet, apiPatch, apiPost, normalizePage } from '@/services/api/helpers';
import { API_ENDPOINTS } from '@/services/api/endpoints';
import { ApiResponse, PaginatedSection } from '@/services/api/types';
import {
  AdminResetOptions,
  AdminResetState,
  BadgeTone,
  ChangePasswordDto,
  CompanyFilters,
  CompanyItem,
  CompanyTabCounts,
  FactoryResetOptions,
  FactoryResetState,
  FeatureCatalogItem,
  SubscriptionDetails,
  SubscriptionHistoryRow,
  TenantFeatureRow,
  TenantSettingItem,
  UpdateCompanyDto,
} from '../types/company.types';
import { dateOnly, planLabel, subscriptionStatusMeta } from '../utils/companyFormat';

interface TenantStatusRef {
  value?: string;
  label?: string;
  color?: { value?: string };
}

interface TenantRow {
  id: string;
  slug?: string;
  username?: string;
  phone?: string;
  email?: string;
  avatar?: string;
  plan?: string;
  status?: TenantStatusRef | string;
  registration_source?: string;
  registration_source_label?: string;
  creating_status?: string;
  creating_status_utility?: TenantStatusRef;
  updating_status?: string;
  updating_status_utility?: TenantStatusRef;
  created_at?: string;
  updated_at?: string;
  last_login_at?: string | null;
  subscription_end_date?: string | null;
  subscription_status?: string | null;
  sales_invoices_count?: number | null;
  version?: string;
  type?: string;
}

interface TenantsBody {
  tenants: PaginatedSection<TenantRow>;
  tab_counts?: Record<string, number>;
}

export interface CompaniesPage extends ApiResponse<CompanyItem[]> {
  counts?: CompanyTabCounts;
}

const isAccountBlocked = (tenant: TenantRow): boolean => {
  const statusValue = typeof tenant.status === 'object' ? tenant.status?.value : tenant.status;
  return tenant.subscription_status === 'active' && ['under_review', 'expired'].includes(statusValue || '');
};

export const toCompanyItem = (tenant: TenantRow): CompanyItem => {
  const subStatus = subscriptionStatusMeta(tenant.subscription_status);
  const creationLabel = tenant.creating_status_utility?.label || tenant.creating_status || 'تم';
  const creationTone: BadgeTone =
    tenant.creating_status_utility?.color?.value === 'success' || tenant.creating_status === 'تم'
      ? 'success'
      : 'warning';
  const accountStatusKey =
    typeof tenant.status === 'object' ? tenant.status?.value || '' : tenant.status || '';
  const accountStatusLabel =
    typeof tenant.status === 'object' ? tenant.status?.label || '—' : tenant.status || '—';
  const slug = tenant.slug || '';

  return {
    id: tenant.id,
    username: tenant.username || '—',
    slug,
    url: `https://${slug}.7lerp.com`,
    phone: tenant.phone || '',
    email: tenant.email || '',
    avatarUrl: tenant.avatar,
    avatarLetter: (tenant.username || slug || '?').charAt(0).toUpperCase(),
    plan: tenant.plan || '',
    packageLabel: planLabel(tenant.plan),
    sourceKey: tenant.registration_source || '',
    sourceLabel: tenant.registration_source_label || tenant.registration_source || '—',
    creationStatusKey: tenant.creating_status_utility?.value || tenant.creating_status || '',
    creationStatusLabel: creationLabel,
    creationStatusTone: creationTone,
    updatingStatusLabel: tenant.updating_status_utility?.label || tenant.updating_status || 'تم',
    subscriptionStatusKey: tenant.subscription_status || 'no_subscription',
    subscriptionStatusLabel: subStatus.label,
    subscriptionStatusTone: subStatus.tone,
    subscriptionEndDate: tenant.subscription_end_date ?? null,
    accountStatusKey,
    accountStatusLabel,
    isAccountBlocked: isAccountBlocked(tenant),
    type: tenant.type || 'pos',
    version: tenant.version || '',
    invoicesCount: tenant.sales_invoices_count ?? 0,
    createdAt: tenant.created_at || '',
    updatedAt: tenant.updated_at || '',
    lastLoginAt: tenant.last_login_at ?? null,
  };
};

const TAB_OF: Record<string, string> = {
  new: 'new_clients',
  current: 'current_clients',
  continuing: 'continuing_clients',
  expiring: 'about_to_expire',
  former: 'previous_clients',
  pending: 'pending',
  no_subscription: 'no_subscription',
};

const mapCounts = (tabCounts?: Record<string, number>): CompanyTabCounts => {
  const c = tabCounts ?? {};
  const n = (v?: number) => (typeof v === 'number' && Number.isFinite(v) ? v : 0);
  return {
    all: n(c.all),
    new: n(c.new_clients),
    current: n(c.current_clients),
    continuing: n(c.continuing_clients),
    expiring: n(c.about_to_expire),
    former: n(c.previous_clients),
    pending: n(c.pending),
    no_subscription: n(c.no_subscription),
  };
};

const ownerParams = (tenantOwnerId?: string | number) =>
  tenantOwnerId !== undefined && tenantOwnerId !== null
    ? { params: { tenant_owner_id: tenantOwnerId } }
    : undefined;

export const companyService = {
  async getCompanies(filters: CompanyFilters): Promise<CompaniesPage> {
    const { category, plan, status, source, startDate, endDate, search, page = 1, sortBy, sortOrder } = filters;
    const params: Record<string, string | number> = { page, with_tab_counts: 1 };
    if (search?.trim()) params.search = search.trim();
    if (category && category !== 'all') {
      const tab = TAB_OF[category];
      if (tab) params.tab = tab;
    }
    if (plan) params.plan = plan;
    if (status) params.status = status;
    if (source) params.registration_source = source;
    if (startDate && endDate) {
      params.start_date = startDate;
      params.end_date = endDate;
    }
    if (sortBy) {
      params.sort_by = sortBy;
      params.sort_order = sortOrder === 'desc' ? 'desc' : 'asc';
    }

    const body = await apiGet<TenantsBody>(API_ENDPOINTS.TENANTS.LIST, { params });
    const pageData = normalizePage(body.tenants);
    return {
      success: true,
      data: pageData.items.map(toCompanyItem),
      meta: {
        total: pageData.total,
        page: pageData.currentPage,
        limit: pageData.perPage,
        totalPages: pageData.lastPage,
      },
      counts: mapCounts(body.tab_counts),
    };
  },

  async getCompanyById(id: string): Promise<ApiResponse<CompanyItem>> {
    const body = await apiGet<{ tenant: TenantRow }>(API_ENDPOINTS.TENANTS.DETAIL(id));
    return { success: true, data: toCompanyItem(body.tenant) };
  },

  async getTenantFeatures(id: string, tenantOwnerId?: string | number): Promise<TenantFeatureRow[]> {
    const body = await apiGet<{ features?: TenantFeatureRow[] }>(
      API_ENDPOINTS.TENANTS.ASSIGN_FEATURES(id),
      ownerParams(tenantOwnerId)
    );
    return body.features ?? [];
  },

  async getAllFeatures(tenantOwnerId?: string | number): Promise<FeatureCatalogItem[]> {
    const body = await apiGet<{ feature_toggle?: { data?: FeatureCatalogItem[] } }>(
      API_ENDPOINTS.FEATURES.LIST,
      { params: { page: 1, ...(tenantOwnerId !== undefined ? { tenant_owner_id: tenantOwnerId } : {}) } }
    );
    return body.feature_toggle?.data ?? [];
  },

  async assignFeatures(id: string, slugs: string[], tenantOwnerId?: string | number): Promise<void> {
    await apiPost(
      API_ENDPOINTS.TENANTS.ASSIGN_FEATURES(id),
      { features: slugs },
      ownerParams(tenantOwnerId)
    );
  },

  async getSubscription(id: string): Promise<SubscriptionDetails | null> {
    const body = await apiGet<{ subscription?: SubscriptionDetails }>(API_ENDPOINTS.SUBSCRIPTIONS.DETAIL(id));
    return body.subscription ?? null;
  },

  async getSubscriptionHistory(id: string): Promise<SubscriptionHistoryRow[]> {
    const body = await apiGet<{ subscriptions?: SubscriptionHistoryRow[] }>(API_ENDPOINTS.SUBSCRIPTIONS.HISTORY(id));
    return body.subscriptions ?? [];
  },

  async getSettings(id: string): Promise<TenantSettingItem[]> {
    const body = await apiGet<{ settings?: Record<string, unknown> }>(API_ENDPOINTS.TENANTS.SETTINGS(id));
    const settings = body.settings ?? {};
    const items: TenantSettingItem[] = [];
    Object.values(settings).forEach((group) => {
      if (Array.isArray(group)) {
        group.forEach((item) => {
          if (item && typeof item === 'object') items.push(item as TenantSettingItem);
        });
      }
    });
    return items;
  },

  // ── Admin password reset (`/admin-password-resets`) ─────────────────────────
  async adminResetOptions(id: string): Promise<AdminResetOptions | undefined> {
    const body = await apiGet<{ options?: AdminResetOptions }>(
      `${API_ENDPOINTS.TENANTS.ADMIN_PASSWORD_RESETS(id)}/options`
    );
    return body.options;
  },

  async adminResetStart(id: string, accountType: string): Promise<AdminResetState | undefined> {
    const body = await apiPost<{ reset?: AdminResetState }>(API_ENDPOINTS.TENANTS.ADMIN_PASSWORD_RESETS(id), {
      account_type: accountType,
    });
    return body.reset;
  },

  async adminResetResend(id: string, resetId: string | number): Promise<AdminResetState | undefined> {
    const body = await apiPost<{ reset?: AdminResetState }>(
      `${API_ENDPOINTS.TENANTS.ADMIN_PASSWORD_RESETS(id)}/${resetId}/resend`
    );
    return body.reset;
  },

  async adminResetVerify(id: string, resetId: string | number, otp: string): Promise<AdminResetState | undefined> {
    const body = await apiPost<{ reset?: AdminResetState }>(
      `${API_ENDPOINTS.TENANTS.ADMIN_PASSWORD_RESETS(id)}/${resetId}/verify`,
      { otp }
    );
    return body.reset;
  },

  async adminResetComplete(
    id: string,
    resetId: string | number,
    password: string,
    confirmation: string
  ): Promise<AdminResetState | undefined> {
    const body = await apiPost<{ reset?: AdminResetState }>(
      `${API_ENDPOINTS.TENANTS.ADMIN_PASSWORD_RESETS(id)}/${resetId}/complete`,
      { password, password_confirmation: confirmation }
    );
    return body.reset;
  },

  async adminResetCancel(id: string, resetId: string | number): Promise<AdminResetState | undefined> {
    const body = await apiPost<{ reset?: AdminResetState }>(
      `${API_ENDPOINTS.TENANTS.ADMIN_PASSWORD_RESETS(id)}/${resetId}/cancel`
    );
    return body.reset;
  },

  // ── Factory reset (`/factory-resets`) ───────────────────────────────────────
  async factoryResetOptions(id: string): Promise<FactoryResetOptions | undefined> {
    const body = await apiGet<{ options?: FactoryResetOptions }>(
      `${API_ENDPOINTS.TENANTS.FACTORY_RESETS(id)}/options`
    );
    return body.options;
  },

  async factoryResetStart(id: string): Promise<FactoryResetState | undefined> {
    const body = await apiPost<{ reset?: FactoryResetState }>(API_ENDPOINTS.TENANTS.FACTORY_RESETS(id));
    return body.reset;
  },

  async factoryResetShow(id: string, resetId: string | number): Promise<FactoryResetState | undefined> {
    const body = await apiGet<{ reset?: FactoryResetState }>(
      `${API_ENDPOINTS.TENANTS.FACTORY_RESETS(id)}/${resetId}`
    );
    return body.reset;
  },

  async factoryResetResend(id: string, resetId: string | number): Promise<FactoryResetState | undefined> {
    const body = await apiPost<{ reset?: FactoryResetState }>(
      `${API_ENDPOINTS.TENANTS.FACTORY_RESETS(id)}/${resetId}/resend`
    );
    return body.reset;
  },

  async factoryResetVerify(id: string, resetId: string | number, otp: string): Promise<FactoryResetState | undefined> {
    const body = await apiPost<{ reset?: FactoryResetState }>(
      `${API_ENDPOINTS.TENANTS.FACTORY_RESETS(id)}/${resetId}/verify`,
      { otp }
    );
    return body.reset;
  },

  async factoryResetCancel(id: string, resetId: string | number): Promise<FactoryResetState | undefined> {
    const body = await apiPost<{ reset?: FactoryResetState }>(
      `${API_ENDPOINTS.TENANTS.FACTORY_RESETS(id)}/${resetId}/cancel`
    );
    return body.reset;
  },

  /** Live flow: POST /auth/confirm-password → fresh access token → PATCH tenant. */
  async confirmPasswordForUpdate(password: string): Promise<string> {
    const body = await apiPost<{ accessToken?: string }>('/auth/confirm-password', {
      password,
      token_ability: 'update_resource',
    });
    if (!body?.accessToken) throw new Error('لم يتم تأكيد كلمة المرور');
    return body.accessToken;
  },

  async updateCompany(dto: UpdateCompanyDto): Promise<ApiResponse<CompanyItem>> {
    const body = await apiPatch<{ tenant: TenantRow }>(
      API_ENDPOINTS.TENANTS.DETAIL(dto.id),
      { username: dto.username, email: dto.email, phone: dto.phone, status: dto.status },
      dto.authToken ? { authToken: dto.authToken } : undefined
    );
    return { success: true, message: 'تم تحديث بيانات الشركة بنجاح', data: toCompanyItem(body.tenant) };
  },

  async changePassword(_dto: ChangePasswordDto): Promise<ApiResponse<void>> {
    throw new Error('تغيير كلمة مرور الشركة غير مدعوم في واجهة الإدارة الحالية');
  },
};

export { dateOnly };
