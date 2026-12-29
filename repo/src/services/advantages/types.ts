import type { UiLang } from "../applications/types";

export interface AdvantageItem {
  id: number;
  slug: string;
  title: string;
  description: string;
  translation?: {
    title?: Partial<Record<UiLang, string>>;
    description?: Partial<Record<UiLang, string>>;
  };
  icon?: string | null;
  points?: string[];
  created_at?: string;
}

export interface AdvantagePaginate {
  current_page: number;
  last_page: number;
  per_page: number;
  total: number;
  next_page_url: string | null;
  prev_page_url: string | null;
}

export interface AdvantageCard {
  id: number;
  slug: string;
  title: string;
  description: string;
  icon: string;
  iconKind: "iconify" | "image";
  list: string[];
}

export type AdvantageApiItem = AdvantageItem;
export type AdvantageCardView = AdvantageCard;
