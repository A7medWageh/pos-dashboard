export interface ContactInfoData {
  email: string;
  phone: string;
  whatsapp: string;
  addressAr: string;
  addressEn: string;
  lat: string;
  long: string;
}

export interface SocialLinksData {
  facebook: string;
  twitter: string;
  instagram: string;
  youtube: string;
}

export interface ContactInfoBundle {
  contacts: ContactInfoData;
  social: SocialLinksData;
}
