import { apiGet, normalizePage, requestEnvelope } from '@/services/api/helpers';
import { API_ENDPOINTS } from '@/services/api/endpoints';
import {
  AreaOfWorkFiles,
  AreaOfWorkFormValues,
  AreaOfWorkListResult,
  AreaOfWorkRow,
} from '../types/websiteDomain.types';

const MULTIPART = { headers: { 'Content-Type': 'multipart/form-data' } };

/** Mirrors the live AreaOfWorkAddEditDialog payload (always multipart). */
const buildFormData = (values: AreaOfWorkFormValues, files?: AreaOfWorkFiles): FormData => {
  const fd = new FormData();
  fd.append('slug', values.slug.trim());
  fd.append('title[ar]', values.titleAr);
  fd.append('title[en]', values.titleEn);
  fd.append('short_description[ar]', values.shortDescAr || '');
  fd.append('short_description[en]', values.shortDescEn || '');
  fd.append('description[ar]', values.descriptionAr);
  fd.append('description[en]', values.descriptionEn);
  fd.append('content[ar]', values.contentAr);
  fd.append('content[en]', values.contentEn);
  fd.append('order', String(values.order));
  fd.append('is_active', String(values.isActive ? 1 : 0));
  if (files?.main) fd.append('images[0]', files.main);
  if (files?.additional) fd.append('images[1]', files.additional);
  return fd;
};

export const websiteDomainService = {
  async getAreas(params: {
    search?: string;
    page: number;
    perPage: number;
  }): Promise<AreaOfWorkListResult> {
    const body = await apiGet<{ area_of_works?: Parameters<typeof normalizePage>[0] }>(
      API_ENDPOINTS.AREAS_OF_WORK.LIST,
      {
        params: {
          search: params.search?.trim() || undefined,
          page: params.page,
          per_page: params.perPage,
        },
      }
    );
    const page = normalizePage(body.area_of_works);
    return {
      items: page.items as AreaOfWorkRow[],
      total: page.total,
      lastPage: page.lastPage,
      currentPage: page.currentPage,
    };
  },

  async createArea(values: AreaOfWorkFormValues, files?: AreaOfWorkFiles): Promise<string> {
    const envelope = await requestEnvelope<unknown>({
      url: API_ENDPOINTS.AREAS_OF_WORK.LIST,
      method: 'POST',
      data: buildFormData(values, files),
      ...MULTIPART,
    });
    return envelope.message || '';
  },

  /** The live store posts (with `_method=patch`) even when no files are attached. */
  async updateArea(
    slug: string,
    values: AreaOfWorkFormValues,
    files?: AreaOfWorkFiles
  ): Promise<string> {
    const fd = buildFormData(values, files);
    fd.append('_method', 'patch');
    const envelope = await requestEnvelope<unknown>({
      url: API_ENDPOINTS.AREAS_OF_WORK.DETAIL(slug),
      method: 'POST',
      data: fd,
      ...MULTIPART,
    });
    return envelope.message || '';
  },

  async deleteArea(slug: string): Promise<string> {
    const envelope = await requestEnvelope<unknown>({
      url: API_ENDPOINTS.AREAS_OF_WORK.DETAIL(slug),
      method: 'DELETE',
    });
    return envelope.message || '';
  },
};
