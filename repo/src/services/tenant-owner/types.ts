export interface AuthUser {
  id?: string | number;
  username?: string;
  first_name?: string;
  last_name?: string;
  company_name?: string;
  email?: string;
  phone?: string;
  status?: string;
  avatar?: string;
  role?: string;
  name?: string;
  created_at?: string | null;
  subscription_status?: number;
  subscription_package_title?: string | null;
  subscription_package_created_at?: string | null;
  [key: string]: unknown;
}

export interface TenantEnvelope {
  status: boolean;
  message?: string;
  body?: Record<string, unknown>;
}

export type LoginOutcome =
  | { success: true; message?: string; token: string; user: AuthUser | null }
  | { success: false; message: string };

export type TenantRegisterOutcome =
  | { success: true; message?: string; token: string; user: AuthUser | null }
  | { success: true; message?: string; noSession: true }
  | { success: false; message: string };

export type SimpleOutcome =
  | { success: true; message: string }
  | { success: false; message: string };

export type VerifyOutcome =
  | { success: true; message: string; token: string }
  | { success: false; message: string };

export interface TenantProfilePatchFormFields {
  username: string;
  email: string;
  phone: string;
  first_name: string;
  last_name: string;
  company_name: string;
  password?: string;
  password_confirmation?: string;
}

export interface TenantOwnerProfile {
  id?: number;
  username?: string;
  first_name?: string;
  last_name?: string;
  company_name?: string;
  email?: string;
  phone?: string;
  status?: string;
  avatar?: string;
  created_at?: string | null;
  subscription_status?: number;
  subscription_package_title?: string | null;
  subscription_package_created_at?: string | null;
}

export interface TenantRecord {
  id?: string | number;
  username?: string;
  company_name?: string;
  email?: string;
  phone?: string;
  address?: string;
  status?: string;
  description?: string;
  slug?: string;
  pos_link?: string;
}

export interface RegisterTenant {
  address: string;
  company_name: string;
  description: string;
  email: string;
  password: string;
  password_confirmation: string;
  phone: string;
  slug: string;
  username: string;
  first_name: string;
  last_name: string;
}

export interface ValidateRegisterPayload {
  subscription: { package_id: string };
  tenant: RegisterTenant;
}

export interface RegisterTenantOwner {
  username: string;
  email: string;
  phone: string;
  first_name: string;
  last_name: string;
}

export interface RegisterTenantPayload {
  package_id: string;
  subscription: { package_id: string };
  tenant: RegisterTenant;
  tenant_owner: RegisterTenantOwner;
}
