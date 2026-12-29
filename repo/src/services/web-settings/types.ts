export type WebSettingsAboutPageBody = unknown;

export interface WebSettingsHomeHeaderBanner {
  image?: string | null;
  url?: string | null;
  file?: string | null;
  media?: string | null;
  path?: string | null;
}

export interface WebSettingsHomeHeader {
  label?: string | null;
  description?: string | null;
  title?: string | null;
  translation?: {
    title?: unknown;
    label?: unknown;
    description?: unknown;
  };
  large_banners?: WebSettingsHomeHeaderBanner[] | null;
  medium_banners?: unknown;
  small_banners?: unknown;
}

export interface WebSettingsAboutPageBanner {
  id?: number;
  file_name?: string;
  url?: string;
  description?: string;
  translation?: {
    description?: Partial<Record<string, string>>;
  };
}

export interface WebSettingsAboutPageSection {
  hero_title?: string;
  hero_description?: string;
  success_title?: string;
  success_description?: string;
  values_title?: string;
  values_description?: string;
  image?: string;
  about_small_banners?: WebSettingsAboutPageBanner[];
  about_medium_banners?: WebSettingsAboutPageBanner[];
  about_large_banners?: WebSettingsAboutPageBanner[];
  translation?: Record<string, unknown>;
}
