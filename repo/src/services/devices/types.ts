import type { UiLang } from "../applications/types";

/** قد ترجع الـ API نصًا واحدًا أو كائن لغات مثل المثال: short_description: { ar, en } */
export type DeviceLocalizedString =
  | string
  | null
  | undefined
  | Partial<Record<UiLang, string>>;

export interface DeviceItem {
  id: number;
  slug: string;
  label?: string | null;
  title: string;
  short_description?: DeviceLocalizedString;
  description?: DeviceLocalizedString;
  content?: DeviceLocalizedString;
  is_active?: number | boolean;
  device_image?: string | null;
  translation?: {
    title?: Partial<Record<UiLang, string>>;
    label?: Partial<Record<UiLang, string>>;
    short_description?: Partial<Record<UiLang, string>>;
    description?: Partial<Record<UiLang, string>>;
    content?: Partial<Record<UiLang, string>>;
  };
  created_at?: string;
}

export interface DevicePaginate {
  current_page: number;
  last_page: number;
  per_page: number;
  total: number;
  next_page_url: string | null;
  prev_page_url: string | null;
}

export interface DeviceListRow {
  slug: string;
  name: string;
  image: string;
  shortDesc: string;
  desc: string;
  label: string;
}
