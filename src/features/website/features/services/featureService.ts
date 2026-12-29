import { apiGet, requestEnvelope } from '@/services/api/helpers';
import { API_ENDPOINTS } from '@/services/api/endpoints';
import { WebsiteFeature, AdvantageFormValues } from '../types/feature.types';

interface LocalizedText {
  ar?: string | null;
  en?: string | null;
}

export interface RawAdvantage {
  id: number | string;
  slug?: string | null;
  title?: string | null;
  description?: string | null;
  translation?: {
    title?: LocalizedText | null;
    description?: LocalizedText | null;
  } | null;
  icon?: string | null;
  points?: string[] | null;
  created_at?: string | null;
}

interface AdvantagesBody {
  advantages?: {
    data?: RawAdvantage[];
    paginate?: {
      total?: number;
      last_page?: number;
      current_page?: number;
      per_page?: number;
    };
  } | null;
}

export interface AdvantageListParams {
  search?: string;
  page: number;
  perPage: number;
}

export interface AdvantageListResult {
  items: WebsiteFeature[];
  total: number;
  lastPage: number;
  currentPage: number;
}

function text(value: unknown): string {
  return typeof value === 'string' ? value.trim() : '';
}

function pick(value: LocalizedText | null | undefined, lang: 'ar' | 'en'): string {
  return value ? text(value[lang]) : '';
}

export function mapAdvantage(row: RawAdvantage): WebsiteFeature {
  const title = row.translation?.title;
  const description = row.translation?.description;
  return {
    id: String(row.id),
    slug: text(row.slug),
    icon: text(row.icon),
    titleAr: pick(title, 'ar') || text(row.title),
    titleEn: pick(title, 'en'),
    descriptionAr: pick(description, 'ar') || text(row.description),
    descriptionEn: pick(description, 'en'),
    points: Array.isArray(row.points) ? row.points.filter(Boolean) : [],
    createdAt: text(row.created_at),
  };
}

function buildFormData(values: AdvantageFormValues, withMethodOverride: boolean): FormData {
  const form = new FormData();
  form.append('slug', values.slug.trim());
  form.append('icon', values.icon.trim());
  form.append('title[ar]', values.titleAr.trim());
  form.append('title[en]', values.titleEn.trim());
  form.append('description[ar]', values.descriptionAr.trim());
  form.append('description[en]', values.descriptionEn.trim());
  values.points.forEach((point, index) => {
    if (point.trim()) form.append(`points[${index}]`, point.trim());
  });
  if (withMethodOverride) form.append('_method', 'PUT');
  return form;
}

const MULTIPART = { headers: { 'Content-Type': 'multipart/form-data' } };

export const featureService = {
  async getFeatures({ search, page, perPage }: AdvantageListParams): Promise<AdvantageListResult> {
    const body = await apiGet<AdvantagesBody>(API_ENDPOINTS.ADVANTAGES.LIST, {
      params: { search: search?.trim() || undefined, page, per_page: perPage },
    });
    const section = body.advantages;
    const rows = section?.data ?? [];
    return {
      items: rows.map(mapAdvantage),
      total: section?.paginate?.total ?? 0,
      lastPage: section?.paginate?.last_page ?? 1,
      currentPage: section?.paginate?.current_page ?? 1,
    };
  },

  async createFeature(values: AdvantageFormValues): Promise<string> {
    const envelope = await requestEnvelope<unknown>({
      url: API_ENDPOINTS.ADVANTAGES.LIST,
      method: 'POST',
      data: buildFormData(values, false),
      ...MULTIPART,
    });
    return envelope.message;
  },

  async updateFeature(slug: string, values: AdvantageFormValues): Promise<string> {
    const envelope = await requestEnvelope<unknown>({
      url: API_ENDPOINTS.ADVANTAGES.DETAIL(slug),
      method: 'POST',
      data: buildFormData(values, true),
      ...MULTIPART,
    });
    return envelope.message;
  },

  async deleteFeature(slug: string): Promise<string> {
    const envelope = await requestEnvelope<unknown>({
      url: API_ENDPOINTS.ADVANTAGES.DETAIL(slug),
      method: 'DELETE',
    });
    return envelope.message;
  },
};
