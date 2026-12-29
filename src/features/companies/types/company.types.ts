export type BadgeTone = 'success' | 'danger' | 'warning' | 'info' | 'neutral' | 'purple';

/** UI tab key ↔ API `tab` value (verified against /tenancy/tenants). */
export type CompanyCategory =
  | 'all'
  | 'new'
  | 'current'
  | 'continuing'
  | 'expiring'
  | 'former'
  | 'pending'
  | 'no_subscription';

export interface CompanyTabDef {
  key: CompanyCategory;
  tab: string;
  label: string;
  hint: string;
}

export const COMPANY_TABS: CompanyTabDef[] = [
  { key: 'all', tab: '', label: 'كل الشركات', hint: 'كل الشركات المسجلة' },
  { key: 'new', tab: 'new_clients', label: 'العملاء الجدد', hint: 'سجلت خلال آخر 30 يومًا' },
  {
    key: 'current',
    tab: 'current_clients',
    label: 'العملاء الحاليون',
    hint: 'اشتراكها ساري الآن: مفعّل ولم يصل تاريخ انتهائه، حتى لو أُلغي التجديد',
  },
  {
    key: 'continuing',
    tab: 'continuing_clients',
    label: 'العملاء المستمرون',
    hint: 'اشتراكها ساري ودفعت أكثر من فترة اشتراك (جددت مرة على الأقل)',
  },
  {
    key: 'expiring',
    tab: 'about_to_expire',
    label: 'على وشك الانتهاء',
    hint: 'اشتراكها الساري ينتهي خلال 15 يومًا ولم تجدد',
  },
  {
    key: 'former',
    tab: 'previous_clients',
    label: 'العملاء السابقون',
    hint: 'كان لها اشتراك وانتهت مدته، ولا يوجد اشتراك ساري',
  },
  {
    key: 'pending',
    tab: 'pending',
    label: 'قيد الانتظار',
    hint: 'لم يُفعّل لها اشتراك بعد: دفع لم يكتمل أو قيد المراجعة',
  },
  {
    key: 'no_subscription',
    tab: 'no_subscription',
    label: 'بدون اشتراك',
    hint: 'لم تشترك في أي باقة',
  },
];

export const TAB_TO_CATEGORY: Record<string, CompanyCategory> = COMPANY_TABS.reduce(
  (acc, t) => {
    if (t.tab) acc[t.tab] = t.key;
    return acc;
  },
  {} as Record<string, CompanyCategory>
);

export interface CompanyTabCounts {
  all: number;
  new: number;
  current: number;
  continuing: number;
  expiring: number;
  former: number;
  pending: number;
  no_subscription: number;
}

export const EMPTY_TAB_COUNTS: CompanyTabCounts = {
  all: 0,
  new: 0,
  current: 0,
  continuing: 0,
  expiring: 0,
  former: 0,
  pending: 0,
  no_subscription: 0,
};

export type SubscriptionStatusKey =
  | 'active'
  | 'about_to_expire'
  | 'un_active'
  | 'inactive'
  | 'expired'
  | 'pending'
  | 'suspended'
  | 'no_subscription';

/** `current_app_plan` embedded in a feature row (object when the feature has a subscription). */
export interface AppPlanInfo {
  package_name?: string;
  package_price?: number | string | null;
  subscription_id?: string | number | null;
  subscription_start_date?: string | null;
  subscription_end_date?: string | null;
  status?: string;
  is_active?: boolean;
}

/** Feature assigned to a tenant — GET /tenancy/tenant/{id}/assign-features. */
export interface TenantFeatureRow {
  id: string | number;
  title?: string;
  slug?: string;
  is_published?: boolean;
  current_app_plan?: AppPlanInfo | string | null;
  description?: string;
  business_description?: string;
  translation?: { title?: { ar?: string; en?: string } };
  raw?: TenantFeatureRow;
}

/** Feature catalog row — GET /feature-toggle/features. */
export interface FeatureCatalogItem {
  id: string | number;
  title?: string;
  slug?: string;
  description?: string;
  business_description?: string;
  current_app_plan?: AppPlanInfo | string | null;
  translation?: { title?: { ar?: string; en?: string } };
}

export interface SubscriptionTenantOwner {
  id?: string | number;
  username?: string;
  email?: string;
  phone?: string;
}

/** GET /subscription/{id}/subscription → body.subscription. */
export interface SubscriptionDetails {
  id?: string | number;
  package?: { title?: string; price?: number | string | null } | null;
  package_name?: string;
  period_type?: string;
  period_days?: number;
  paid_amount?: number | string | null;
  status?: string;
  is_active?: boolean;
  canceled_at?: string | null;
  created_at?: string;
  updated_at?: string;
  ended_at?: string | null;
  tenant_owner?: SubscriptionTenantOwner | null;
}

/** GET /subscription/{id}/subscription_history → body.subscriptions[]. */
export interface SubscriptionHistoryRow {
  id?: string | number;
  package?: { title?: string } | null;
  package_name?: string;
  period_type?: string;
  period_days?: number;
  paid_amount?: number | string | null;
  status?: string;
  is_active?: boolean;
  canceled_at?: string | null;
  created_at?: string;
}

/** Flattened tenancy-setting item — GET /tenancy-setting/{id}/settings → body.settings. */
export interface TenantSettingItem {
  group: string;
  name?: string;
  label?: string;
  title?: string;
  value?: unknown;
  [key: string]: unknown;
}

export interface ResetChannel {
  channel: string;
  label: string;
  destination: string;
}

export interface AdminResetAccountType {
  value: string;
  label: string;
  available: boolean;
}

export interface AdminResetOptions {
  can_reset: boolean;
  account_types: AdminResetAccountType[];
  channels: ResetChannel[];
  password_min_length?: number;
  otp_length?: number;
}

export interface AdminResetState {
  id: string | number;
  status: { value: string; label: string };
  account_type: { label: string };
  channels: ResetChannel[];
  attempts_left?: number;
  resends_left?: number;
  server_time?: string;
  resend_available_at?: string;
  expires_at?: string;
  password_deadline?: string;
}

export interface FactoryResetNote {
  code: string;
  message: string;
}

export interface FactoryResetState {
  id: string | number;
  status: { value: string; label: string };
  channels: ResetChannel[];
  attempts_left?: number;
  resends_left?: number;
  server_time?: string;
  resend_available_at?: string;
  expires_at?: string;
}

export interface FactoryResetOptions {
  can_reset: boolean;
  blockers: FactoryResetNote[];
  warnings: FactoryResetNote[];
  channels: ResetChannel[];
  current_reset?: FactoryResetState | null;
  otp_length?: number;
}

export interface CompanyItem {
  id: string;
  username: string;
  slug: string;
  url: string;
  phone: string;
  email: string;
  avatarUrl?: string;
  avatarLetter: string;
  plan: string;
  packageLabel: string;
  sourceKey: string;
  sourceLabel: string;
  creationStatusKey: string;
  creationStatusLabel: string;
  creationStatusTone: BadgeTone;
  updatingStatusLabel: string;
  subscriptionStatusKey: string;
  subscriptionStatusLabel: string;
  subscriptionStatusTone: BadgeTone;
  subscriptionEndDate: string | null;
  accountStatusKey: string;
  accountStatusLabel: string;
  isAccountBlocked: boolean;
  type: string;
  version: string;
  invoicesCount: number;
  createdAt: string;
  updatedAt: string;
  lastLoginAt: string | null;
}

export interface CompanyFilters {
  category: CompanyCategory;
  plan?: 'free' | 'paid';
  status?: 'active' | 'un_active' | 'pending' | 'no_subscription';
  source?: 'web' | 'salla' | 'zid';
  startDate?: string;
  endDate?: string;
  search?: string;
  page?: number;
  sortBy?: string;
  sortOrder?: 'asc' | 'desc';
}

export interface UpdateCompanyDto {
  id: string;
  username: string;
  phone: string;
  email: string;
  status: string;
  authToken?: string;
}

export interface ChangePasswordDto {
  companyId: string;
  newPassword: string;
  confirmPassword: string;
}
