export type WebsiteBrandType = 'partner' | 'trademark';

export interface WebsiteBrandItem {
  id: string;
  nameAr: string;
  nameEn: string;
  type: WebsiteBrandType;
  url: string;
  order: number;
  isActive: boolean;
  logo: string | null;
  createdAt: string;
}

export interface WebsiteBrandFormValues {
  nameAr: string;
  nameEn: string;
  type: WebsiteBrandType;
  url: string;
  order: number;
  isActive: boolean;
  logo?: File | null;
}

export interface WebsiteBrandsPageData {
  items: WebsiteBrandItem[];
  currentPage: number;
  lastPage: number;
  total: number;
}

export const BRAND_TYPE_LABELS: Record<WebsiteBrandType, string> = {
  partner: 'شريك',
  trademark: 'علامة تجارية',
};
