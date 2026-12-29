import {
  UserProfile,
  UserNotificationSettings,
  UserPreferencesSettings,
} from '@/features/profile/types/profile.types';

export const initialUserProfile: UserProfile = {
  id: 'usr_admin_1',
  fullName: 'محمد الإداري',
  email: 'admin@alam.com',
  phone: '+965 9900 0001',
  jobTitle: 'مدير النظام',
  bio: 'مدير ومشرف عام على منصة حل (7AL Cloud ERP & POS) لإدارة الشركات والاشتراكات وإعدادات الموقع.',
  avatarLetter: 'م',
  joinedDate: 'يناير 2023',
  lastLogin: 'اليوم، 10:00 ص',
  role: 'مدير النظام',
};

export const initialNotificationSettings: UserNotificationSettings = {
  contactRequests: true,
  newCustomers: true,
};

export const initialUserPreferences: UserPreferencesSettings = {
  language: 'العربية',
  dateFormat: 'DD/MM/YYYY',
  theme: 'system',
};

