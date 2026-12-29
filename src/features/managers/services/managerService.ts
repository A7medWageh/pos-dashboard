import { apiDelete, apiGet, apiPost, normalizePage } from '@/services/api/helpers';
import { API_ENDPOINTS } from '@/services/api/endpoints';
import { ApiResponse, PaginatedSection } from '@/services/api/types';
import { Manager, CreateManagerDto, UpdateManagerDto } from '../types/manager.types';

interface UserRow {
  id: number | string;
  name?: string;
  username?: string;
  email?: string;
  phone?: string;
  avatar?: string;
  user_type?: string;
}

const toManager = (row: UserRow): Manager => ({
  id: String(row.id),
  fullName: row.name || '—',
  username: row.username || '',
  email: row.email || '',
  phone: row.phone || '',
  avatarLetter: (row.name || row.username || '?').charAt(0),
  createdAt: '',
});

const nameParts = (fullName: string) => ({
  name: fullName,
});

export const managerService = {
  async getManagers(searchQuery?: string, page = 1): Promise<ApiResponse<Manager[]>> {
    const body = await apiGet<{ users: PaginatedSection<UserRow> }>(API_ENDPOINTS.USERS.LIST, {
      params: { search: searchQuery || undefined, page },
    });
    const pageData = normalizePage(body.users);
    return {
      success: true,
      data: pageData.items.map(toManager),
      meta: {
        total: pageData.total,
        page: pageData.currentPage,
        limit: pageData.perPage,
        totalPages: pageData.lastPage,
      },
    };
  },

  async getManagerById(id: string): Promise<ApiResponse<Manager>> {
    const body = await apiGet<{ user: UserRow }>(API_ENDPOINTS.USERS.DETAIL(id));
    return { success: true, data: toManager(body.user) };
  },

  async createManager(data: CreateManagerDto): Promise<ApiResponse<Manager>> {
    const body = await apiPost<{ user: UserRow }>(API_ENDPOINTS.USERS.LIST, {
      ...nameParts(data.fullName),
      username: data.username,
      phone: data.phone,
      email: data.email,
      password: data.password,
      password_confirmation: data.confirmPassword,
    });
    return {
      success: true,
      message: 'تمت إضافة المدير بنجاح',
      data: toManager(body?.user ?? { id: '', name: data.fullName, username: data.username, email: data.email, phone: data.phone }),
    };
  },

  async updateManager(data: UpdateManagerDto): Promise<ApiResponse<Manager>> {
    const body = await apiPost<{ user: UserRow }>(
      `${API_ENDPOINTS.USERS.DETAIL(data.id)}?_method=patch`,
      {
        ...(data.fullName ? nameParts(data.fullName) : {}),
        ...(data.username ? { username: data.username } : {}),
        ...(data.phone ? { phone: data.phone } : {}),
        ...(data.email ? { email: data.email } : {}),
        ...(data.password ? { password: data.password, password_confirmation: data.confirmPassword } : {}),
      }
    );
    return {
      success: true,
      message: 'تم تحديث بيانات المدير بنجاح',
      data: toManager(body?.user ?? { id: data.id, name: data.fullName, username: data.username, email: data.email, phone: data.phone }),
    };
  },

  async deleteManager(id: string): Promise<ApiResponse<void>> {
    await apiDelete(API_ENDPOINTS.USERS.DETAIL(id));
    return { success: true, message: 'تم حذف المدير بنجاح', data: undefined };
  },
};
