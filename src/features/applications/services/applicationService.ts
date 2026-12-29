import { requestEnvelope } from '@/services/api/helpers';
import { apiGet, normalizePage } from '@/services/api/helpers';
import { API_ENDPOINTS } from '@/services/api/endpoints';
import { ApiResponse, PaginatedSection } from '@/services/api/types';
import {
  AddonFormData,
  AddonItem,
  ApplicationFormData,
  ApplicationItem,
  ApplicationPackage,
  PackageFormData,
  PackageItem,
  SubscribedCompany,
  SubscribersQuery,
} from '../types/application.types';

/* -------------------------------------------------------------------------- */
/* Raw API rows                                                               */
/* -------------------------------------------------------------------------- */

interface Localized {
  ar?: string;
  en?: string;
}

type LocalizedText = string | Localized | null | undefined;

interface RawPackageItem {
  id?: number | string;
  title?: LocalizedText;
  translation?: { title?: Localized } | null;
  slug?: string | null;
  limit?: number | string | null;
}

interface RawPackage {
  id?: number | string;
  order?: number | string | null;
  slug?: string | null;
  title?: LocalizedText;
  description?: LocalizedText;
  translation?: {
    title?: Localized;
    description?: Localized;
    business_description?: Localized;
  } | null;
  price?: number | string | null;
  price_before_discount?: number | string | null;
  period?: string | null;
  limit?: number | string | null;
  is_active?: boolean | number | string | null;
  is_recommended?: boolean | number | string | null;
  is_premium?: boolean | number | string | null;
  is_business?: boolean | number | string | null;
  is_free_trial?: boolean | number | string | null;
  packageable_id?: number | string | null;
  package_items?: RawPackageItem[] | null;
}

interface RawFeature {
  id: number | string;
  title?: LocalizedText;
  description?: LocalizedText;
  translation?: {
    title?: Localized;
    description?: Localized;
  } | null;
  slug?: string | null;
  plan?: string | Localized | null;
  is_published?: boolean | number | string | null;
  subscribed_companies_count?: number | string | null;
  count_companies_subscribed?: number | string | null;
  packages?: RawPackage[] | null;
}

interface RawAddon {
  id: number | string;
  title?: LocalizedText;
  description?: LocalizedText;
  translation?: {
    title?: Localized;
    description?: Localized;
  } | null;
  slug?: string | null;
  logo_url?: string | null;
  yearly_price?: number | string | null;
  is_active?: boolean | number | string | null;
  subscribed_companies_count?: number | string | null;
  count_companies_subscribed?: number | string | null;
  created_at?: string | null;
}

interface RawSubscriber {
  id?: number | string;
  subscription_id?: number | string;
  company?: {
    company_name?: string;
    name?: string;
    owner_name?: string;
    phone?: string;
    email?: string;
  } | null;
  package?: {
    title?: LocalizedText;
    translation?: { title?: Localized } | null;
    price?: number | string | null;
    period?: string | null;
    quantity?: number | string | null;
  } | null;
  status?: string | null;
  status_label?: string | null;
  startd_at?: string | null;
  at_startd?: string | null;
  ended_at?: string | null;
  at_ended?: string | null;
  remaining_days?: number | string | null;
  days_remaining?: number | string | null;
  is_auto_renew?: boolean | number | string | null;
}

/* -------------------------------------------------------------------------- */
/* Mapping helpers                                                            */
/* -------------------------------------------------------------------------- */

const toNumber = (value: unknown, fallback = 0): number => {
  if (value === null || value === undefined || value === '') return fallback;
  const parsed = Number(value);
  return Number.isFinite(parsed) ? parsed : fallback;
};

const toNullableNumber = (value: unknown): number | null => {
  if (value === null || value === undefined || value === '') return null;
  const parsed = Number(value);
  return Number.isFinite(parsed) ? parsed : null;
};

const toBool = (value: unknown, fallback = false): boolean => {
  if (value === null || value === undefined || value === '') return fallback;
  return Boolean(Number(value));
};

const pairFrom = (
  value: LocalizedText,
  translation: Localized | null | undefined
): { ar: string; en: string } => {
  if (translation && (translation.ar || translation.en)) {
    return { ar: translation.ar ?? translation.en ?? '', en: translation.en ?? translation.ar ?? '' };
  }
  if (typeof value === 'string') return { ar: value, en: value };
  if (value && typeof value === 'object') {
    return { ar: value.ar ?? value.en ?? '', en: value.en ?? value.ar ?? '' };
  }
  return { ar: '', en: '' };
};

const toPackageItem = (row: RawPackageItem, index: number, packageId: string): PackageItem => {
  const pair = pairFrom(row.title, row.translation?.title);
  return {
    id: row.id !== undefined && row.id !== null ? String(row.id) : undefined,
    titleAr: pair.ar,
    titleEn: pair.en,
    slug: row.slug ?? '',
    limit: toNullableNumber(row.limit),
    ...(row.id === undefined ? { id: `item-${packageId}-${index + 1}` } : {}),
  };
};

const toPackage = (row: RawPackage, index: number): ApplicationPackage => {
  const title = pairFrom(row.title, row.translation?.title);
  const description = pairFrom(row.description, row.translation?.description);
  const items = row.package_items ?? [];
  const period = row.period === 'year' ? 'year' : 'month';

  return {
    id: String(row.id ?? row.slug ?? `package-${index + 1}`),
    order: toNumber(row.order, index + 1),
    slug: row.slug ?? '',
    titleAr: title.ar,
    titleEn: title.en,
    descAr: description.ar,
    descEn: description.en,
    price: toNumber(row.price),
    priceBeforeDiscount: toNumber(row.price_before_discount),
    period,
    limit: toNullableNumber(row.limit ?? items[0]?.limit),
    isActive: toBool(row.is_active, true),
    isRecommended: toBool(row.is_recommended),
    isPremium: toBool(row.is_premium),
    isBusiness: toBool(row.is_business),
    isFreeTrial:
      row.is_free_trial === undefined || row.is_free_trial === null
        ? null
        : Boolean(toBool(row.is_free_trial)),
    items: items.map((item, itemIndex) => toPackageItem(item, itemIndex, String(row.id ?? index))),
  };
};

const planValue = (plan: RawFeature['plan']): 'free' | 'premium' => {
  const value =
    plan && typeof plan === 'object'
      ? (plan as { value?: string; slug?: string }).value ?? (plan as { slug?: string }).slug
      : plan;
  return value === 'premium' ? 'premium' : 'free';
};

const toApplication = (row: RawFeature): ApplicationItem => {
  const title = pairFrom(row.title, row.translation?.title);
  const packages = (row.packages ?? []).map(toPackage);

  return {
    id: String(row.id),
    title: typeof row.title === 'string' ? row.title : title.ar || title.en,
    titleAr: title.ar,
    titleEn: title.en,
    slug: row.slug ?? '',
    plan: planValue(row.plan),
    isPublished: toBool(row.is_published, true),
    subscribedCompaniesCount: toNumber(
      row.subscribed_companies_count ?? row.count_companies_subscribed
    ),
    packages,
  };
};

const toAddon = (row: RawAddon): AddonItem => {
  const title = pairFrom(row.title, row.translation?.title);
  const description = pairFrom(row.description, row.translation?.description);

  return {
    id: String(row.id),
    title: typeof row.title === 'string' ? row.title : title.ar || title.en,
    titleAr: title.ar,
    titleEn: title.en,
    descriptionAr: description.ar,
    descriptionEn: description.en,
    slug: row.slug ?? '',
    logoUrl: row.logo_url ?? '',
    yearlyPrice: toNumber(row.yearly_price),
    isActive: toBool(row.is_active, true),
    subscribedCompaniesCount: toNumber(
      row.subscribed_companies_count ?? row.count_companies_subscribed
    ),
    createdAt: row.created_at ?? '',
  };
};

const toSubscriber = (row: RawSubscriber, index: number): SubscribedCompany => {
  const company = row.company ?? {};
  const pkg = row.package ?? {};
  const title = pairFrom(pkg.title, pkg.translation?.title);
  const status = row.status ?? '';

  return {
    id: String(row.id ?? row.subscription_id ?? `subscriber-${index + 1}`),
    companyName: company.company_name || company.name || '-',
    ownerName: company.owner_name || '',
    phone: company.phone || '',
    email: company.email || '',
    packageTitle: title.ar || title.en || '-',
    price: toNullableNumber(pkg.price),
    period: pkg.period ?? '',
    quantity: toNullableNumber(pkg.quantity),
    status,
    statusLabel: row.status_label ?? '',
    startDate: row.startd_at ?? row.at_startd ?? '',
    endDate: row.ended_at ?? row.at_ended ?? '',
    remainingDays: toNullableNumber(row.remaining_days ?? row.days_remaining),
    isAutoRenew: toBool(row.is_auto_renew),
  };
};

/* -------------------------------------------------------------------------- */
/* Write payloads                                                             */
/* -------------------------------------------------------------------------- */

const localized = (ar: string, en: string) => ({ ar, en });

const applicationPayload = (form: ApplicationFormData) => ({
  title: localized(form.titleAr.trim(), form.titleEn.trim() || form.titleAr.trim()),
  slug: form.slug.trim(),
  plan: form.plan,
  is_published: form.isPublished,
});

const itemPayload = (item: PackageItem, fallbackLimit: number | null) => ({
  title: localized(item.titleAr.trim(), item.titleEn.trim() || item.titleAr.trim()),
  slug: item.slug || '',
  limit: item.limit ?? fallbackLimit ?? null,
});

const packagePayload = (form: PackageFormData, packageableId: string | number) => {
  const titleAr = form.titleAr.trim();
  const titleEn = form.titleEn.trim();
  const descAr = form.descAr.trim();
  const descEn = form.descEn.trim();

  return {
    packageable_type: 'application',
    packageable_id: toNumber(packageableId),
    title: localized(titleAr, titleEn),
    description: localized(descAr, descEn),
    business_description: localized(descAr, descEn),
    price: form.price ? toNumber(form.price) : toNumber(form.priceBeforeDiscount),
    price_before_discount: form.priceBeforeDiscount
      ? toNumber(form.priceBeforeDiscount)
      : toNumber(form.price),
    slug: form.slug,
    period: form.period || 'month',
    order: form.order !== null && form.order !== undefined ? toNumber(form.order, 1) : 1,
    is_recommended: form.isRecommended,
    is_premium: form.isPremium,
    is_business: form.isBusiness,
    is_active: form.isActive,
    ...(form.isFreeTrial !== null && form.isFreeTrial !== undefined
      ? { is_free_trial: form.isFreeTrial }
      : {}),
    package_items: form.items
      .filter((item) => item.titleAr.trim() || item.titleEn.trim())
      .map((item) => itemPayload(item, form.limit)),
  };
};

/** Full payload used by the status toggle — rebuilds every field from the detail row. */
const packageTogglePayload = (
  row: RawPackage,
  packageableId: string | number,
  isActive: boolean
) => {
  const title = pairFrom(row.title, row.translation?.title);
  const description = pairFrom(row.description, row.translation?.description);
  const business = pairFrom(undefined, row.translation?.business_description);
  const items = row.package_items ?? [];

  return {
    packageable_type: 'application',
    packageable_id: toNumber(row.packageable_id ?? packageableId),
    title: localized(title.ar, title.en || title.ar),
    description: localized(description.ar, description.en || description.ar),
    business_description: localized(
      business.ar || description.ar,
      business.en || description.en || description.ar
    ),
    price: row.price !== undefined && row.price !== null && row.price !== ''
      ? toNumber(row.price)
      : toNumber(row.price_before_discount),
    price_before_discount:
      row.price_before_discount !== undefined &&
      row.price_before_discount !== null &&
      row.price_before_discount !== ''
        ? toNumber(row.price_before_discount)
        : toNumber(row.price),
    slug: row.slug ?? '',
    period: row.period || 'month',
    order:
      row.order !== null && row.order !== undefined && row.order !== ''
        ? toNumber(row.order, 1)
        : 1,
    is_recommended: toBool(row.is_recommended),
    is_premium: toBool(row.is_premium),
    is_business: toBool(row.is_business),
    is_active: isActive,
    package_items: items.map((item) => {
      const itemTitle = pairFrom(item.title, item.translation?.title);
      return {
        title: localized(itemTitle.ar, itemTitle.en || itemTitle.ar),
        slug: item.slug ?? '',
        limit: toNullableNumber(item.limit),
      };
    }),
  };
};

/* -------------------------------------------------------------------------- */
/* Cached raw rows (for detail refreshes)                                     */
/* -------------------------------------------------------------------------- */

const featureRows = new Map<string, RawFeature>();
const addonRows = new Map<string, RawAddon>();

const pickPaginatedSection = <T>(body: Record<string, unknown> | null | undefined) => {
  if (!body || typeof body !== 'object') return undefined;
  for (const value of Object.values(body)) {
    if (value && typeof value === 'object' && Array.isArray((value as { data?: unknown }).data)) {
      return value as PaginatedSection<T>;
    }
  }
  return undefined;
};

const sectionMeta = <T>(section: PaginatedSection<T> | undefined) => {
  const page = normalizePage(section);
  return {
    items: page.items,
    meta: {
      total: page.total,
      page: page.currentPage,
      limit: page.perPage,
      totalPages: page.lastPage,
    },
  };
};

/* -------------------------------------------------------------------------- */
/* Service                                                                    */
/* -------------------------------------------------------------------------- */

export const applicationService = {
  async getApplications(search?: string, page = 1): Promise<ApiResponse<ApplicationItem[]>> {
    const body = await apiGet<{ feature_toggle?: PaginatedSection<RawFeature> }>(
      API_ENDPOINTS.FEATURES.LIST,
      // Live sends page 0 while searching so the backend returns the filtered set.
      { params: { search: search || undefined, page: search ? 0 : page } }
    );
    const { items, meta } = sectionMeta(body?.feature_toggle);
    items.forEach((row) => featureRows.set(String(row.id), row));

    return { success: true, data: items.map(toApplication), meta };
  },

  async getApplication(id: string): Promise<ApiResponse<ApplicationItem | null>> {
    const body = await apiGet<{ feature_toggle?: RawFeature }>(API_ENDPOINTS.FEATURES.DETAIL(id));
    const row = body?.feature_toggle;
    if (!row) return { success: true, data: null };
    featureRows.set(String(row.id), row);
    return { success: true, data: toApplication(row) };
  },

  async createApplication(form: ApplicationFormData): Promise<ApiResponse<ApplicationItem>> {
    const envelope = await requestEnvelope<{ feature_toggle?: RawFeature }>({
      url: API_ENDPOINTS.FEATURES.LIST,
      method: 'POST',
      data: applicationPayload(form),
    });
    const row = envelope.body?.feature_toggle;
    if (row) featureRows.set(String(row.id), row);

    return {
      success: true,
      message: envelope.message,
      data: row
        ? toApplication(row)
        : ({
            id: '',
            title: form.titleAr,
            titleAr: form.titleAr,
            titleEn: form.titleEn,
            slug: form.slug,
            plan: form.plan,
            isPublished: form.isPublished,
            subscribedCompaniesCount: 0,
            packages: [],
          } satisfies ApplicationItem),
    };
  },

  async updateApplication(id: string, form: ApplicationFormData): Promise<ApiResponse<void>> {
    const envelope = await requestEnvelope({
      url: API_ENDPOINTS.FEATURES.DETAIL(id),
      method: 'PUT',
      data: applicationPayload(form),
    });
    featureRows.delete(id);
    return { success: true, message: envelope.message, data: undefined };
  },

  async getAddons(search?: string, page = 1): Promise<ApiResponse<AddonItem[]>> {
    const body = await apiGet<{ features?: PaginatedSection<RawAddon> }>(
      API_ENDPOINTS.PACKAGES.FEATURES,
      { params: { search: search || undefined, page } }
    );
    const { items, meta } = sectionMeta(body?.features);
    items.forEach((row) => addonRows.set(String(row.id), row));

    return { success: true, data: items.map(toAddon), meta };
  },

  async getAddon(id: string): Promise<ApiResponse<AddonItem | null>> {
    const body = await apiGet<{ feature?: RawAddon }>(API_ENDPOINTS.PACKAGES.FEATURE_DETAIL(id));
    const row = body?.feature;
    if (!row) return { success: true, data: null };
    addonRows.set(String(row.id), row);
    return { success: true, data: toAddon(row) };
  },

  async updateAddon(
    id: string,
    form: AddonFormData,
    logoFile: File | null
  ): Promise<ApiResponse<void>> {
    const payload = new FormData();
    if (logoFile) payload.append('logo', logoFile);

    const titleAr = form.titleAr.trim();
    const titleEn = form.titleEn.trim() || titleAr;
    const descAr = form.descriptionAr.trim() || titleAr;
    const descEn = form.descriptionEn.trim() || titleEn;

    payload.append('title[ar]', titleAr);
    payload.append('title[en]', titleEn);
    payload.append('description[ar]', descAr);
    payload.append('description[en]', descEn);
    payload.append('slug', form.slug.trim());
    payload.append('yearly_price', String(form.yearlyPrice ?? 0));
    payload.append('is_active', form.isActive ? '1' : '0');

    const envelope = await requestEnvelope({
      url: API_ENDPOINTS.PACKAGES.FEATURE_DETAIL(id),
      method: 'POST',
      data: payload,
      headers: { 'Content-Type': 'multipart/form-data' },
    });
    addonRows.delete(id);

    return { success: true, message: envelope.message, data: undefined };
  },

  async getPackage(id: string): Promise<ApplicationPackage | null> {
    const body = await apiGet<{ package?: RawPackage } & RawPackage>(API_ENDPOINTS.PACKAGES.DETAIL(id));
    const row = body?.package ?? (body as RawPackage);
    if (!row || typeof row !== 'object' || !('id' in row)) return null;
    return toPackage(row, 0);
  },

  async savePackage(
    featureId: string,
    form: PackageFormData,
    packageId?: string
  ): Promise<ApiResponse<void>> {
    const envelope = await requestEnvelope({
      url: packageId
        ? API_ENDPOINTS.PACKAGES.DETAIL(packageId)
        : API_ENDPOINTS.PACKAGES.LIST,
      method: packageId ? 'PUT' : 'POST',
      data: packagePayload(form, featureId),
    });

    return { success: true, message: envelope.message, data: undefined };
  },

  async deletePackage(packageId: string): Promise<ApiResponse<void>> {
    const envelope = await requestEnvelope({
      url: API_ENDPOINTS.PACKAGES.DETAIL(packageId),
      method: 'DELETE',
    });
    return { success: true, message: envelope.message, data: undefined };
  },

  async togglePackage(
    featureId: string,
    pkg: ApplicationPackage
  ): Promise<ApiResponse<void>> {
    const body = await apiGet<{ package?: RawPackage } & RawPackage>(
      API_ENDPOINTS.PACKAGES.DETAIL(pkg.id)
    );
    const row = body?.package ?? (body as RawPackage);
    if (!row || typeof row !== 'object' || !('id' in row)) {
      throw new Error('تعذر تحميل بيانات الباقة، يرجى المحاولة مرة أخرى');
    }

    const envelope = await requestEnvelope({
      url: API_ENDPOINTS.PACKAGES.DETAIL(pkg.id),
      method: 'PUT',
      data: packageTogglePayload(row, featureId, !pkg.isActive),
    });

    return { success: true, message: envelope.message, data: undefined };
  },

  async getSubscribers(
    targetType: 'application' | 'addon',
    targetId: string,
    query: SubscribersQuery
  ): Promise<ApiResponse<SubscribedCompany[]>> {
    const url =
      targetType === 'application'
        ? `${API_ENDPOINTS.FEATURES.DETAIL(targetId)}/subscribers`
        : `${API_ENDPOINTS.PACKAGES.FEATURE_DETAIL(targetId)}/subscribers`;

    const body = await apiGet<Record<string, unknown>>(url, {
      params: {
        search: query.search?.trim() || undefined,
        page: query.page ?? 1,
        ...(query.status && query.status !== 'all' ? { status: query.status } : {}),
      },
    });

    const section =
      (body?.subscribers as PaginatedSection<RawSubscriber> | undefined) ??
      pickPaginatedSection<RawSubscriber>(body);
    const { items, meta } = sectionMeta(section);

    return { success: true, data: items.map(toSubscriber), meta };
  },
};
