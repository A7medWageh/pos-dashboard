import { apiGet, apiPost } from '@/services/api/helpers';
import { API_ENDPOINTS } from '@/services/api/endpoints';
import {
  ContactInfoBundle,
  ContactInfoData,
  SocialLinksData,
} from '../types/contactInfo.types';

const MULTIPART_CONFIG = { headers: { 'Content-Type': 'multipart/form-data' } };

interface RawContacts {
  email?: string | null;
  phone?: unknown;
  whatsapp?: unknown;
  address?: string | null;
  location?: { lat?: unknown; long?: unknown } | null;
  lat?: unknown;
  long?: unknown;
  translation?: { address?: unknown } | null;
}

interface RawSocial {
  facebook?: string | null;
  twitter?: string | null;
  instagram?: string | null;
  youtube?: string | null;
}

const toText = (value: unknown): string => {
  if (typeof value === 'string') return value;
  if (typeof value === 'number' && Number.isFinite(value)) return String(value);
  return '';
};

/** `phone` may be a string or an object like `{ main, office }`. */
const toPhone = (value: unknown): string => {
  if (typeof value === 'string' || typeof value === 'number') return toText(value);
  if (value && typeof value === 'object') {
    const record = value as Record<string, unknown>;
    return toText(record.main) || toText(record.office);
  }
  return '';
};

/** Translation values can be plain strings or localized objects ({ar,en}). */
const pickLocale = (value: unknown, locale: 'ar' | 'en'): string => {
  if (typeof value === 'string') return value;
  if (value && typeof value === 'object') {
    const record = value as Record<string, unknown>;
    return toText(record[locale]);
  }
  return '';
};

const toContacts = (raw: RawContacts | undefined): ContactInfoData => {
  const translatedAddress = raw?.translation?.address;
  return {
    email: toText(raw?.email),
    phone: toPhone(raw?.phone),
    whatsapp: toPhone(raw?.whatsapp),
    addressAr: toText(raw?.address) || pickLocale(translatedAddress, 'ar'),
    addressEn: pickLocale(translatedAddress, 'en'),
    lat: toText(raw?.location?.lat ?? raw?.lat),
    long: toText(raw?.location?.long ?? raw?.long),
  };
};

const toSocial = (raw: RawSocial | undefined): SocialLinksData => ({
  facebook: toText(raw?.facebook),
  twitter: toText(raw?.twitter),
  instagram: toText(raw?.instagram),
  youtube: toText(raw?.youtube),
});

export const contactInfoService = {
  async getContactInfo(): Promise<ContactInfoBundle> {
    const [contactsBody, socialBody] = await Promise.all([
      apiGet<{ contacts?: RawContacts }>(API_ENDPOINTS.WEB_SETTINGS.LIST, {
        params: { section_type: 'contacts' },
      }),
      apiGet<{ social?: RawSocial }>(API_ENDPOINTS.WEB_SETTINGS.LIST, {
        params: { section_type: 'social' },
      }),
    ]);

    return {
      contacts: toContacts(contactsBody.contacts),
      social: toSocial(socialBody.social),
    };
  },

  async updateContacts(values: ContactInfoData): Promise<void> {
    const formData = new FormData();
    formData.append('contacts[email]', values.email.trim());
    formData.append('contacts[phone]', values.phone.trim());
    formData.append('contacts[whatsapp]', values.whatsapp.trim());
    formData.append('contacts[address][ar]', values.addressAr.trim());
    formData.append('contacts[address][en]', values.addressEn.trim());
    formData.append('contacts[location][lat]', values.lat.trim());
    formData.append('contacts[location][long]', values.long.trim());
    formData.append('_method', 'patch');

    await apiPost(API_ENDPOINTS.WEB_SETTINGS.LIST, formData, {
      ...MULTIPART_CONFIG,
      params: { section_type: 'contacts' },
    });
  },

  async updateSocial(values: SocialLinksData): Promise<void> {
    const formData = new FormData();
    formData.append('social[facebook]', values.facebook.trim());
    formData.append('social[twitter]', values.twitter.trim());
    formData.append('social[instagram]', values.instagram.trim());
    formData.append('social[youtube]', values.youtube.trim());
    formData.append('_method', 'patch');

    await apiPost(API_ENDPOINTS.WEB_SETTINGS.LIST, formData, {
      ...MULTIPART_CONFIG,
      params: { section_type: 'social' },
    });
  },
};
