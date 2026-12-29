export interface LocalizedText {
  ar?: string | null;
  en?: string | null;
}

/** Raw row shape from GET /area-of-work/area_of_works. Rows are keyed by slug. */
export interface AreaOfWorkRow {
  id?: number | string;
  slug?: string | null;
  title?: string | LocalizedText | null;
  short_description?: string | LocalizedText | null;
  description?: string | LocalizedText | null;
  content?: string | LocalizedText | null;
  order?: number | string | null;
  is_active?: boolean | number | null;
  image?: string | null;
  images?: string[] | null;
  created_at?: string | null;
  translation?: Record<string, LocalizedText | string | null> | null;
}

export interface AreaOfWorkFormValues {
  slug: string;
  order: string;
  isActive: boolean;
  titleAr: string;
  titleEn: string;
  shortDescAr: string;
  shortDescEn: string;
  descriptionAr: string;
  descriptionEn: string;
  contentAr: string;
  contentEn: string;
}

export interface AreaOfWorkFiles {
  main: File | null;
  additional: File | null;
}

export interface AreaOfWorkListResult {
  items: AreaOfWorkRow[];
  total: number;
  lastPage: number;
  currentPage: number;
}
