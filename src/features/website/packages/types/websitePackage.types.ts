export type LocalizedText = string | { ar?: string; en?: string } | null | undefined;

export interface PackageTranslation {
  title?: LocalizedText;
  description?: LocalizedText;
  business_description?: LocalizedText;
  label?: LocalizedText;
  name?: LocalizedText;
}

export interface PackageItemRow {
  id?: number | string;
  slug?: string;
  title?: LocalizedText;
  limit?: number | string | null;
  translation?: {
    title?: LocalizedText;
    label?: LocalizedText;
  } | null;
}

export interface WebsitePackageRow {
  id: number | string;
  slug?: string | null;
  title?: LocalizedText;
  description?: LocalizedText;
  business_description?: LocalizedText;
  translation?: PackageTranslation | null;
  price?: number | string | null;
  price_before_discount?: number | string | null;
  period?: string | null;
  order?: number | string | null;
  is_active?: boolean | number | string;
  is_recommended?: boolean | number | string;
  is_business?: boolean | number | string;
  is_premium?: boolean | number | string;
  is_free_trial?: boolean | number | string;
  package_items?: PackageItemRow[];
  items?: PackageItemRow[];
}

export interface PackageItemFormValue {
  titleAr: string;
  titleEn: string;
  slug: string;
  limit: number | string | null;
}

export interface WebsitePackageFormValues {
  slug: string;
  order: number | string | null;
  titleAr: string;
  titleEn: string;
  descriptionAr: string;
  descriptionEn: string;
  businessDescriptionAr: string;
  businessDescriptionEn: string;
  price: string;
  priceBeforeDiscount: string;
  period: 'month' | 'year';
  isActive: boolean;
  isRecommended: boolean;
  isBusiness: boolean;
  isPremium: boolean;
  isFreeTrial: boolean;
  discount: boolean;
  packageItems: PackageItemFormValue[];
}

export interface WebsitePackagesQuery {
  search?: string;
  page: number;
  status?: 'all' | 'active' | 'inactive';
  period?: 'all' | 'month' | 'year';
  sortBy?: string;
  sortOrder?: 'asc' | 'desc';
}

export interface WebsitePackagesListResult {
  items: WebsitePackageRow[];
  total: number;
  lastPage: number;
  currentPage: number;
}

export interface FeatureSlugOption {
  id?: number | string;
  slug: string;
  name?: string;
  has_limit_options?: boolean;
}
