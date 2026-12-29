export interface LocalizedText {
  ar?: string | null;
  en?: string | null;
}

export interface FaqRow {
  id: number | string;
  question?: LocalizedText | string | null;
  answer?: LocalizedText | string | null;
  order?: number | null;
  is_active?: boolean | number | null;
  created_at?: string | null;
  updated_at?: string | null;
}

export interface FaqFormValues {
  questionAr: string;
  questionEn: string;
  answerAr: string;
  answerEn: string;
  order: string;
  isActive: boolean;
}

export interface FaqListResult {
  items: FaqRow[];
  total: number;
  lastPage: number;
  currentPage: number;
}
