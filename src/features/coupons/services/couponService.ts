import { apiDelete, apiGet, apiPatch, apiPost, normalizePage } from '@/services/api/helpers';
import { API_ENDPOINTS } from '@/services/api/endpoints';
import { ApiResponse, PaginatedSection } from '@/services/api/types';
import {
  ApplicableModel,
  BeneficiaryCompany,
  Coupon,
  CouponStatus,
  CouponUsage,
  CreateCouponDto,
  DiscountType,
  UpdateCouponDto,
} from '../types/coupon.types';

/* -------------------------------------------------------------------------- */
/* Real API row shapes (reverse-engineered from couponsStore / list chunk)     */
/* -------------------------------------------------------------------------- */

type Localized = string | Record<string, unknown> | null | undefined;

interface CouponRow {
  id: number | string;
  title?: Localized;
  translation?: Record<string, unknown> | null;
  code?: string | null;
  usage_limit?: number | string | null;
  max_use_per_person?: number | string | null;
  used_counter?: number | string | null;
  usages_count?: number | string | null;
  start_date?: string | null;
  end_date?: string | null;
  period?: string | null;
  discount_type?: string | null;
  discount_value?: number | string | null;
  apply_to?: string | null;
  status?: boolean | number | string | null;
  deletable?: boolean | null;
}

interface BeneficiaryRow {
  id?: number | string;
  status?: string | number | boolean | null;
  company?: {
    company_name?: string;
    owner_name?: string;
    name?: string;
    status?: string | number | boolean | null;
  } | null;
  coupon?: {
    id?: number | string;
    code?: string | null;
    title?: Localized;
    translation?: Record<string, unknown> | null;
    discount_type?: string | null;
    discount_value?: number | string | null;
    end_date?: string | null;
    status?: string | number | boolean | null;
  } | null;
  applied_to?: { type?: string; type_label?: string; id?: number | string; title?: string } | null;
  used_at?: string | null;
  created_at?: string | null;
}

interface CouponUsageRow {
  id?: number | string;
  company?: { company_name?: string; owner_name?: string; name?: string } | null;
  company_name?: string | null;
  used_at?: string | null;
  created_at?: string | null;
}

/** Raw rows of the last fetched page, used to complete partial update payloads. */
const couponRows = new Map<string, CouponRow>();

/* -------------------------------------------------------------------------- */
/* Mapping helpers                                                            */
/* -------------------------------------------------------------------------- */

const toNumber = (value: unknown, fallback = 0): number => {
  if (value === null || value === undefined || value === '') return fallback;
  const parsed = Number(value);
  return Number.isFinite(parsed) ? parsed : fallback;
};

/** Parses "25%" / "100 ر.س" / 100 into a number. */
const parseAmount = (value: unknown): number => {
  if (typeof value === 'number') return Number.isFinite(value) ? value : 0;
  if (typeof value !== 'string') return 0;
  const parsed = Number(value.replace(/[^\d.-]/g, ''));
  return Number.isFinite(parsed) ? parsed : 0;
};

const pickText = (value: Localized, lang: 'ar' | 'en'): string => {
  if (!value) return '';
  if (typeof value === 'string') return value;
  const localized = value[lang];
  return typeof localized === 'string' ? localized : '';
};

const pickTranslated = (
  translation: Record<string, unknown> | null | undefined,
  key: string,
  lang: 'ar' | 'en'
): string => {
  if (!translation) return '';
  const node = translation[key];
  if (typeof node === 'string') return node;
  if (node && typeof node === 'object') {
    const localized = (node as Record<string, unknown>)[lang];
    if (typeof localized === 'string') return localized;
  }
  return '';
};

const datePart = (value?: string | null): string => {
  if (!value) return '';
  const d = new Date(value);
  if (Number.isNaN(d.getTime())) return value.slice(0, 10);
  const pad = (n: number) => String(n).padStart(2, '0');
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
};

const timePart = (value?: string | null): string => {
  if (!value) return '';
  const parts = value.trim().split(' ');
  return parts.length > 1 ? parts[1] ?? '' : '';
};

const toDiscountType = (value?: string | null): DiscountType =>
  value === 'fixed' ? 'مبلغ ثابت' : 'نسبة مئوية';

const toApiDiscountType = (value: DiscountType): 'percentage' | 'fixed' =>
  value === 'مبلغ ثابت' ? 'fixed' : 'percentage';

const formatDiscountValue = (raw: unknown, type?: string | null): string => {
  if (raw === null || raw === undefined || raw === '') return '-';
  return type === 'fixed' ? `${raw} ر.س` : `${raw}%`;
};

/** Mirrors the live `Ve()` status helper (inactive → expired → upcoming → active). */
const resolveStatus = (row: CouponRow): CouponStatus => {
  if (row.status === 0 || row.status === '0' || row.status === false || row.status === 'inactive') {
    return 'غير نشط';
  }
  const now = Date.now();
  if (row.end_date) {
    const end = new Date(row.end_date);
    end.setHours(23, 59, 59, 999);
    if (!Number.isNaN(end.getTime()) && end.getTime() < now) return 'منتهي';
  }
  if (row.start_date) {
    const start = new Date(row.start_date);
    start.setHours(0, 0, 0, 0);
    if (!Number.isNaN(start.getTime()) && start.getTime() > now) return 'قادم';
  }
  return 'نشط';
};

const toCoupon = (row: CouponRow): Coupon => {
  const discountType = toDiscountType(row.discount_type);

  return {
    id: String(row.id),
    code: row.code ?? '',
    titleAr: pickTranslated(row.translation, 'title', 'ar') || pickText(row.title, 'ar'),
    titleEn: pickTranslated(row.translation, 'title', 'en') || pickText(row.title, 'en'),
    discountValue: formatDiscountValue(row.discount_value, row.discount_type),
    discountRaw: toNumber(row.discount_value),
    discountType,
    startDate: datePart(row.start_date),
    endDate: datePart(row.end_date),
    status: resolveStatus(row),
    maxUsers: toNumber(row.usage_limit),
    currentUsers: toNumber(row.used_counter ?? row.usages_count),
    applicableTo: row.apply_to ?? '',
    period: row.period ?? '',
    deletable: row.deletable !== false,
  };
};

const beneficiaryStatus = (row: BeneficiaryRow): BeneficiaryCompany['status'] => {
  const raw = row.status ?? row.company?.status ?? row.coupon?.status;
  if (raw !== null && raw !== undefined) {
    const value = String(raw).toLowerCase();
    if (value === 'active' || value === '1' || value === 'true') return 'نشط';
    if (['expired', 'inactive', '0', 'false', 'ended'].includes(value)) return 'غير نشط';
  }
  if (row.coupon?.end_date) {
    const end = new Date(row.coupon.end_date);
    if (!Number.isNaN(end.getTime()) && end.getTime() < Date.now()) return 'غير نشط';
  }
  return 'نشط';
};

const appliedToLabel = (row: BeneficiaryRow): string => {
  const node = row.applied_to;
  if (!node) return '-';
  const type = node.type_label || node.type || '';
  if (node.title) return type ? `${type} — ${node.title}` : node.title;
  return type || '-';
};

const toBeneficiary = (row: BeneficiaryRow, index: number): BeneficiaryCompany => {
  const companyName =
    row.company?.company_name || row.company?.name || row.company?.owner_name || '—';

  return {
    id: String(row.id ?? `beneficiary-${index + 1}`),
    companyName,
    companyOwner: row.company?.owner_name || '',
    initial: companyName.trim().charAt(0) || 'ش',
    couponCode: row.coupon?.code ?? '-',
    discountValue: formatDiscountValue(row.coupon?.discount_value, row.coupon?.discount_type),
    appliedTo: appliedToLabel(row),
    usedAt: datePart(row.used_at ?? row.created_at),
    usedAtTime: timePart(row.used_at ?? row.created_at),
    status: beneficiaryStatus(row),
  };
};

const toUsage = (row: CouponUsageRow, index: number): CouponUsage => ({
  id: String(row.id ?? `usage-${index + 1}`),
  companyName:
    row.company?.company_name || row.company?.owner_name || row.company?.name || row.company_name || '—',
  usedAt: datePart(row.used_at ?? row.created_at),
});

const SPECIAL_MODEL_LABELS: Record<string, string> = {
  packages: 'الباقات',
  applications: 'التطبيقات',
  addons: 'الإضافات',
};

const modelLabel = (key: string, label: string): string => {
  const normalized = key.toLowerCase().replace(/[^a-z]/g, '');
  if (SPECIAL_MODEL_LABELS[normalized]) return SPECIAL_MODEL_LABELS[normalized];
  const fromLabel = normalized.startsWith('addon') ? 'الإضافات' : '';
  return fromLabel || label || key;
};

/* -------------------------------------------------------------------------- */
/* Write payloads                                                             */
/* -------------------------------------------------------------------------- */

/** Mirrors the live save payload — `period` and `applicable_ids` are NOT sent. */
const buildCouponPayload = (dto: CreateCouponDto) => ({
  code: dto.code.trim(),
  title: { ar: dto.titleAr, en: dto.titleEn },
  discount_type: toApiDiscountType(dto.discountType),
  discount_value: parseAmount(dto.discountValue),
  usage_limit: dto.maxUsers ? dto.maxUsers : null,
  max_use_per_person: 1,
  status: dto.status === 'نشط',
  apply_to: dto.applicableTo,
  start_date: dto.startDate,
  end_date: dto.endDate,
});

const localCouponFromDto = (id: string, dto: CreateCouponDto, currentUsers = 0): Coupon => {
  const raw = parseAmount(dto.discountValue);
  return {
    id,
    code: dto.code,
    titleAr: dto.titleAr,
    titleEn: dto.titleEn,
    discountValue: formatDiscountValue(raw, toApiDiscountType(dto.discountType)),
    discountRaw: raw,
    discountType: dto.discountType,
    startDate: datePart(dto.startDate),
    endDate: datePart(dto.endDate),
    status: dto.status,
    maxUsers: dto.maxUsers,
    currentUsers,
    applicableTo: dto.applicableTo,
    period: dto.period,
    deletable: true,
  };
};

/* -------------------------------------------------------------------------- */
/* Service                                                                    */
/* -------------------------------------------------------------------------- */

export const couponService = {
  async getCoupons(search?: string, page = 1): Promise<ApiResponse<Coupon[]>> {
    const body = await apiGet<{ coupons?: PaginatedSection<CouponRow> }>(API_ENDPOINTS.COUPONS.LIST, {
      params: { search: search || undefined, page },
    });
    const pageData = normalizePage(body?.coupons);
    pageData.items.forEach((row) => couponRows.set(String(row.id), row));

    return {
      success: true,
      data: pageData.items.map(toCoupon),
      meta: {
        total: pageData.total,
        page: pageData.currentPage,
        limit: pageData.perPage,
        totalPages: pageData.lastPage,
      },
    };
  },

  /** Full coupon row — used before opening the edit dialog, matching the live flow. */
  async getCoupon(id: string): Promise<Coupon> {
    const body = await apiGet<{ coupon?: CouponRow }>(API_ENDPOINTS.COUPONS.DETAIL(id));
    const row = body?.coupon;
    if (!row) throw new Error('لم يتم العثور على كود الخصم');
    couponRows.set(String(row.id), row);
    return toCoupon(row);
  },

  async getBeneficiaryCompanies(
    page = 1,
    options: { search?: string; couponId?: string; applyTo?: string } = {}
  ): Promise<ApiResponse<BeneficiaryCompany[]>> {
    const body = await apiGet<{ beneficiaries?: PaginatedSection<BeneficiaryRow> }>(
      API_ENDPOINTS.COUPONS.BENEFICIARIES,
      {
        params: {
          page,
          search: options.search || undefined,
          coupon_id: options.couponId || undefined,
          apply_to: options.applyTo || undefined,
        },
      }
    );
    const pageData = normalizePage(body?.beneficiaries);

    return {
      success: true,
      data: pageData.items.map(toBeneficiary),
      meta: {
        total: pageData.total,
        page: pageData.currentPage,
        limit: pageData.perPage,
        totalPages: pageData.lastPage,
      },
    };
  },

  async createCoupon(dto: CreateCouponDto): Promise<ApiResponse<Coupon>> {
    const body = await apiPost<{ coupon?: CouponRow }>(API_ENDPOINTS.COUPONS.LIST, buildCouponPayload(dto));
    const created = body?.coupon;
    if (created) couponRows.set(String(created.id), created);

    return {
      success: true,
      message: 'تم إنشاء كود الخصم بنجاح',
      data: created ? toCoupon(created) : localCouponFromDto('', dto),
    };
  },

  async updateCoupon(id: string, dto: UpdateCouponDto): Promise<ApiResponse<Coupon>> {
    const current = couponRows.get(id);
    const currentCoupon = current ? toCoupon(current) : undefined;

    const merged: CreateCouponDto = {
      code: dto.code ?? currentCoupon?.code ?? '',
      titleAr: dto.titleAr ?? currentCoupon?.titleAr ?? '',
      titleEn: dto.titleEn ?? currentCoupon?.titleEn ?? '',
      discountType: dto.discountType ?? currentCoupon?.discountType ?? 'نسبة مئوية',
      discountValue: dto.discountValue ?? currentCoupon?.discountValue ?? '',
      maxUsers: dto.maxUsers ?? currentCoupon?.maxUsers ?? 0,
      applicableTo: dto.applicableTo ?? currentCoupon?.applicableTo ?? '',
      startDate: dto.startDate ?? currentCoupon?.startDate ?? '',
      endDate: dto.endDate ?? currentCoupon?.endDate ?? '',
      period: (dto.period ?? currentCoupon?.period ?? '1_month') as CreateCouponDto['period'],
      status: dto.status ?? currentCoupon?.status ?? 'نشط',
    };

    const body = await apiPatch<{ coupon?: CouponRow }>(
      API_ENDPOINTS.COUPONS.DETAIL(id),
      buildCouponPayload(merged)
    );
    const updated = body?.coupon;
    if (updated) couponRows.set(String(updated.id), updated);

    return {
      success: true,
      message: 'تم تحديث كود الخصم بنجاح',
      data: updated
        ? toCoupon(updated)
        : localCouponFromDto(id, merged, currentCoupon?.currentUsers ?? 0),
    };
  },

  async deleteCoupon(id: string): Promise<ApiResponse<void>> {
    await apiDelete(API_ENDPOINTS.COUPONS.DETAIL(id));
    couponRows.delete(id);
    return { success: true, message: 'تم حذف كود الخصم بنجاح', data: undefined };
  },

  /** `body.applicable_models` is an object map `{ key: title }` (see live form). */
  async getApplicableModels(): Promise<ApiResponse<ApplicableModel[]>> {
    const body = await apiGet<{ applicable_models?: unknown }>(API_ENDPOINTS.COUPONS.APPLICABLE_MODELS);
    const source = body?.applicable_models;

    let models: ApplicableModel[] = [];
    if (source && typeof source === 'object' && !Array.isArray(source)) {
      models = Object.entries(source as Record<string, unknown>).map(([key, title]) => ({
        value: key,
        label: modelLabel(key, String(title ?? key)),
      }));
    } else {
      models = extractList(body ?? {}).map((item) => {
        if (typeof item === 'string') return { value: item, label: modelLabel(item, item) };
        if (!item || typeof item !== 'object') return null;
        const record = item as Record<string, unknown>;
        const value = String(record.model ?? record.key ?? record.value ?? record.slug ?? record.id ?? '');
        if (!value) return null;
        const label = String(record.label ?? record.title ?? record.name ?? value);
        return { value, label: modelLabel(value, label) };
      }).filter((model): model is ApplicableModel => model !== null);
    }

    const unique = new Map<string, ApplicableModel>();
    models.forEach((model) => {
      if (!unique.has(model.value)) unique.set(model.value, model);
    });

    return { success: true, data: [...unique.values()] };
  },

  async getCouponUsages(couponId: string, page = 1): Promise<ApiResponse<CouponUsage[]>> {
    const body = await apiGet<Record<string, unknown>>(API_ENDPOINTS.COUPONS.USAGES(couponId), {
      params: { page },
    });
    const pageData = normalizePage(pickPaginatedSection<CouponUsageRow>(body));

    return {
      success: true,
      data: pageData.items.map(toUsage),
      meta: {
        total: pageData.total,
        page: pageData.currentPage,
        limit: pageData.perPage,
        totalPages: pageData.lastPage,
      },
    };
  },
};

/** Picks the first array (or `{data: []}` section) found in an unknown body. */
function extractList(body: unknown): unknown[] {
  if (Array.isArray(body)) return body;
  if (!body || typeof body !== 'object') return [];

  const record = body as Record<string, unknown>;
  for (const value of Object.values(record)) {
    if (Array.isArray(value)) return value;
    if (value && typeof value === 'object' && Array.isArray((value as { data?: unknown }).data)) {
      return (value as { data: unknown[] }).data;
    }
  }
  return [];
}

/** Picks the first paginated section found in an unknown body. */
function pickPaginatedSection<T>(body: Record<string, unknown> | null | undefined): PaginatedSection<T> | undefined {
  if (!body || typeof body !== 'object') return undefined;

  for (const value of Object.values(body)) {
    if (value && typeof value === 'object' && Array.isArray((value as { data?: unknown }).data)) {
      return value as PaginatedSection<T>;
    }
  }
  return undefined;
}
