import { apiGet, apiPost } from '@/services/api/helpers';
import { API_ENDPOINTS } from '@/services/api/endpoints';
import {
  PrivacyData,
  PrivacySettingsBundle,
  TermsData,
} from '../types/privacy.types';

const MULTIPART_CONFIG = { headers: { 'Content-Type': 'multipart/form-data' } };

type UnknownRecord = Record<string, unknown>;

const isRecord = (value: unknown): value is UnknownRecord =>
  typeof value === 'object' && value !== null && !Array.isArray(value);

const toText = (value: unknown): string => (typeof value === 'string' ? value : '');

/** Localized values can be a plain string or an {ar,en} object. */
const pickLocale = (value: unknown, locale: 'ar' | 'en'): string => {
  if (typeof value === 'string') return value;
  if (isRecord(value)) return toText(value[locale]);
  return '';
};

const pickFieldLocale = (translation: unknown, field: string, locale: 'ar' | 'en'): string => {
  if (typeof translation === 'string') return locale === 'en' ? translation : '';
  if (!isRecord(translation)) return '';
  return pickLocale(translation[field], locale);
};

interface RawPrivacyItem {
  description?: string | null;
  translation?: unknown;
}

interface RawPrivacy {
  description?: string | null;
  sub_description?: string | null;
  translation?: unknown;
  items?: RawPrivacyItem[] | null;
}

interface RawTermsItem {
  title?: string | null;
  description?: string | null;
  translation?: unknown;
}

interface RawTerms {
  items?: RawTermsItem[] | null;
}

const toPrivacy = (raw: RawPrivacy | undefined): PrivacyData => {
  const translation = raw?.translation;
  const descriptionTranslation = isRecord(translation) ? translation.description : translation;
  const subTranslation = isRecord(translation) ? translation.sub_description : translation;

  const rawItems = Array.isArray(raw?.items) ? raw.items : [];

  return {
    descriptionAr:
      toText(raw?.description) ||
      pickLocale(descriptionTranslation, 'ar') ||
      pickLocale(descriptionTranslation, 'en'),
    descriptionEn: pickLocale(descriptionTranslation, 'en'),
    subDescriptionAr:
      toText(raw?.sub_description) ||
      pickLocale(subTranslation, 'ar') ||
      pickLocale(subTranslation, 'en'),
    subDescriptionEn: pickLocale(subTranslation, 'en'),
    items: rawItems.map((item) => {
      const itemTranslation =
        isRecord(item.translation) && 'description' in item.translation
          ? item.translation.description
          : item.translation;
      return {
        descriptionAr:
          toText(item.description) ||
          pickLocale(item.description, 'ar') ||
          pickLocale(itemTranslation, 'ar') ||
          pickLocale(itemTranslation, 'en'),
        descriptionEn:
          pickLocale(item.description, 'en') || pickLocale(itemTranslation, 'en'),
      };
    }),
  };
};

const toTerms = (raw: RawTerms | undefined): TermsData => {
  const rawItems = Array.isArray(raw?.items) ? raw.items : [];
  return {
    items: rawItems.map((item) => ({
      titleAr:
        toText(item.title) ||
        pickLocale(item.title, 'ar') ||
        pickFieldLocale(item.translation, 'title', 'ar'),
      titleEn:
        pickLocale(item.title, 'en') || pickFieldLocale(item.translation, 'title', 'en'),
      descriptionAr:
        toText(item.description) ||
        pickLocale(item.description, 'ar') ||
        pickFieldLocale(item.translation, 'description', 'ar'),
      descriptionEn:
        pickLocale(item.description, 'en') ||
        pickFieldLocale(item.translation, 'description', 'en'),
    })),
  };
};

export const privacyService = {
  async getPrivacySettings(): Promise<PrivacySettingsBundle> {
    const [privacyBody, termsBody] = await Promise.all([
      apiGet<{ Privacy?: RawPrivacy; privacy?: RawPrivacy }>(API_ENDPOINTS.WEB_SETTINGS.LIST, {
        params: { section_type: 'privacy' },
      }),
      apiGet<{ terms?: RawTerms; Terms?: RawTerms }>(API_ENDPOINTS.WEB_SETTINGS.LIST, {
        params: { section_type: 'terms' },
      }),
    ]);

    return {
      privacy: toPrivacy(privacyBody.Privacy ?? privacyBody.privacy),
      terms: toTerms(termsBody.terms ?? termsBody.Terms),
    };
  },

  async updatePrivacy(values: PrivacyData): Promise<void> {
    const formData = new FormData();
    formData.append('privacy[description][ar]', values.descriptionAr);
    formData.append('privacy[description][en]', values.descriptionEn);
    formData.append('privacy[sub_description][ar]', values.subDescriptionAr);
    formData.append('privacy[sub_description][en]', values.subDescriptionEn);

    values.items.forEach((item, index) => {
      formData.append(`privacy[items][${index}][description][ar]`, item.descriptionAr);
      formData.append(`privacy[items][${index}][description][en]`, item.descriptionEn);
    });

    formData.append('_method', 'patch');

    await apiPost(API_ENDPOINTS.WEB_SETTINGS.LIST, formData, {
      ...MULTIPART_CONFIG,
      params: { section_type: 'privacy' },
    });
  },

  async updateTerms(values: TermsData): Promise<void> {
    const formData = new FormData();
    values.items.forEach((item, index) => {
      formData.append(`terms[items][${index}][title][ar]`, item.titleAr);
      formData.append(`terms[items][${index}][title][en]`, item.titleEn);
      formData.append(`terms[items][${index}][description][ar]`, item.descriptionAr);
      formData.append(`terms[items][${index}][description][en]`, item.descriptionEn);
    });

    formData.append('_method', 'patch');

    await apiPost(API_ENDPOINTS.WEB_SETTINGS.LIST, formData, {
      ...MULTIPART_CONFIG,
      params: { section_type: 'terms' },
    });
  },
};
