export interface BannerSlot {
  id?: number;
  image?: string;
  file?: File;
  descAr: string;
  descEn: string;
}

export interface CompanyMilestone {
  id: string;
  slug: string;
  image?: string;
  titleAr: string;
  titleEn: string;
  descriptionAr: string;
  descriptionEn: string;
  year: string;
  order: number;
  showOnWebsite: boolean;
}

export interface TeamMember {
  id: string;
  slug: string;
  image?: string;
  titleAr: string;
  titleEn: string;
  roleAr: string;
  roleEn: string;
  bioAr: string;
  bioEn: string;
  linkedinUrl?: string;
  facebookUrl?: string;
  twitterUrl?: string;
  instagramUrl?: string;
  order: number;
  showOnWebsite: boolean;
}

export interface SectionCard {
  id?: number;
  slug?: string;
  titleAr: string;
  titleEn: string;
  descriptionAr: string;
  descriptionEn: string;
  iconKey: string;
  order: number;
}

export interface CoreValuesSection {
  id?: number;
  slug: string;
  titleAr: string;
  titleEn: string;
  descriptionAr: string;
  descriptionEn: string;
  cards: SectionCard[];
}

export interface WebsiteAboutData {
  coverImage?: string;
  titleAr: string;
  titleEn: string;
  mainDescriptionAr: string;
  mainDescriptionEn: string;
  successTitleAr: string;
  successTitleEn: string;
  successDescriptionAr: string;
  successDescriptionEn: string;
  valuesAr: string;
  valuesEn: string;
  valuesDescriptionAr: string;
  valuesDescriptionEn: string;
  smallBanners: BannerSlot[];
  mediumBanners: BannerSlot[];
  largeBanners: BannerSlot[];
  coreValues: CoreValuesSection;
  ceoImage?: string;
  ceoNameAr: string;
  ceoNameEn: string;
  ceoTitleAr: string;
  ceoTitleEn: string;
  ceoMessageAr: string;
  ceoMessageEn: string;
  milestones: CompanyMilestone[];
  teamMembers: TeamMember[];
}

/** Uploads/deletions staged by the page and flushed by the single save action. */
export interface AboutSavePayload {
  about: WebsiteAboutData;
  coverFile: File | null;
  coverRemoved: boolean;
  deletedBannerIds: number[];
  ceoFile: File | null;
  ceoRemoved: boolean;
}
