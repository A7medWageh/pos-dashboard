import type { UiLang } from "../applications/types";

export type { UiLang };

export interface PackageItem {
  id: number;
  slug: string;
  title: string;
  description: string;
  translation?: {
    title?: Partial<Record<UiLang, string>>;
    description?: Partial<Record<UiLang, string>>;
  };
  price: number;
  price_before_discount: number | null;
  total: number;
  tax: number;
  price_before_tax: number;
  period: string;
  is_recommended: boolean;
  is_active: boolean;
  is_premium: boolean;
  is_free_trial?: number | boolean | string;
  trial_period_days: string | number;
  package_items: Array<{
    title: string;
    translation?: { title?: Partial<Record<UiLang, string>> };
    limit?: number | null;
  }>;
}

export interface PackagesPaginate {
  current_page: number;
  last_page: number;
  per_page: number;
  total: number;
  next_page_url: string | null;
  prev_page_url: string | null;
  links?: Array<{ url: string | null; label: string; active: boolean }>;
}

export interface PricingCardView {
  id: number;
  slug: string;
  name: string;
  description: string;
  saving: string;
  isPro: boolean;
  isFreeTrial: boolean;
  priceStr: string;
  originalPriceStr?: string;
  periodSuffix: string;
  taxLine: string;
  features: string[];
  freeTrialDays: number;
}

export type PackageApiItem = PackageItem;
