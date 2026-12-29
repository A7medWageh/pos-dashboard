export interface PartnerApiItem {
  id: number;
  name: string;
  type: string;
  url: string;
  order: number;
  is_active: boolean;
  logo: string;
  translation?: {
    name?: Partial<Record<"ar" | "en", string>>;
  };
  created_at?: string;
}

export interface PartnerPaginate {
  current_page: number;
  last_page: number;
  per_page: number;
  total: number;
  next_page_url: string | null;
  prev_page_url: string | null;
}
