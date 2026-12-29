import type { UiLang } from "../applications/types";

export interface AreaOfWorkItem {
  id?: number;
  slug: string;
  title: string;
  description: string | null;
  short_description?: string | null;
  short_desck?: string | null;
  content: string | null;
  order?: number;
  is_active?: boolean | number;
  image: string;
  images?: string[];
  translation?: {
    title?: Partial<Record<UiLang, string>>;
    description?: Partial<Record<UiLang, string>>;
    short_description?: Partial<Record<UiLang, string>>;
    short_desck?: Partial<Record<UiLang, string>>;
    content?: Partial<Record<UiLang, string>> | null;
  };
  created_at?: string;
}

export interface AreaOfWorkPaginate {
  current_page: number;
  last_page: number;
  per_page: number;
  total: number;
  next_page_url: string | null;
  prev_page_url: string | null;
}

export interface AreaOfWorkCard {
  id: number;
  slug: string;
  title: string;
  descriptionPlain: string;
  image: string;
}
