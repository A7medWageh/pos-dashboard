import { apiGet, normalizePage, requestEnvelope } from '@/services/api/helpers';
import { API_ENDPOINTS } from '@/services/api/endpoints';
import { FaqFormValues, FaqListResult, FaqRow } from '../types/websiteFaq.types';

const buildPayload = (values: FaqFormValues) => ({
  question: {
    ar: values.questionAr.trim(),
    en: values.questionEn.trim(),
  },
  answer: {
    ar: values.answerAr.trim(),
    en: values.answerEn.trim(),
  },
  order: values.order.trim() !== '' ? Number(values.order) : 0,
  is_active: values.isActive,
});

const textOf = (value: FaqRow['question']): { ar: string; en: string } => {
  if (!value) return { ar: '', en: '' };
  if (typeof value === 'string') return { ar: value, en: '' };
  return { ar: value.ar || '', en: value.en || '' };
};

const matchesFaqSearch = (row: FaqRow, term: string): boolean => {
  const q = textOf(row.question);
  const a = textOf(row.answer);
  return [String(row.id), q.ar, q.en, a.ar, a.en].some((v) =>
    v.toLowerCase().includes(term)
  );
};

export const websiteFaqService = {
  async getFaqs(params: {
    search?: string;
    page: number;
    perPage: number;
  }): Promise<FaqListResult> {
    const trimmed = params.search?.trim() || '';
    const body = await apiGet<{ faqs?: Parameters<typeof normalizePage>[0] }>(
      API_ENDPOINTS.FAQ.LIST,
      {
        params: {
          search: trimmed || undefined,
          page: trimmed ? 1 : params.page,
          per_page: params.perPage,
        },
      }
    );
    const page = normalizePage(body.faqs);
    let items = page.items as FaqRow[];
    let total = page.total;
    let lastPage = page.lastPage;

    // PDF B9 guard: if the backend ignores `search` and returns unfiltered rows,
    // filter the returned dataset locally so searching by question/answer/ID works.
    if (trimmed) {
      const lowered = trimmed.toLowerCase();
      const filtered = items.filter((row) => matchesFaqSearch(row, lowered));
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

  async createFaq(values: FaqFormValues): Promise<string> {
    const envelope = await requestEnvelope<unknown>({
      url: API_ENDPOINTS.FAQ.ROOT,
      method: 'POST',
      data: buildPayload(values),
    });
    return envelope.message || '';
  },

  async updateFaq(id: number | string, values: FaqFormValues): Promise<string> {
    const envelope = await requestEnvelope<unknown>({
      url: API_ENDPOINTS.FAQ.DETAIL(id),
      method: 'PATCH',
      data: buildPayload(values),
    });
    return envelope.message || '';
  },

  async deleteFaq(id: number | string): Promise<string> {
    const envelope = await requestEnvelope<unknown>({
      url: API_ENDPOINTS.FAQ.DETAIL(id),
      method: 'DELETE',
    });
    return envelope.message || '';
  },
};
