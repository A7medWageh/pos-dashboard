export interface LocalizedText {
  ar?: string;
  en?: string;
}

export interface DeviceTranslation {
  title?: LocalizedText;
  label?: LocalizedText;
  name?: LocalizedText;
  short_description?: LocalizedText;
  description?: LocalizedText;
  content?: LocalizedText;
}

/** Row shape returned by `/devices/devices`. */
export interface WebsiteDeviceRow {
  id: number | string;
  slug?: string | null;
  is_active?: number | boolean | null;
  title?: string | null;
  label?: string | null;
  name?: string | null;
  short_description?: LocalizedText | string | null;
  content?: LocalizedText | string | null;
  description?: LocalizedText | string | null;
  device_image?: string | null;
  image?: string | null;
  created_at?: string | null;
  translation?: DeviceTranslation | null;
}

export interface WebsiteDeviceFormValues {
  titleAr: string;
  titleEn: string;
  labelAr: string;
  labelEn: string;
  shortDescAr: string;
  shortDescEn: string;
  descriptionAr: string;
  descriptionEn: string;
  contentAr: string;
  contentEn: string;
  isActive: boolean;
}

export interface WebsiteDevicesListResult {
  items: WebsiteDeviceRow[];
  total: number;
  lastPage: number;
  currentPage: number;
}
