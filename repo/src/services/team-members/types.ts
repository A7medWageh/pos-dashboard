import type { UiLang } from "@/services/applications";

export interface TeamMemberSocialLinks {
  twitter?: string;
  facebook?: string;
  linkedin?: string;
  instagram?: string;
}

export interface TeamMemberItem {
  id: number;
  slug: string;
  name: string;
  position: string;
  bio: string;
  photo?: string | null;
  order?: number;
  is_active?: boolean | number;
  social_links?: TeamMemberSocialLinks | null;
  translation?: {
    name?: Partial<Record<UiLang, string>>;
    position?: Partial<Record<UiLang, string>>;
    bio?: Partial<Record<UiLang, string>>;
  };
}
