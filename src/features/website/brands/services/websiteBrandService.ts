import { apiDelete, apiGet, apiPost, normalizePage } from '@/services/api/helpers';
import { API_ENDPOINTS } from '@/services/api/endpoints';
import { PaginatedSection } from '@/services/api/types';
import {
  WebsiteBrandFormValues,
  WebsiteBrandItem,
  WebsiteBrandType,
  WebsiteBrandsPageData,
} from '../types/websiteBrand.types';

const MULTIPART_CONFIG = { headers: { 'Content-Type': 'multipart/form-data' } };

interface RawPartner {
  id?: number | string;
  name?: string;
  type?: string | { value?: string; label?: string } | null;
  url?: string | null;
  order?: number | string;
  is_active?: boolean | number | string;
  logo?: string | null;
  created_at?: string;
  translation?: { name?: unknown } | null;
}

const toBool = (value: unknown): boolean => {
  if (typeof value === 'boolean') return value;
  if (typeof value === 'number') return value === 1;
  if (typeof value === 'string') return value === '1' || value.toLowerCase() === 'true';
  return false;
};

const toNumber = (value: unknown): number | null => {
  if (typeof value === 'number' && Number.isFinite(value)) return value;
  if (typeof value === 'string' && value.trim() !== '') {
    const parsed = Number(value);
    return Number.isFinite(parsed) ? parsed : null;
  }
  return null;
};

const pickTranslationName = (value: unknown): string => {
  if (typeof value === 'string') return value;
  if (value && typeof value === 'object') {
    const record = value as Record<string, unknown>;
    const candidate = record.ar ?? record.en;
    if (typeof candidate === 'string') return candidate;
  }
  return '';
};

const normalizeType = (value: RawPartner['type']): WebsiteBrandType => {
  const raw = typeof value === 'string' ? value : value?.value;
  return raw === 'trademark' ? 'trademark' : 'partner';
};

const toBrand = (raw: RawPartner, index: number): WebsiteBrandItem => ({
  id: raw.id !== undefined && raw.id !== null ? String(raw.id) : String(index + 1),
  nameAr: raw.name || pickTranslationName(raw.translation?.name),
  nameEn: (() => {
    const translated = raw.translation?.name;
    if (typeof translated === 'string') return translated;
    if (translated && typeof translated === 'object') {
      const candidate = (translated as Record<string, unknown>).en;
      if (typeof candidate === 'string') return candidate;
    }
    return '';
  })(),
  type: normalizeType(raw.type),
  url: raw.url || '',
  order: toNumber(raw.order) ?? 0,
  isActive: toBool(raw.is_active),
  logo: raw.logo || null,
  createdAt: raw.created_at ? raw.created_at.slice(0, 10) : '',
});

const buildFormData = (values: WebsiteBrandFormValues, isUpdate: boolean): FormData => {
  const formData = new FormData();
  formData.append('name[ar]', values.nameAr);
  formData.append('name[en]', values.nameEn);
  formData.append('type', values.type);
  formData.append('url', values.url);
  formData.append('order', String(values.order));
  formData.append('is_active', values.isActive ? '1' : '0');
  if (values.logo) formData.append('logo', values.logo);
  if (isUpdate) formData.append('_method', 'put');
  return formData;
};

export const websiteBrandService = {
  async getBrands(page = 1, perPage = 10, search = ''): Promise<WebsiteBrandsPageData> {
    const body = await apiGet<{ partners?: PaginatedSection<RawPartner> }>(
      API_ENDPOINTS.PARTNERS.LIST,
      {
        params: {
          search: search.trim() || undefined,
          page: search.trim() ? 0 : page,
          per_page: perPage,
        },
      }
    );
    const pageData = normalizePage(body.partners);
    return {
      items: pageData.items.map(toBrand),
      currentPage: pageData.currentPage,
      lastPage: pageData.lastPage,
      total: pageData.total,
    };
  },

  async createBrand(values: WebsiteBrandFormValues): Promise<void> {
    await apiPost(API_ENDPOINTS.PARTNERS.LIST, buildFormData(values, false), MULTIPART_CONFIG);
  },

  async updateBrand(id: string, values: WebsiteBrandFormValues): Promise<void> {
    await apiPost(
      API_ENDPOINTS.PARTNERS.DETAIL(id),
      buildFormData(values, true),
      MULTIPART_CONFIG
    );
  },

  async deleteBrand(id: string): Promise<void> {
    await apiDelete(API_ENDPOINTS.PARTNERS.DETAIL(id));
  },
};
