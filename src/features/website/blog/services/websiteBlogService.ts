import { apiGet, normalizePage, requestEnvelope } from '@/services/api/helpers';
import { API_ENDPOINTS } from '@/services/api/endpoints';
import {
  BlogCategoryFormValues,
  BlogCategoryListResult,
  BlogCategoryRow,
  BlogFiles,
  BlogFormValues,
  BlogListResult,
  BlogRow,
} from '../types/websiteBlog.types';

const MULTIPART = { headers: { 'Content-Type': 'multipart/form-data' } };

/** Mirrors the live BlogAddEditDialog payload (always multipart). */
const buildFormData = (values: BlogFormValues, files?: BlogFiles): FormData => {
  const fd = new FormData();
  if (files?.image) fd.append('image', files.image);
  fd.append('category_id', String(values.categoryId));
  fd.append('title[ar]', values.titleAr);
  fd.append('title[en]', values.titleEn);
  fd.append('short_description[ar]', values.shortDescAr || '');
  fd.append('short_description[en]', values.shortDescEn || '');
  fd.append('description[ar]', values.descriptionAr);
  fd.append('description[en]', values.descriptionEn);
  fd.append('content[ar]', values.contentAr || '');
  fd.append('content[en]', values.contentEn || '');
  values.metaItems.forEach((item, index) => {
    if (!item.name && !item.contentAr && !item.contentEn) return;
    fd.append(`search_engine_optimizations[${index}][name]`, item.name || '');
    fd.append(`search_engine_optimizations[${index}][content][ar]`, item.contentAr || '');
    fd.append(`search_engine_optimizations[${index}][content][en]`, item.contentEn || '');
  });
  return fd;
};

export const websiteBlogService = {
  async getBlogs(params: {
    search?: string;
    page: number;
    perPage: number;
  }): Promise<BlogListResult> {
    const body = await apiGet<{ blogs?: Parameters<typeof normalizePage>[0] }>(
      API_ENDPOINTS.BLOG.LIST,
      {
        params: {
          search: params.search?.trim() || undefined,
          page: params.page,
          per_page: params.perPage,
        },
      }
    );
    const page = normalizePage(body.blogs);
    return {
      items: page.items as BlogRow[],
      total: page.total,
      lastPage: page.lastPage,
      currentPage: page.currentPage,
    };
  },

  async getBlog(slug: string): Promise<BlogRow> {
    const body = await apiGet<{ blog?: BlogRow }>(API_ENDPOINTS.BLOG.DETAIL(slug));
    return body.blog ?? (body as unknown as BlogRow);
  },

  async createBlog(values: BlogFormValues, files?: BlogFiles): Promise<string> {
    const envelope = await requestEnvelope<unknown>({
      url: API_ENDPOINTS.BLOG.LIST,
      method: 'POST',
      data: buildFormData(values, files),
      ...MULTIPART,
    });
    return envelope.message || '';
  },

  /** The live dialog always posts multipart with `_method=patch` when editing. */
  async updateBlog(slug: string, values: BlogFormValues, files?: BlogFiles): Promise<string> {
    const fd = buildFormData(values, files);
    fd.append('_method', 'patch');
    const envelope = await requestEnvelope<unknown>({
      url: API_ENDPOINTS.BLOG.DETAIL(slug),
      method: 'POST',
      data: fd,
      ...MULTIPART,
    });
    return envelope.message || '';
  },

  async deleteBlog(idOrSlug: string | number): Promise<string> {
    const envelope = await requestEnvelope<unknown>({
      url: API_ENDPOINTS.BLOG.DETAIL(idOrSlug),
      method: 'DELETE',
    });
    return envelope.message || '';
  },

  async getCategories(params: { search?: string; page: number }): Promise<BlogCategoryListResult> {
    const body = await apiGet<{ blog_category?: Parameters<typeof normalizePage>[0] }>(
      API_ENDPOINTS.BLOG.CATEGORIES,
      {
        params: {
          search: params.search?.trim() || undefined,
          page: params.page,
        },
      }
    );
    const page = normalizePage(body.blog_category);
    return {
      items: page.items as BlogCategoryRow[],
      total: page.total,
      lastPage: page.lastPage,
      currentPage: page.currentPage,
    };
  },

  async createCategory(values: BlogCategoryFormValues): Promise<string> {
    const fd = new FormData();
    fd.append('name[ar]', values.nameAr.trim());
    fd.append('name[en]', values.nameEn.trim());
    const envelope = await requestEnvelope<unknown>({
      url: API_ENDPOINTS.BLOG.CATEGORIES,
      method: 'POST',
      data: fd,
      ...MULTIPART,
    });
    return envelope.message || '';
  },

  async updateCategory(id: string | number, values: BlogCategoryFormValues): Promise<string> {
    const fd = new FormData();
    fd.append('name[ar]', values.nameAr.trim());
    fd.append('name[en]', values.nameEn.trim());
    fd.append('_method', 'patch');
    const envelope = await requestEnvelope<unknown>({
      url: API_ENDPOINTS.BLOG.CATEGORY_DETAIL(id),
      method: 'POST',
      data: fd,
      ...MULTIPART,
    });
    return envelope.message || '';
  },

  async deleteCategory(id: string | number): Promise<string> {
    const envelope = await requestEnvelope<unknown>({
      url: API_ENDPOINTS.BLOG.CATEGORY_DETAIL(id),
      method: 'DELETE',
    });
    return envelope.message || '';
  },
};
