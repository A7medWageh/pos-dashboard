import type { UiLang } from "@/services/applications";

export interface CompanyMilestoneItem {
  id: number;
  slug: string;
  title: string;
  description: string;
  year: string;
  order: number;
  image?: string | null;
  is_active?: boolean | number;
  translation?: {
    title?: Partial<Record<UiLang, string>>;
    description?: Partial<Record<UiLang, string>>;
  };
}
