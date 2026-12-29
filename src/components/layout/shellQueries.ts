import { useQuery } from '@tanstack/react-query';
import { apiGet } from '@/services/api/helpers';
import { API_ENDPOINTS } from '@/services/api/endpoints';

export interface ShellUnreadCount {
  unread_count: number;
  urgent_unread_count: number;
  latest_id: number | null;
}

export interface ShellNotification {
  id: number;
  title: string;
  body: string;
  priority: 'urgent' | 'important' | string;
  priority_label?: string;
  is_read: boolean;
  created_at: string;
  type: string;
  data?: Record<string, unknown>;
}

interface Paginate {
  total?: number;
  current_page?: number;
  last_page?: number;
}

interface NotificationSection {
  data?: ShellNotification[];
  paginate?: Paginate;
}

interface NotificationListBody {
  notifications?: NotificationSection | ShellNotification[];
  data?: ShellNotification[];
  paginate?: Paginate;
}

export interface NotificationsResult {
  items: ShellNotification[];
  total: number;
  currentPage: number;
  lastPage: number;
}

export async function fetchNotifications(unread: boolean): Promise<NotificationsResult> {
  const body = await apiGet<NotificationListBody>(
    API_ENDPOINTS.NOTIFICATIONS.LIST,
    unread ? { params: { unread: 1 } } : undefined
  );
  const section = body.notifications ?? body;
  const items = Array.isArray(section) ? section : section.data ?? [];
  const paginate = Array.isArray(section) ? body.paginate : section.paginate;
  return {
    items,
    total: paginate?.total ?? items.length,
    currentPage: paginate?.current_page ?? 1,
    lastPage: paginate?.last_page ?? 1,
  };
}

export function useUnreadCount() {
  return useQuery({
    queryKey: ['shell', 'unread-count'],
    queryFn: () => apiGet<ShellUnreadCount>(API_ENDPOINTS.NOTIFICATIONS.UNREAD_COUNT),
    refetchInterval: 45_000,
    staleTime: 45_000,
  });
}

export function useNotifications(unread: boolean, enabled: boolean) {
  return useQuery({
    queryKey: ['shell', 'notifications', unread ? 'unread' : 'all'],
    queryFn: () => fetchNotifications(unread),
    enabled,
    staleTime: 15_000,
  });
}

export interface ShellSearchItem {
  id: string | number;
  title: string;
  subtitle?: string;
  meta?: {
    status?: string;
    phone?: string;
    amount?: string | number;
    company_name?: string;
    tenant_id?: string | number;
  };
}

export interface ShellSearchGroup {
  type: string;
  label?: string;
  items: ShellSearchItem[];
}

interface SearchBody {
  results?: ShellSearchGroup[];
}

export async function fetchGlobalSearch(query: string): Promise<ShellSearchGroup[]> {
  const body = await apiGet<SearchBody>(API_ENDPOINTS.SEARCH, { params: { q: query } });
  return body?.results ?? [];
}

export function useWhatsappSessionStatus() {
  return useQuery({
    queryKey: ['shell', 'whatsapp-status'],
    queryFn: () => apiGet<{ status?: string }>(API_ENDPOINTS.WHATSAPP.STATUS),
    staleTime: 60_000,
  });
}
