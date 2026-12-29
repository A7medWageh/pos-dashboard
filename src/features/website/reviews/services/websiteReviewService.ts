import { apiGet, normalizePage, requestEnvelope } from '@/services/api/helpers';
import { API_ENDPOINTS } from '@/services/api/endpoints';
import {
  TestimonialFiles,
  TestimonialFormValues,
  TestimonialListResult,
  TestimonialRow,
  WebsiteReviewItem,
} from '../types/websiteReview.types';

const MULTIPART = { headers: { 'Content-Type': 'multipart/form-data' } };

const buildFormData = (
  values: TestimonialFormValues,
  files?: TestimonialFiles,
  isUpdate = false
): FormData => {
  const fd = new FormData();
  fd.append('name[ar]', values.nameAr.trim());
  fd.append('name[en]', values.nameEn.trim());
  fd.append('position[ar]', values.positionAr.trim());
  fd.append('position[en]', values.positionEn.trim());
  fd.append('comment[ar]', values.commentAr.trim());
  fd.append('comment[en]', values.commentEn.trim());
  fd.append('rating', String(values.rating));
  fd.append('order', String(values.order.trim() !== '' ? Number(values.order) : 1));
  fd.append('is_active', values.isActive ? '1' : '0');
  if (files?.avatar) fd.append('avatar', files.avatar);
  if (isUpdate) fd.append('_method', 'put');
  return fd;
};

const toReviewRow = (row: TestimonialRow): WebsiteReviewItem => {
  const translation = row.translation;
  return {
    ...row,
    nameAr: translation?.name?.ar || row.name || '',
    nameEn: translation?.name?.en || '',
    positionAr: translation?.position?.ar || row.position || '',
    positionEn: translation?.position?.en || '',
    commentAr: translation?.comment?.ar || row.comment || '',
    commentEn: translation?.comment?.en || '',
    rating: Number(row.rating) || 0,
    order: row.order ?? 0,
    isActive:
      row.is_active === true || row.is_active === 1 || row.is_active === '1',
    avatar: row.avatar || null,
    createdAt: row.created_at || '',
  };
};

const matchesSearch = (row: WebsiteReviewItem, term: string): boolean => {
  const fields = [
    String(row.id),
    row.nameAr,
    row.nameEn,
    row.positionAr,
    row.positionEn,
    row.commentAr,
    row.commentEn,
  ];
  return fields.some((value) => String(value ?? '').toLowerCase().includes(term));
};

export const websiteReviewService = {
  async getTestimonials(params: {
    search?: string;
    page: number;
    perPage: number;
  }): Promise<TestimonialListResult> {
    const trimmed = params.search?.trim() || '';
    const body = await apiGet<{ testimonials?: Parameters<typeof normalizePage>[0] }>(
      API_ENDPOINTS.TESTIMONIALS.LIST,
      {
        params: {
          search: trimmed || undefined,
          page: trimmed ? 1 : params.page,
          per_page: params.perPage,
        },
      }
    );
    const page = normalizePage(body.testimonials);
    let items = (page.items as TestimonialRow[]).map(toReviewRow);
    let total = page.total;
    let lastPage = page.lastPage;

    if (trimmed) {
      const lowered = trimmed.toLowerCase();
      const filtered = items.filter((row) => matchesSearch(row, lowered));
      if (filtered.length !== items.length) {
        items = filtered;
        total = filtered.length;
        lastPage = Math.max(1, Math.ceil(filtered.length / params.perPage));
      }
    }

    return {
      items,
      total,
      lastPage,
      currentPage: page.currentPage,
    };
  },

  async createTestimonial(values: TestimonialFormValues, files?: TestimonialFiles): Promise<string> {
    const envelope = await requestEnvelope<unknown>({
      url: API_ENDPOINTS.TESTIMONIALS.LIST,
      method: 'POST',
      data: buildFormData(values, files, false),
      ...MULTIPART,
    });
    return envelope.message || '';
  },

  async updateTestimonial(
    id: number | string,
    values: TestimonialFormValues,
    files?: TestimonialFiles
  ): Promise<string> {
    const fd = buildFormData(values, files, false);
    const envelope = await requestEnvelope<unknown>({
      url: API_ENDPOINTS.TESTIMONIALS.DETAIL(id),
      method: 'PUT',
      data: fd,
      ...MULTIPART,
    });
    return envelope.message || '';
  },

  async deleteTestimonial(id: number | string): Promise<string> {
    const envelope = await requestEnvelope<unknown>({
      url: API_ENDPOINTS.TESTIMONIALS.DETAIL(id),
      method: 'DELETE',
    });
    return envelope.message || '';
  },
};
