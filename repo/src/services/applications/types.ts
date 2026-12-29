export type UiLang = "ar" | "en";

export interface AppFeature {
  id: number;
  title: string;
  description: string;
  is_active: number;
}

export interface AppItem {
  id: number;
  slug: { value: string; label: string } | string;
  is_active: number | boolean;
  title: string;
  label: string | null;
  description: string;
  short_desck?: string;
  content: string | null;
  translation?: {
    title?: Partial<Record<UiLang, string>>;
    label?: Partial<Record<UiLang, string>> | null;
    description?: Partial<Record<UiLang, string>>;
    short_desck?: Partial<Record<UiLang, string>>;
    short_description?: Partial<Record<UiLang, string>>;
    content?: Partial<Record<UiLang, string>> | null;
  };
  applications_section_image: string;
  image: string;
  plan: { value: string; label: string };
  price: number;
  price_before_discount: number | null;
  tax: number;
  total: number;
  features: AppFeature[];
}

export interface AppPaginate {
  current_page: number;
  last_page: number;
  per_page: number;
  total: number;
  next_page_url: string | null;
  prev_page_url: string | null;
}

export type ApplicationsSectionPaginate = AppPaginate;

export interface AppCard {
  id: number;
  slug: string;
  title: string;
  descriptionPlain: string;
  image: string;
}

export type ApplicationSectionItem = AppItem;
export type ApplicationSectionCardView = AppCard;
