import { apiGet, apiPost } from '@/services/api/helpers';
import { API_ENDPOINTS } from '@/services/api/endpoints';
import { WebsiteGeneralData, CreateMetaItemDto, MetaItem } from '../types/general.types';

type JsonObject = Record<string, unknown>;

const WEB_SETTINGS_URL = API_ENDPOINTS.WEB_SETTINGS.LIST;
const MULTIPART = { headers: { 'Content-Type': 'multipart/form-data' } };

const SECTIONS = {
  PACKAGES_PLANS: 'packages_plans',
  GOOGLE_TAG: 'google_tag',
  SNAP_PIXEL: 'snap_pixel',
  SEO: 'search_engine_optimizations',
} as const;

function isObject(value: unknown): value is JsonObject {
  return value != null && typeof value === 'object' && !Array.isArray(value);
}

/**
 * The endpoint wraps each section in a body keyed by its section type
 * (`body.packages_plans`, `body.google_tag`, ...). If the payload is returned
 * directly (older responses), fall back to the body itself.
 */
function pickSection(body: JsonObject | undefined, key: string): JsonObject {
  if (!body) return {};
  const value = body[key];
  if (isObject(value)) return value;
  return body;
}

function asBoolean(value: unknown, fallback = false): boolean {
  if (typeof value === 'boolean') return value;
  if (typeof value === 'number') return value === 1;
  if (typeof value === 'string') {
    const normalized = value.trim().toLowerCase();
    return normalized === '1' || normalized === 'true';
  }
  return fallback;
}

function asNumber(value: unknown, fallback: number): number {
  const parsed = Number(value);
  return Number.isFinite(parsed) ? parsed : fallback;
}

function pickString(source: JsonObject, keys: string[]): string {
  for (const key of keys) {
    const value = source[key];
    if (typeof value === 'string' && value.trim()) return value.trim();
    if (typeof value === 'number') return String(value);
  }
  return '';
}

function pickSectionString(body: JsonObject | undefined, key: string, candidateKeys: string[]): string {
  const direct = body?.[key];
  if (typeof direct === 'string' && direct.trim()) return direct.trim();
  return pickString(pickSection(body, key), candidateKeys);
}

function localizedValue(value: unknown, lang: 'ar' | 'en'): string {
  if (typeof value === 'string') return value;
  if (isObject(value)) {
    const localized = value[lang];
    if (typeof localized === 'string') return localized;
    if (typeof localized === 'number') return String(localized);
  }
  return '';
}

/** Returns the raw list/object stored under `search_engine_optimizations`. */
function getSeoRaw(body: JsonObject | undefined): unknown {
  if (!body) return undefined;
  return body[SECTIONS.SEO];
}

function getSeoListKey(source: JsonObject): string | null {
  for (const key of ['items', 'meta', 'data', 'metas'] as const) {
    if (Array.isArray(source[key])) return key;
  }
  return null;
}

function getSeoRawList(raw: unknown): unknown[] {
  if (Array.isArray(raw)) return raw;
  if (isObject(raw)) {
    const key = getSeoListKey(raw);
    if (key) return raw[key] as unknown[];
    if (typeof raw.name === 'string' || typeof raw.key === 'string') return [raw];
    // Fallback: treat string entries as `name: content` pairs.
    const entries = Object.entries(raw).filter(([, value]) => typeof value === 'string');
    return entries.length > 0
      ? entries.map(([name, value]) => ({ name, content: value }))
      : [];
  }
  return [];
}

function rawMetaId(item: unknown, index: number): string {
  if (isObject(item)) {
    const id = item.id;
    if (typeof id === 'string' || typeof id === 'number') return String(id);
  }
  return String(index);
}

function mapMetaItem(item: unknown, index: number): MetaItem {
  if (!isObject(item)) {
    return { id: String(index), name: '', contentAr: '', contentEn: '' };
  }
  const content = item.content;
  return {
    id: rawMetaId(item, index),
    name:
      pickString(item, ['name', 'key', 'meta_name', 'title']) ||
      (typeof item.name === 'number' ? String(item.name) : ''),
    contentAr:
      localizedValue(content, 'ar') ||
      pickString(item, ['content_ar', 'contentAr', 'value_ar', 'description_ar']) ||
      (typeof content === 'string' ? content : ''),
    contentEn:
      localizedValue(content, 'en') ||
      pickString(item, ['content_en', 'contentEn', 'value_en', 'description_en']) ||
      (typeof content === 'string' ? '' : ''),
  };
}

function parseMetaItems(raw: unknown): MetaItem[] {
  return getSeoRawList(raw).map(mapMetaItem);
}

function buildMetaPayload(dto: CreateMetaItemDto): JsonObject {
  return {
    name: dto.name,
    content: { ar: dto.contentAr, en: dto.contentEn },
  };
}

async function fetchSeoRaw(): Promise<unknown> {
  const body = await apiGet<JsonObject>(WEB_SETTINGS_URL, {
    params: { section_type: SECTIONS.SEO },
  });
  return getSeoRaw(body);
}

async function saveSeoList(list: unknown[]): Promise<void> {
  const fd = new FormData();
  list.forEach((item, index) => {
    if (!isObject(item)) return;
    const content = isObject(item.content) ? item.content : {};
    fd.append(`search_engine_optimizations[${index}][name]`, pickString(item, ['name', 'key']));
    fd.append(
      `search_engine_optimizations[${index}][content][en]`,
      localizedValue(content.en ?? item.content, 'en')
    );
    fd.append(
      `search_engine_optimizations[${index}][content][ar]`,
      localizedValue(content.ar ?? item.content, 'ar')
    );
  });
  fd.append('_method', 'patch');
  await apiPost(WEB_SETTINGS_URL, fd, {
    params: { section_type: SECTIONS.SEO },
    ...MULTIPART,
  });
}

export const generalService = {
  async getGeneralData(): Promise<WebsiteGeneralData> {
    const [packagesBody, googleTagBody, snapPixelBody, seoBody] = await Promise.all([
      apiGet<JsonObject>(WEB_SETTINGS_URL, { params: { section_type: SECTIONS.PACKAGES_PLANS } }),
      apiGet<JsonObject>(WEB_SETTINGS_URL, { params: { section_type: SECTIONS.GOOGLE_TAG } }),
      apiGet<JsonObject>(WEB_SETTINGS_URL, { params: { section_type: SECTIONS.SNAP_PIXEL } }),
      apiGet<JsonObject>(WEB_SETTINGS_URL, { params: { section_type: SECTIONS.SEO } }),
    ]);

    const packages = pickSection(packagesBody, SECTIONS.PACKAGES_PLANS);

    return {
      packages: {
        monthlyPlansEnabled: asBoolean(
          packages.is_monthly_packages_active ??
            packages.is_monthly_plans_active ??
            packages.monthly_packages_active ??
            packages.monthly_plans_enabled,
          false
        ),
        freeTrialEnabled: asBoolean(
          packages.is_trial_enabled ??
            packages.is_free_trial_active ??
            packages.free_trial_enabled ??
            packages.is_free_trial,
          false
        ),
        freeTrialDays: asNumber(
          packages.trial_period_days ??
            packages.free_trial_days ??
            packages.free_trial_period_days ??
            packages.trial_days,
          0
        ),
      },
      googleTagManager: {
        gtmId: pickSectionString(googleTagBody, SECTIONS.GOOGLE_TAG, ['gtm_id', 'gtmId', 'value']),
      },
      snapPixel: {
        eventName: pickSectionString(snapPixelBody, SECTIONS.SNAP_PIXEL, [
          'event_name',
          'eventName',
          'name',
        ]),
        eventId: pickSectionString(snapPixelBody, SECTIONS.SNAP_PIXEL, [
          'event_id',
          'eventId',
          'pixel_id',
          'id',
        ]),
      },
      metaItems: parseMetaItems(getSeoRaw(seoBody)),
    };
  },

  async updatePackages(data: WebsiteGeneralData['packages']): Promise<WebsiteGeneralData['packages']> {
    const fd = new FormData();
    fd.append(
      'packages_plans[is_monthly_packages_active]',
      data.monthlyPlansEnabled ? '1' : '0'
    );
    fd.append('packages_plans[is_trial_enabled]', data.freeTrialEnabled ? '1' : '0');
    fd.append(
      'packages_plans[trial_period_days]',
      data.freeTrialEnabled ? String(data.freeTrialDays) : '0'
    );
    fd.append('_method', 'patch');
    await apiPost(API_ENDPOINTS.WEB_SETTINGS.PACKAGES_PLANS, fd, MULTIPART);
    return { ...data };
  },

  async updateGtm(data: WebsiteGeneralData['googleTagManager']): Promise<WebsiteGeneralData['googleTagManager']> {
    const fd = new FormData();
    fd.append('google_tag[gtm_id]', data.gtmId.trim());
    fd.append('_method', 'patch');
    await apiPost(API_ENDPOINTS.WEB_SETTINGS.GOOGLE_TAG, fd, MULTIPART);
    return { ...data };
  },

  async updateSnapPixel(data: WebsiteGeneralData['snapPixel']): Promise<WebsiteGeneralData['snapPixel']> {
    const fd = new FormData();
    fd.append('snap_pixel[event_name]', data.eventName.trim());
    fd.append('snap_pixel[event_id]', data.eventId.trim());
    fd.append('_method', 'patch');
    await apiPost(API_ENDPOINTS.WEB_SETTINGS.SNAP_PIXEL, fd, MULTIPART);
    return { ...data };
  },

  async addMetaItem(dto: CreateMetaItemDto): Promise<MetaItem> {
    const raw = await fetchSeoRaw();
    const list = getSeoRawList(raw);
    await saveSeoList([...list, buildMetaPayload(dto)]);
    return {
      id: String(Date.now()),
      name: dto.name,
      contentAr: dto.contentAr,
      contentEn: dto.contentEn,
    };
  },

  async deleteMetaItem(id: string): Promise<void> {
    const raw = await fetchSeoRaw();
    const list = getSeoRawList(raw);
    const next = list.filter((item, index) => rawMetaId(item, index) !== id);
    await saveSeoList(next);
  },
};
