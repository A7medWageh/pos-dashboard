import { apiGet, apiPost } from '@/services/api/helpers';
import { API_ENDPOINTS } from '@/services/api/endpoints';
import { authStorage } from '@/services/api/client';
import { AuthUser } from '@/features/auth/types/auth.types';
import {
  UserProfile,
  UpdateUserProfileDto,
  UpdateUserSecurityDto,
  UserNotificationSettings,
  UserPreferencesSettings,
} from '../types/profile.types';

const NOTIF_KEY = '7l-profile-notifications';
const PREF_KEY = '7l-profile-preferences';

const defaultNotifications: UserNotificationSettings = {
  contactRequests: true,
  newCustomers: true,
  emailAlerts: true,
  loginAlerts: false,
};

const defaultPreferences: UserPreferencesSettings = {
  language: 'ar',
  dateFormat: 'dd/MM/yyyy',
  theme: 'light',
};

function currentUser(): AuthUser | null {
  try {
    const raw = localStorage.getItem(authStorage.getUserKey);
    return raw ? (JSON.parse(raw) as AuthUser) : null;
  } catch {
    return null;
  }
}

const toProfile = (user: AuthUser): UserProfile => ({
  id: String(user.id),
  fullName: user.name || '—',
  email: user.email || '',
  phone: user.phone || '',
  jobTitle: user.user_type === 'admin' ? 'مدير النظام' : user.user_type || '',
  bio: '',
  avatarLetter: (user.name || '?').charAt(0),
  avatarUrl: user.avatar || undefined,
  joinedDate: '',
  lastLogin: '',
  role: user.user_type || 'admin',
});

function readLocal<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    return raw ? { ...fallback, ...(JSON.parse(raw) as T) } : fallback;
  } catch {
    return fallback;
  }
}

export const profileService = {
  async getProfile(): Promise<UserProfile> {
    const cached = currentUser();
    if (cached) {
      const fresh = await apiGet<{ user: AuthUser }>(API_ENDPOINTS.USERS.DETAIL(cached.id));
      return toProfile(fresh.user);
    }
    const me = await apiGet<{ user: AuthUser }>(API_ENDPOINTS.AUTH.USER);
    return toProfile(me.user);
  },

  async updateProfile(dto: UpdateUserProfileDto): Promise<UserProfile> {
    const current = currentUser();
    if (!current) throw new Error('لا توجد جلسة صالحة');
    const body = await apiPost<{ user: AuthUser }>(
      `${API_ENDPOINTS.USERS.DETAIL(current.id)}?_method=patch`,
      {
        name: dto.fullName,
        email: dto.email,
        phone: dto.phone,
        username: current.username,
      }
    );
    localStorage.setItem(authStorage.getUserKey, JSON.stringify(body.user));
    return toProfile(body.user);
  },

  async updatePassword(dto: UpdateUserSecurityDto): Promise<{ success: boolean; message: string }> {
    if (dto.newPassword !== dto.confirmPassword) {
      throw new Error('كلمتا المرور غير متطابقتين');
    }
    if (dto.newPassword.length < 8) {
      throw new Error('يجب أن تكون كلمة المرور 8 خانات على الأقل');
    }
    const current = currentUser();
    if (!current) throw new Error('لا توجد جلسة صالحة');
    await apiPost(`${API_ENDPOINTS.USERS.DETAIL(current.id)}?_method=patch`, {
      name: current.name,
      email: current.email,
      phone: current.phone,
      username: current.username,
      password: dto.newPassword,
      password_confirmation: dto.confirmPassword,
    });
    return { success: true, message: 'تم تحديث كلمة المرور بنجاح' };
  },

  async getNotificationSettings(): Promise<UserNotificationSettings> {
    return readLocal(NOTIF_KEY, defaultNotifications);
  },

  async updateNotificationSettings(
    dto: Partial<UserNotificationSettings>
  ): Promise<UserNotificationSettings> {
    const next = { ...readLocal(NOTIF_KEY, defaultNotifications), ...dto };
    localStorage.setItem(NOTIF_KEY, JSON.stringify(next));
    return next;
  },

  async getPreferences(): Promise<UserPreferencesSettings> {
    return readLocal(PREF_KEY, defaultPreferences);
  },

  async updatePreferences(
    dto: Partial<UserPreferencesSettings>
  ): Promise<UserPreferencesSettings> {
    const next = { ...readLocal(PREF_KEY, defaultPreferences), ...dto };
    localStorage.setItem(PREF_KEY, JSON.stringify(next));
    return next;
  },
};
