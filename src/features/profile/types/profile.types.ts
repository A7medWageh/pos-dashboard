export interface UserProfile {
  id: string;
  fullName: string;
  email: string;
  phone: string;
  jobTitle: string;
  bio: string;
  avatarLetter: string;
  avatarUrl?: string;
  joinedDate: string;
  lastLogin: string;
  role: string;
}

export interface UpdateUserProfileDto {
  fullName: string;
  email: string;
  phone: string;
  jobTitle: string;
  bio: string;
}

export interface UpdateUserSecurityDto {
  currentPassword: string;
  newPassword: string;
  confirmPassword: string;
}

export interface UserNotificationSettings {
  contactRequests: boolean;
  newCustomers: boolean;
  emailAlerts?: boolean;
  loginAlerts?: boolean;
}

export interface UserPreferencesSettings {
  language: string;
  dateFormat: string;
  theme?: 'light' | 'dark' | 'system';
  timezone?: string;
}

