import { apiGet, normalizePage, requestEnvelope } from '@/services/api/helpers';
import { API_ENDPOINTS } from '@/services/api/endpoints';
import {
  WebsiteDeviceFormValues,
  WebsiteDeviceRow,
  WebsiteDevicesListResult,
} from '../types/websiteDevice.types';

const MULTIPART = { headers: { 'Content-Type': 'multipart/form-data' } };

const buildFormData = (
  values: WebsiteDeviceFormValues,
  image?: File | null,
  slug?: string,
  id?: number | string
): FormData => {
  const fd = new FormData();
  if (image) fd.append('device_image', image);
  fd.append('is_active', values.isActive ? '1' : '0');
  fd.append('title[ar]', values.titleAr.trim());
  fd.append('title[en]', values.titleEn.trim());
  fd.append('label[ar]', (values.labelAr || '').trim());
  fd.append('label[en]', (values.labelEn || '').trim());
  fd.append('short_description[ar]', (values.shortDescAr || '').trim());
  fd.append('short_description[en]', (values.shortDescEn || '').trim());
  fd.append('description[ar]', (values.descriptionAr || '').trim());
  fd.append('description[en]', (values.descriptionEn || '').trim());
  fd.append('content[ar]', (values.contentAr || '').trim());
  fd.append('content[en]', (values.contentEn || '').trim());
  fd.append('slug', slug || values.titleEn.trim() || String(id || ''));
  return fd;
};

export const websiteDeviceService = {
  async getDevices(params: {
    search?: string;
    page: number;
    perPage: number;
  }): Promise<WebsiteDevicesListResult> {
    const body = await apiGet<{ devices?: Parameters<typeof normalizePage>[0] }>(
      API_ENDPOINTS.DEVICES.LIST,
      {
        params: {
          search: params.search?.trim() || undefined,
          page: params.page,
          per_page: params.perPage,
        },
      }
    );
    const page = normalizePage(body.devices);
    return {
      items: page.items as WebsiteDeviceRow[],
      total: page.total,
      lastPage: page.lastPage,
      currentPage: page.currentPage,
    };
  },

  async getDevice(slug: string): Promise<WebsiteDeviceRow> {
    const body = await apiGet<{ devices?: WebsiteDeviceRow }>(
      API_ENDPOINTS.DEVICES.DETAIL(slug)
    );
    return body.devices ?? ({} as WebsiteDeviceRow);
  },

  async createDevice(values: WebsiteDeviceFormValues, image?: File | null): Promise<string> {
    const envelope = await requestEnvelope<unknown>({
      url: API_ENDPOINTS.DEVICES.LIST,
      method: 'POST',
      data: buildFormData(values, image),
      ...MULTIPART,
    });
    return envelope.message || '';
  },

  async updateDevice(
    slug: string,
    values: WebsiteDeviceFormValues,
    image?: File | null,
    id?: number | string
  ): Promise<string> {
    const fd = buildFormData(values, image, slug, id);
    fd.append('_method', 'patch');
    const envelope = await requestEnvelope<unknown>({
      url: API_ENDPOINTS.DEVICES.DETAIL(slug),
      method: 'POST',
      data: fd,
      ...MULTIPART,
    });
    return envelope.message || '';
  },

  async deleteDevice(slug: string): Promise<string> {
    const envelope = await requestEnvelope<unknown>({
      url: API_ENDPOINTS.DEVICES.DETAIL(slug),
      method: 'DELETE',
    });
    return envelope.message || '';
  },
};
