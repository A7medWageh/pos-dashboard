export interface TestimonialApiItem {
  id: number;
  name: string;
  position: string;
  comment: string;
  rating: number;
  order: number;
  is_active: boolean;
  avatar: string;
  translation?: {
    name?: Partial<Record<"ar" | "en", string>>;
    position?: Partial<Record<"ar" | "en", string>>;
    comment?: Partial<Record<"ar" | "en", string>>;
  };
  created_at?: string;
}

export interface TestimonialPaginate {
  current_page: number;
  last_page: number;
  per_page: number;
  total: number;
  next_page_url: string | null;
  prev_page_url: string | null;
}
