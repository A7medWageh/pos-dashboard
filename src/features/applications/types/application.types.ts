/**
 * View models for the "التطبيقات" module, mapped from the real feature-toggle
 * `features` and package `features` resources.
 */

export interface PackageItem {
  id?: string;
  titleAr: string;
  titleEn: string;
  slug: string;
  limit: number | null;
}

export interface ApplicationPackage {
  id: string;
  order: number;
  slug: string;
  titleAr: string;
  titleEn: string;
  descAr: string;
  descEn: string;
  price: number;
  priceBeforeDiscount: number;
  period: 'month' | 'year';
  limit: number | null;
  isActive: boolean;
  isRecommended: boolean;
  isPremium: boolean;
  isBusiness: boolean;
  isFreeTrial: boolean | null;
  items: PackageItem[];
}

export interface ApplicationItem {
  id: string;
  /** Localized string returned by the API for the current language. */
  title: string;
  titleAr: string;
  titleEn: string;
  slug: string;
  plan: 'free' | 'premium';
  isPublished: boolean;
  subscribedCompaniesCount: number;
  packages: ApplicationPackage[];
}

export interface AddonItem {
  id: string;
  title: string;
  titleAr: string;
  titleEn: string;
  descriptionAr: string;
  descriptionEn: string;
  slug: string;
  logoUrl: string;
  yearlyPrice: number;
  isActive: boolean;
  subscribedCompaniesCount: number;
  createdAt: string;
}

export type SubscriberStatus = 'active' | 'expired' | 'un_active' | 'inactive' | string;

export interface SubscribedCompany {
  id: string;
  companyName: string;
  ownerName: string;
  phone: string;
  email: string;
  packageTitle: string;
  price: number | null;
  period: string;
  quantity: number | null;
  status: SubscriberStatus;
  statusLabel: string;
  startDate: string;
  endDate: string;
  remainingDays: number | null;
  isAutoRenew: boolean;
}

export interface ApplicationFormData {
  titleAr: string;
  titleEn: string;
  slug: string;
  plan: 'free' | 'premium';
  isPublished: boolean;
}

export interface PackageFormData {
  order: number;
  slug: string;
  titleAr: string;
  titleEn: string;
  descAr: string;
  descEn: string;
  price: number;
  priceBeforeDiscount: number;
  period: 'month' | 'year';
  limit: number | null;
  isActive: boolean;
  isRecommended: boolean;
  isPremium: boolean;
  isBusiness: boolean;
  isFreeTrial: boolean | null;
  items: PackageItem[];
}

export interface AddonFormData {
  titleAr: string;
  titleEn: string;
  descriptionAr: string;
  descriptionEn: string;
  slug: string;
  yearlyPrice: number;
  isActive: boolean;
  logoUrl: string;
}

export interface SubscribersQuery {
  search?: string;
  page?: number;
  status?: 'all' | 'active' | 'expired';
}
