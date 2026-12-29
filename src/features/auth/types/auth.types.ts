export interface PhoneUtility {
  country?: string;
  country_code?: string;
  format_international?: string;
  national_number?: string;
  format_E164?: string;
  raw_number?: string;
}

export interface AuthUser {
  id: number;
  name: string;
  email: string;
  phone: string;
  user_type: string;
  username: string;
  is_super_admin: boolean | null;
  avatar: string;
  phone_utility?: PhoneUtility;
}

export interface LoginPayload {
  email: string;
  password: string;
}

export interface LoginBody {
  accessToken: string;
  user: AuthUser;
}
