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

export const initialWebsiteGeneralData: WebsiteGeneralData = {
  packages: {
    monthlyPlansEnabled: true,
    freeTrialEnabled: false,
    freeTrialDays: 14,
  },
  googleTagManager: {
    gtmId: 'google tag manager id',
  },
  snapPixel: {
    eventName: 'snap pixel name',
    eventId: 'snap pixel id',
  },
  metaItems: [],
};

