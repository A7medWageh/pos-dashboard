import { apiGet, normalizePage, requestEnvelope } from '@/services/api/helpers';
import { API_ENDPOINTS } from '@/services/api/endpoints';
import { AppOption, WebsiteAppFormValues, WebsiteAppRow, WebsiteAppsListResult } from '../types/websiteApp.types';

interface OptionsMap {
  applications?: Record<string, string>;
  plans?: Record<string, string>;
}

const MULTIPART = { headers: { 'Content-Type': 'multipart/form-data' } };

const toOptions = (map: Record<string, string> | undefined): AppOption[] =>
  Object.entries(map ?? {}).map(([value, label]) => ({ value, label }));

const buildFormData = (values: WebsiteAppFormValues, image?: File | null): FormData => {
  const fd = new FormData();
  if (image) fd.append('applications_section_image', image);
  fd.append('slug', values.slug.trim());
  fd.append('plan', values.plan);
  fd.append('is_active', values.isActive ? '1' : '0');
  const isFree = values.plan === 'free';
  fd.append('price', !isFree && values.price.trim() !== '' ? values.price : '0');
  fd.append(
    'price_before_discount',
    !isFree && values.priceBeforeDiscount.trim() !== '' ? values.priceBeforeDiscount : '0'
  );
  fd.append('title[ar]', values.titleAr.trim());
  fd.append('title[en]', values.titleEn.trim());
  fd.append('label[ar]', values.labelAr);
  fd.append('label[en]', values.labelEn);
  fd.append('short_description[ar]', values.shortDescAr.trim());
  fd.append('short_description[en]', values.shortDescEn.trim());
  fd.append('description[ar]', values.descriptionAr.trim());
  fd.append('description[en]', values.descriptionEn.trim());
  fd.append('content[ar]', values.contentAr.trim());
  fd.append('content[en]', values.contentEn.trim());

  let index = 0;
  values.features.forEach((feature) => {
    const title = (feature.title || '').trim();
    const description = (feature.description || '').trim();
    if (!title && !description) return;
    if (feature.id != null) fd.append(`features[${index}][id]`, String(feature.id));
    fd.append(`features[${index}][title]`, title);
    fd.append(`features[${index}][description]`, description);
    index += 1;
  });
  return fd;
};

export const websiteAppService = {
  async getApps(params: {
    search?: string;
    page: number;
    perPage: number;
  }): Promise<WebsiteAppsListResult> {
    const body = await apiGet<{ applications_section?: Parameters<typeof normalizePage>[0] }>(
      API_ENDPOINTS.WEBSITE_APPS.LIST,
      {
        params: {
          search: params.search?.trim() || undefined,
          page: params.page,
          per_page: params.perPage,
        },
      }
    );
    const page = normalizePage(body.applications_section);
    return {
      items: page.items as WebsiteAppRow[],
      total: page.total,
      lastPage: page.lastPage,
      currentPage: page.currentPage,
    };
  },

  async getSlugs(): Promise<AppOption[]> {
    const body = await apiGet<OptionsMap>(API_ENDPOINTS.WEBSITE_APPS.SLUGS);
    return toOptions(body.applications);
  },

  async getPlans(): Promise<AppOption[]> {
    const body = await apiGet<OptionsMap>(API_ENDPOINTS.WEBSITE_APPS.PLANS);
    return toOptions(body.plans);
  },

  async createApp(values: WebsiteAppFormValues, image?: File | null): Promise<string> {
    const envelope = await requestEnvelope<unknown>({
      url: API_ENDPOINTS.WEBSITE_APPS.LIST,
      method: 'POST',
      data: buildFormData(values, image),
      ...MULTIPART,
    });
    return envelope.message || '';
  },

  async updateApp(slug: string, values: WebsiteAppFormValues, image?: File | null): Promise<string> {
    const fd = buildFormData(values, image);
    fd.append('_method', 'patch');
    const envelope = await requestEnvelope<unknown>({
      url: API_ENDPOINTS.WEBSITE_APPS.DETAIL(slug),
      method: 'POST',
      data: fd,
      ...MULTIPART,
    });
    return envelope.message || '';
  },

  async deleteApp(slug: string): Promise<string> {
    const envelope = await requestEnvelope<unknown>({
      url: API_ENDPOINTS.WEBSITE_APPS.DETAIL(slug),
      method: 'DELETE',
    });
    return envelope.message || '';
  },
};

export type { AppOption, WebsiteAppFormValues };
