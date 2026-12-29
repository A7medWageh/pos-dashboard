export interface LocalizedText {
  ar?: string | null;
  en?: string | null;
}

export interface TestimonialRow {
  id: number | string;
  name?: string | null;
  position?: string | null;
  comment?: string | null;
  rating?: number | string | null;
  order?: number | string | null;
  is_active?: boolean | number | string | null;
  avatar?: string | null;
  created_at?: string | null;
  translation?: {
    name?: LocalizedText | null;
    position?: LocalizedText | null;
    comment?: LocalizedText | null;
  } | null;
}

export interface TestimonialFormValues {
  nameAr: string;
  nameEn: string;
  positionAr: string;
  positionEn: string;
  commentAr: string;
  commentEn: string;
  rating: number;
  order: string;
  isActive: boolean;
  avatar?: File | null;
}

export type WebsiteReviewFormValues = TestimonialFormValues;

export interface WebsiteReviewItem {
  id: number | string;
  nameAr: string;
  nameEn: string;
  positionAr: string;
  positionEn: string;
  commentAr: string;
  commentEn: string;
  rating: number;
  order: number | string;
  isActive: boolean;
  avatar: string | null;
  createdAt: string;
}

export interface TestimonialFiles {
  avatar: File | null;
}

export interface TestimonialListResult {
  items: WebsiteReviewItem[];
  total: number;
  lastPage: number;
  currentPage: number;
}

export type WebsiteReviewListResult = TestimonialListResult;
