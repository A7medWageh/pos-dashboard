import { apiGet, normalizePage } from '@/services/api/helpers';
import { API_ENDPOINTS } from '@/services/api/endpoints';
import { PaginatedSection } from '@/services/api/types';
import { NewsletterPageData, NewsletterSubscriber } from '../types/newsletter.types';

export const NEWSLETTER_PER_PAGE = 9;

interface RawSubscriber {
  id?: number | string;
  email?: string;
  is_active?: boolean | number | string;
  created_at?: string;
}

const toBool = (value: unknown): boolean => {
  if (typeof value === 'boolean') return value;
  if (typeof value === 'number') return value === 1;
  if (typeof value === 'string') return value === '1' || value.toLowerCase() === 'true';
  return false;
};

const toSubscriber = (raw: RawSubscriber, index = 0): NewsletterSubscriber => ({
  id: raw.id !== undefined && raw.id !== null ? String(raw.id) : String(index + 1),
  email: raw.email ?? '',
  isActive: toBool(raw.is_active),
  createdAt: raw.created_at ?? '',
});

/** Live formats dates through `toLocaleString("en-US", …)` regardless of UI language. */
export const formatNewsletterDate = (
  value: string,
  month: 'short' | 'long' = 'short'
): string => {
  if (!value) return '—';
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return '—';
  return date.toLocaleString('en-US', {
    year: 'numeric',
    month,
    day: 'numeric',
    hour: 'numeric',
    minute: 'numeric',
  });
};

export const newsletterService = {
  async getSubscribers(search: string, page = 1): Promise<NewsletterPageData> {
    const body = await apiGet<{ newsletter_subscribers?: PaginatedSection<RawSubscriber> }>(
      API_ENDPOINTS.NEWSLETTER.LIST,
      {
        // The live page sends `page: search ? 0 : page` and always includes `search`.
        params: { search, page: search ? 0 : page, per_page: NEWSLETTER_PER_PAGE },
      }
    );
    const pageData = normalizePage(body.newsletter_subscribers);
    return {
      items: pageData.items.map((item, index) => toSubscriber(item, index)),
      currentPage: pageData.currentPage,
      lastPage: pageData.lastPage,
      total: pageData.total,
    };
  },

  async getSubscriber(id: string): Promise<NewsletterSubscriber> {
    const body = await apiGet<{ newsletter_subscriber?: RawSubscriber }>(
      API_ENDPOINTS.NEWSLETTER.DETAIL(id)
    );
    if (!body.newsletter_subscriber) throw new Error('notFound');
    return toSubscriber(body.newsletter_subscriber);
  },
};
