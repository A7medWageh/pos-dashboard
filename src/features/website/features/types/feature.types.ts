export interface WebsiteFeature {
  id: string;
  slug: string;
  icon: string;
  titleAr: string;
  titleEn: string;
  descriptionAr: string;
  descriptionEn: string;
  points: string[];
  createdAt: string;
}

export interface AdvantageFormValues {
  slug: string;
  icon: string;
  titleAr: string;
  titleEn: string;
  descriptionAr: string;
  descriptionEn: string;
  points: string[];
}

export type AdvantageFieldErrors = Partial<
  Record<'slug' | 'icon' | 'title_ar' | 'title_en' | 'description_ar' | 'description_en', string>
>;
