import type { TenantOwnerProfile } from "../tenant-owner";

export interface SubscriptionPackageItem {
  id?: number;
  slug?: string;
  title?: string;
  limit?: number | null;
  translation?: {
    title?: { ar?: string; en?: string };
    ar?: { title?: string };
    en?: { title?: string };
  };
}

export interface SubscriptionPackage {
  id?: number;
  slug?: string;
  title?: string;
  description?: string;
  translation?: {
    title?: { ar?: string; en?: string };
    description?: { ar?: string; en?: string };
    ar?: { title?: string; description?: string };
    en?: { title?: string; description?: string };
  };
  price?: number;
  price_before_discount?: number;
  tax?: number;
  total?: number;
  period?: string;
  package_items?: SubscriptionPackageItem[];
}

export interface SubscriptionItem {
  id?: number;
  status?: string;
  period_type?: string;
  period_type_translation?: { ar?: string; en?: string };
  startd_at?: string;
  ended_at?: string;
  paid_amount?: number;
  is_expired?: boolean;
  canceled_at?: string | null;
  next_billing_at?: string;
  is_auto_renew?: boolean;
  created_at?: string;
  updated_at?: string;
  tenant_owner?: TenantOwnerProfile;
  package?: SubscriptionPackage | null;
}

export interface SubscriptionHistoryResult {
  rows: SubscriptionItem[];
}
