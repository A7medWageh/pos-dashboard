import { apiGet, normalizePage, requestEnvelope } from '@/services/api/helpers';
import { API_ENDPOINTS } from '@/services/api/endpoints';
import {
  FeatureSlugOption,
  WebsitePackageFormValues,
  WebsitePackagesListResult,
  WebsitePackageRow,
  WebsitePackagesQuery,
} from '../types/websitePackage.types';

const rowsOf = (body: Record<string, unknown>): WebsitePackageRow[] => {
  const raw = body.packages ?? body.data ?? body;
  if (Array.isArray(raw)) return raw as WebsitePackageRow[];
  if (raw && typeof raw === 'object') {
    const inner = (raw as { data?: unknown }).data;
    if (Array.isArray(inner)) return inner as WebsitePackageRow[];
  }
  return [];
};

const buildPayload = (values: WebsitePackageFormValues, packageableId: number | null) => {
  const order =
    values.order !== '' && values.order !== null && values.order !== undefined
      ? Number(values.order)
      : null;
  const items = values.isBusiness
    ? []
    : values.packageItems.map((item) => ({
        title: { ar: (item.titleAr ?? '').trim(), en: (item.titleEn ?? '').trim() },
        slug: item.slug,
        limit: item.limit ?? null,
      }));
  const price = values.isBusiness
    ? 0
    : values.discount && values.price
      ? values.price
      : values.priceBeforeDiscount;

  return {
    title: { ar: values.titleAr.trim(), en: values.titleEn.trim() },
    description: { ar: values.descriptionAr.trim(), en: values.descriptionEn.trim() },
    business_description: {
      ar: values.isBusiness ? (values.businessDescriptionAr || '').trim() : '',
      en: values.isBusiness ? (values.businessDescriptionEn || '').trim() : '',
    },
    price,
    price_before_discount: values.isBusiness ? 0 : values.priceBeforeDiscount,
    slug: values.slug.trim(),
    period: values.period,
    is_recommended: Boolean(values.isRecommended),
    is_business: Boolean(values.isBusiness),
    is_premium: Boolean(values.isPremium),
    is_free_trial: Boolean(values.isFreeTrial),
    is_active: Boolean(values.isActive),
    order,
    packageable_type: 'application',
    packageable_id: packageableId,
    package_items: items,
  };
};

export const websitePackageService = {
  async getPackages(query: WebsitePackagesQuery): Promise<WebsitePackagesListResult> {
    const params: Record<string, unknown> = {
      search: query.search?.trim() || undefined,
      page: query.page,
    };
    if (query.status && query.status !== 'all') params.status = query.status;
    if (query.period && query.period !== 'all') params.period = query.period;
    if (query.sortBy) {
      params.sort_by = query.sortBy === 'is_active' ? 'status' : query.sortBy;
      params.sort_order = query.sortOrder;
    }
    const body = await apiGet<{ packages?: Parameters<typeof normalizePage>[0] }>(
      API_ENDPOINTS.PACKAGES.LIST,
      { params }
    );
    const page = normalizePage(body.packages);
    return {
      items: page.items as WebsitePackageRow[],
      total: page.total,
      lastPage: page.lastPage,
      currentPage: page.currentPage,
    };
  },

  async getPackage(id: number | string): Promise<WebsitePackageRow | null> {
    const body = await apiGet<Record<string, unknown>>(API_ENDPOINTS.PACKAGES.DETAIL(id));
    const candidate = (body.package ?? body) as WebsitePackageRow;
    return candidate && typeof candidate === 'object' ? candidate : null;
  },

  async createPackage(
    values: WebsitePackageFormValues,
    packageableId: number | null = null
  ): Promise<string> {
    const envelope = await requestEnvelope<Record<string, unknown>>({
      url: API_ENDPOINTS.PACKAGES.LIST,
      method: 'POST',
      data: buildPayload(values, packageableId),
    });
    return envelope.message ?? '';
  },

  async updatePackage(
    id: number | string,
    values: WebsitePackageFormValues,
    packageableId: number | null = null
  ): Promise<string> {
    const envelope = await requestEnvelope<Record<string, unknown>>({
      url: API_ENDPOINTS.PACKAGES.DETAIL(id),
      method: 'PATCH',
      data: buildPayload(values, packageableId),
    });
    return envelope.message ?? '';
  },

  async deletePackage(id: number | string): Promise<string> {
    const envelope = await requestEnvelope<unknown>({
      url: API_ENDPOINTS.PACKAGES.DETAIL(id),
      method: 'DELETE',
    });
    return envelope.message ?? '';
  },

  async reorderPackages(packages: { id: number; order: number }[]): Promise<void> {
    await requestEnvelope<unknown>({
      url: API_ENDPOINTS.PACKAGES.REORDER,
      method: 'POST',
      data: { packages },
    });
  },

  /**
   * Re-places a saved package at the requested order, mirroring the live
   * store's `syncPackageOrder` (fetch all, splice, renumber, save).
   */
  async syncPackageOrder(
    id: number | null | undefined,
    order: number | null,
    slug?: string
  ): Promise<void> {
    if (order == null || order < 0) return;

    let rows = await this.getAllPackages();
    if (!rows.length) {
      const first = await this.getPackages({ page: 1 });
      rows = [...first.items];
      for (let page = 2; page <= first.lastPage; page += 1) {
        const next = await this.getPackages({ page });
        rows.push(...next.items);
      }
    }
    if (!rows.length) return;

    const seen = new Set<number>();
    const unique: WebsitePackageRow[] = [];
    rows.forEach((row) => {
      const numeric = Number(row.id);
      if (numeric && !seen.has(numeric)) {
        seen.add(numeric);
        unique.push(row);
      }
    });
    unique.sort((a, b) => {
      const orderA = Number(a.order ?? 0);
      const orderB = Number(b.order ?? 0);
      return orderA !== orderB ? orderA - orderB : (Number(b.id) || 0) - (Number(a.id) || 0);
    });

    const normalizedSlug = slug ? String(slug).trim().toLowerCase() : '';
    const targetId = id != null && !Number.isNaN(Number(id)) && Number(id) > 0 ? Number(id) : null;
    const index = unique.findIndex(
      (row) =>
        (targetId !== null && Number(row.id) === targetId) ||
        (normalizedSlug !== '' &&
          String(row.slug ?? '').trim().toLowerCase() === normalizedSlug)
    );

    let target: WebsitePackageRow | undefined;
    if (index !== -1) {
      target = unique.splice(index, 1)[0];
      if (target && targetId && !target.id) target.id = targetId;
    } else if (targetId) {
      target = { id: targetId, slug };
    }
    if (!target || !target.id || Number.isNaN(Number(target.id))) return;

    const insertAt = Math.max(0, Math.min((order <= 0 ? 1 : order) - 1, unique.length));
    unique.splice(insertAt, 0, target);

    const payload = unique
      .filter((row) => Number(row.id) > 0)
      .map((row, position) => ({ id: Number(row.id), order: position + 1 }));
    if (payload.length) await this.reorderPackages(payload);
  },

  async getAllPackages(): Promise<WebsitePackageRow[]> {
    const body = await apiGet<Record<string, unknown>>(API_ENDPOINTS.PACKAGES.ALL);
    return rowsOf(body);
  },

  async getFeatureSlugs(): Promise<FeatureSlugOption[]> {
    const body = await apiGet<Record<string, unknown>>(API_ENDPOINTS.PACKAGES.FEATURE_SLUGS);
    const raw = body.data ?? body;
    return Array.isArray(raw) ? (raw as FeatureSlugOption[]) : [];
  },

  rowsOf,
};
