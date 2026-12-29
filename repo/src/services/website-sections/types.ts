export interface WebsiteSectionTranslationField {
  ar?: string | null;
  en?: string | null;
}

export interface WebsiteSectionItemTranslation {
  title?: WebsiteSectionTranslationField | null;
  description?: WebsiteSectionTranslationField | null;
}

export interface WebsiteSectionItem {
  id: number;
  slug?: string | null;
  title?: string | null;
  description?: string | null;
  icon?: string | null;
  order?: number | null;
  translation?: WebsiteSectionItemTranslation | null;
}

export interface WebsiteSectionTranslation {
  title?: WebsiteSectionTranslationField | null;
  description?: WebsiteSectionTranslationField | null;
}

export interface WebsiteSectionRecord {
  id: number;
  type?: string | null;
  slug?: string | null;
  title?: string | null;
  description?: string | null;
  image?: string | null;
  translation?: WebsiteSectionTranslation | null;
  website_section_items?: WebsiteSectionItem[] | null;
}
