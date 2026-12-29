export interface LocalizedText {
  ar?: string | null;
  en?: string | null;
}

export interface BlogSeoRow {
  id?: number | string;
  name?: string | null;
  content?: string | LocalizedText | null;
  translation?: { content?: LocalizedText | null } | null;
}

/** Raw category object as embedded in a blog row. */
export interface BlogCategoryRow {
  id?: number | string;
  name?: string | null;
  translation?: { name?: LocalizedText | null } | null;
}

/** Raw row shape returned by GET /blog/blogs. Rows are keyed by slug. */
export interface BlogRow {
  id?: number | string;
  slug?: string | null;
  title?: string | null;
  short_description?: string | null;
  description?: string | null;
  content?: string | null;
  category_id?: number | string | null;
  category?: string | BlogCategoryRow | null;
  image?: string | null;
  search_engine_optimizations?: BlogSeoRow[] | null;
  created_at?: string | null;
  translation?: Record<string, LocalizedText | null> | null;
}

export interface BlogMetaItemValues {
  name: string;
  contentAr: string;
  contentEn: string;
}

export interface BlogFormValues {
  categoryId: string;
  titleAr: string;
  titleEn: string;
  shortDescAr: string;
  shortDescEn: string;
  descriptionAr: string;
  descriptionEn: string;
  contentAr: string;
  contentEn: string;
  metaItems: BlogMetaItemValues[];
}

export interface BlogFiles {
  image: File | null;
}

export interface BlogCategoryFormValues {
  nameAr: string;
  nameEn: string;
}

export interface BlogListResult {
  items: BlogRow[];
  total: number;
  lastPage: number;
  currentPage: number;
}

export interface BlogCategoryListResult {
  items: BlogCategoryRow[];
  total: number;
  lastPage: number;
  currentPage: number;
}
