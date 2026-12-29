import { apiClient, authStorage } from '@/services/api/client';
import { API_ENDPOINTS } from '@/services/api/endpoints';
import { CentralEnvelope } from '@/services/api/types';
import { AuthUser, LoginBody, LoginPayload } from '../types/auth.types';

export const authService = {
  async login(payload: LoginPayload): Promise<LoginBody> {
    const res = await apiClient.post<CentralEnvelope<LoginBody>>(API_ENDPOINTS.AUTH.LOGIN, payload);
    const body = res.data.body;
    if (!res.data.status || !body?.accessToken) {
      throw new Error(res.data.message || 'بيانات الدخول غير صحيحة');
    }
    return body;
  },

  async me(userId: number): Promise<AuthUser> {
    const res = await apiClient.get<CentralEnvelope<{ user: AuthUser }>>(
      API_ENDPOINTS.USERS.DETAIL(userId)
    );
    return res.data.body.user;
  },

  async logout(): Promise<void> {
    // The live admin has no server-side logout endpoint; the session is client-held.
    authStorage.clear();
  },
};
