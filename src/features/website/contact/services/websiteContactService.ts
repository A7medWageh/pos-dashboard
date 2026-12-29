import { apiDelete, apiGet, normalizePage } from '@/services/api/helpers';
import { API_ENDPOINTS } from '@/services/api/endpoints';
import { ApiResponse, PaginatedSection } from '@/services/api/types';
import { WebsiteContactMessage } from '../types/websiteContact.types';

/** Row shape returned by GET /support-ticket/support-tickets. */
interface SupportTicketRow {
  id: number | string;
  name?: string | null;
  email?: string | null;
  phone?: string | null;
  message?: string | null;
  created_at?: string | null;
}

const toMessage = (row: SupportTicketRow): WebsiteContactMessage => ({
  id: String(row.id ?? ''),
  referenceId: `#${row.id ?? ''}`,
  name: row.name ?? '',
  phone: row.phone ?? '',
  email: row.email ?? '',
  createdAt: row.created_at?.slice(0, 10) ?? '',
  message: row.message ?? '',
});

export const websiteContactService = {
  async getMessages(page = 1, search?: string): Promise<ApiResponse<WebsiteContactMessage[]>> {
    const params: Record<string, string | number> = { page };
    if (search?.trim()) params.search = search.trim();

    const body = await apiGet<{ support_tickets?: PaginatedSection<SupportTicketRow> }>(
      API_ENDPOINTS.SUPPORT_TICKETS.LIST,
      { params }
    );
    const pageData = normalizePage(body.support_tickets);
    return {
      success: true,
      data: pageData.items.map(toMessage),
      meta: {
        total: pageData.total,
        page: pageData.currentPage,
        limit: pageData.perPage,
        totalPages: pageData.lastPage,
      },
    };
  },

  async deleteMessage(id: string): Promise<void> {
    await apiDelete(API_ENDPOINTS.SUPPORT_TICKETS.DETAIL(id));
  },
};
