import type { UiLang } from "../applications/types";

export interface BlogCategory {
  id: number;
  name: string;
  translation?: {
    name?: Partial<Record<UiLang, string>>;
  };
}

export interface BlogItem {
  slug: string;
  title: string;
  short_description: string | null;
  description: string | null;
  content: string | null;
  image: string;
  created_at?: string;
  category?: BlogCategory;
  translation?: {
    title?: Partial<Record<UiLang, string>>;
    short_description?: Partial<Record<UiLang, string>>;
    description?: Partial<Record<UiLang, string>>;
    content?: Partial<Record<UiLang, string>> | null;
  };
}

export interface BlogPaginate {
  current_page: number;
  last_page: number;
  per_page: number;
  total: number;
  next_page_url: string | null;
  prev_page_url: string | null;
}

export interface BlogCard {
  id: number;
  slug: string;
  title: string;
  descriptionPlain: string;
  image: string;
  dateLabel: string;
}
