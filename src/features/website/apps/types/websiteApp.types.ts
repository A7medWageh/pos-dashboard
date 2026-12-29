export interface LocalizedText {
  ar?: string;
  en?: string;
}

export interface AppOption {
  value: string;
  label: string;
}

export interface AppFeature {
  id?: number;
  title: string;
  description: string;
}

/** Row shape returned by `/applications-section/applications-section`. */
export interface WebsiteAppRow {
  id: number | string;
  slug?: AppOption | string | null;
  plan?: AppOption | string | null;
  is_active?: number | boolean | null;
  applications_section_image?: string | null;
  image?: string | null;
  title?: string | null;
  price?: number | string | null;
  price_before_discount?: number | string | null;
  features?: AppFeature[] | null;
  translation?: {
    title?: LocalizedText;
    short_description?: LocalizedText;
    description?: LocalizedText;
    content?: LocalizedText;
    label?: LocalizedText;
  } | null;
}

export interface WebsiteAppFormValues {
  slug: string;
  plan: string;
  isActive: boolean;
  price: string;
  priceBeforeDiscount: string;
  titleAr: string;
  titleEn: string;
  shortDescAr: string;
  shortDescEn: string;
  descriptionAr: string;
  descriptionEn: string;
  contentAr: string;
  contentEn: string;
  labelAr: string;
  labelEn: string;
  features: AppFeature[];
}

export interface WebsiteAppsListResult {
  items: WebsiteAppRow[];
  total: number;
  lastPage: number;
  currentPage: number;
}
