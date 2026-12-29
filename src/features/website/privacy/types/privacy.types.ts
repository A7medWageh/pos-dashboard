export interface PrivacyItemData {
  descriptionAr: string;
  descriptionEn: string;
}

export interface PrivacyData {
  descriptionAr: string;
  descriptionEn: string;
  subDescriptionAr: string;
  subDescriptionEn: string;
  items: PrivacyItemData[];
}

export interface TermsItemData {
  titleAr: string;
  titleEn: string;
  descriptionAr: string;
  descriptionEn: string;
}

export interface TermsData {
  items: TermsItemData[];
}

export interface PrivacySettingsBundle {
  privacy: PrivacyData;
  terms: TermsData;
}
