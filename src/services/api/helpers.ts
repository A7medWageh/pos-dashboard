import { AxiosRequestConfig } from 'axios';
import { apiClient } from './client';
import { CentralEnvelope, PaginatedSection } from './types';

/**
 * Unwraps the Central API envelope, throwing the server message when `status` is false.
 * Every module service goes through these helpers so envelope handling stays in one place.
 */
async function request<T>(config: AxiosRequestConfig): Promise<T> {
  return (await requestEnvelope<T>(config)).body;
}

/** Same as `request`, but keeps the envelope so callers can reuse the server message. */
export async function requestEnvelope<T>(config: AxiosRequestConfig): Promise<CentralEnvelope<T>> {
  const { data } = await apiClient.request<CentralEnvelope<T>>(config);
  if (!data || data.status !== true) {
    throw new Error(data?.message || 'تعذر تنفيذ الطلب');
  }
  return data;
}

export const apiGet = <T>(url: string, config?: AxiosRequestConfig) =>
  request<T>({ ...config, url, method: 'GET' });

export const apiPost = <T>(url: string, body?: unknown, config?: AxiosRequestConfig) =>
  request<T>({ ...config, url, method: 'POST', data: body });

export const apiPut = <T>(url: string, body?: unknown, config?: AxiosRequestConfig) =>
  request<T>({ ...config, url, method: 'PUT', data: body });

export const apiPatch = <T>(url: string, body?: unknown, config?: AxiosRequestConfig) =>
  request<T>({ ...config, url, method: 'PATCH', data: body });

export const apiDelete = <T = unknown>(url: string, config?: AxiosRequestConfig) =>
  request<T>({ ...config, url, method: 'DELETE' });

export interface NormalizedPage<T> {
  items: T[];
  currentPage: number;
  lastPage: number;
  perPage: number;
  total: number;
}

export function normalizePage<T>(section: PaginatedSection<T> | undefined): NormalizedPage<T> {
  if (!section) {
    return { items: [], currentPage: 1, lastPage: 1, perPage: 10, total: 0 };
  }
  const p = (section as PaginatedSection<T> & { paginate?: PaginatedSection<T>['paginate'] }).paginate;
  return {
    items: section.data ?? [],
    currentPage: p?.current_page ?? 1,
    lastPage: p?.last_page ?? 1,
    perPage: p?.per_page ?? 10,
    total: p?.total ?? section.data?.length ?? 0,
  };
}
