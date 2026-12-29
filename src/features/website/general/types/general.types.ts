export interface MetaItem {
  id: string;
  name: string;
  contentAr: string;
  contentEn: string;
}

export interface WebsiteGeneralData {
  packages: {
    monthlyPlansEnabled: boolean;
    freeTrialEnabled: boolean;
    freeTrialDays: number;
  };
  googleTagManager: {
    gtmId: string;
  };
  snapPixel: {
    eventName: string;
    eventId: string;
  };
  metaItems: MetaItem[];
}

export interface CreateMetaItemDto {
  name: string;
  contentAr: string;
  contentEn: string;
}

