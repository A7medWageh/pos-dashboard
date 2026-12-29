import { apiDelete, apiGet, apiPatch, apiPost, apiPut, normalizePage } from '@/services/api/helpers';
import { API_ENDPOINTS } from '@/services/api/endpoints';
import { PaginatedSection } from '@/services/api/types';
import {
  AboutSavePayload,
  BannerSlot,
  CompanyMilestone,
  CoreValuesSection,
  SectionCard,
  TeamMember,
  WebsiteAboutData,
} from '../types/about.types';

type JsonObject = Record<string, unknown>;
type Lang = 'ar' | 'en';

const WEB_SETTINGS_URL = API_ENDPOINTS.WEB_SETTINGS.LIST;
const SECTIONS_URL = API_ENDPOINTS.SECTIONS.LIST;
const MILESTONES_URL = API_ENDPOINTS.MILESTONES.LIST;
const TEAM_MEMBERS_URL = API_ENDPOINTS.TEAM_MEMBERS.LIST;

const SECTION_TYPES = {
  ABOUT_PAGE: 'about_page',
  CEO_MESSAGE: 'ceo_message',
} as const;

const CORE_VALUES_TYPE = 'core_values';
const CORE_VALUES_SLUG = 'core-values';

const MULTIPART = { 'Content-Type': 'multipart/form-data' };

interface LocalizedText {
  ar?: string | null;
  en?: string | null;
}

interface RawBanner {
  id?: number | string;
  image?: string | null;
  url?: string | null;
  description?: unknown;
  translation?: { description?: LocalizedText | null } | null;
}

interface RawWebsiteSectionItem {
  id?: number | string;
  slug?: string | null;
  title?: string | null;
  description?: string | null;
  icon?: string | null;
  order?: number | null;
  translation?: {
    title?: LocalizedText | null;
    description?: LocalizedText | null;
  } | null;
}

interface RawWebsiteSection {
  id: number | string;
  slug?: string | null;
  type?: string | null;
  title?: string | null;
  description?: string | null;
  image?: string | null;
  icon?: string | null;
  translation?: {
    title?: LocalizedText | null;
    description?: LocalizedText | null;
  } | null;
  website_section_items?: RawWebsiteSectionItem[] | null;
}

interface RawMilestone {
  id: number | string;
  slug?: string | null;
  title?: string | null;
  description?: string | null;
  year?: string | number | null;
  order?: number | null;
  image?: string | null;
  is_active?: boolean | number | null;
  translation?: {
    title?: LocalizedText | null;
    description?: LocalizedText | null;
  } | null;
}

interface RawTeamMember {
  id: number | string;
  slug?: string | null;
  name?: string | null;
  position?: string | null;
  bio?: string | null;
  photo?: string | null;
  order?: number | null;
  is_active?: boolean | number | null;
  social_links?: {
    linkedin?: string | null;
    facebook?: string | null;
    twitter?: string | null;
    instagram?: string | null;
  } | null;
  translation?: {
    name?: LocalizedText | null;
    position?: LocalizedText | null;
    bio?: LocalizedText | null;
  } | null;
}

interface SectionResponse {
  website_sections?: PaginatedSection<RawWebsiteSection>;
}

interface MilestonesResponse {
  company_milestones?: PaginatedSection<RawMilestone>;
}

interface TeamMembersResponse {
  team_members?: PaginatedSection<RawTeamMember>;
}

function isObject(value: unknown): value is JsonObject {
  return value != null && typeof value === 'object' && !Array.isArray(value);
}

function text(value: unknown): string {
  if (typeof value === 'string') return value.trim();
  if (typeof value === 'number') return String(value);
  return '';
}

function pickLocalized(value: unknown, lang: Lang): string {
  if (isObject(value)) {
    return text(value[lang]);
  }
  return '';
}

/** Direct fields on web-settings rows hold the Arabic value; translations hold both. */
function fieldAr(root: JsonObject, key: string): string {
  const direct = text(root[key]);
  if (direct) return direct;
  const translation = root.translation;
  if (isObject(translation)) {
    const nested = translation[key];
    const localized = pickLocalized(nested, 'ar');
    if (localized) return localized;
    if (typeof nested === 'string') return nested.trim();
  }
  return '';
}

function fieldEn(root: JsonObject, key: string): string {
  const translation = root.translation;
  if (isObject(translation)) {
    const localized = pickLocalized(translation[key], 'en');
    if (localized) return localized;
  }
  const direct = root[key];
  if (isObject(direct)) return pickLocalized(direct, 'en');
  return '';
}

function sectionAr(
  section: RawWebsiteSectionItem | RawWebsiteSection,
  key: 'title' | 'description'
): string {
  const translation = section.translation;
  if (translation) {
    const localized = pickLocalized(translation[key], 'ar');
    if (localized) return localized;
  }
  return text(section[key]);
}

function sectionEn(
  section: RawWebsiteSectionItem | RawWebsiteSection,
  key: 'title' | 'description'
): string {
  const translation = section.translation;
  if (translation) {
    return pickLocalized(translation[key], 'en');
  }
  return '';
}

function isActive(value: boolean | number | null | undefined): boolean {
  return value === undefined || value === null || value === true || value === 1;
}

function mapBanner(banner: RawBanner): BannerSlot {
  const image = text(banner.url) || text(banner.image);
  return {
    ...(banner.id !== undefined ? { id: Number(banner.id) } : {}),
    ...(image ? { image } : {}),
    descAr: pickLocalized(banner.translation?.description, 'ar') || text(banner.description),
    descEn:
      pickLocalized(banner.translation?.description, 'en') ||
      (isObject(banner.description) ? pickLocalized(banner.description, 'en') : ''),
  };
}

function mapBannerList(list: RawBanner[] | undefined): BannerSlot[] {
  return (list ?? []).map(mapBanner);
}

function emptyBanner(): BannerSlot {
  return { descAr: '', descEn: '' };
}

function padBanners(list: BannerSlot[], min: number): BannerSlot[] {
  const next = [...list];
  while (next.length < min) next.push(emptyBanner());
  return next;
}

function mapCard(item: RawWebsiteSectionItem, fallbackOrder: number): SectionCard {
  return {
    ...(item.id !== undefined ? { id: Number(item.id) } : {}),
    ...(text(item.slug) ? { slug: text(item.slug) } : {}),
    titleAr: sectionAr(item, 'title'),
    titleEn: sectionEn(item, 'title'),
    descriptionAr: sectionAr(item, 'description'),
    descriptionEn: sectionEn(item, 'description'),
    iconKey: text(item.icon),
    order: Number(item.order) || fallbackOrder,
  };
}

function emptyCoreValues(): CoreValuesSection {
  return {
    slug: CORE_VALUES_SLUG,
    titleAr: '',
    titleEn: '',
    descriptionAr: '',
    descriptionEn: '',
    cards: [{ titleAr: '', titleEn: '', descriptionAr: '', descriptionEn: '', iconKey: '', order: 1 }],
  };
}

function mapCoreValues(section: RawWebsiteSection): CoreValuesSection {
  const items = [...(section.website_section_items ?? [])].sort(
    (a, b) => (Number(a.order) || 0) - (Number(b.order) || 0)
  );
  const cards = items.map((item, index) => mapCard(item, index + 1));
  return {
    ...(section.id !== undefined ? { id: Number(section.id) } : {}),
    slug: text(section.slug) || CORE_VALUES_SLUG,
    titleAr: sectionAr(section, 'title'),
    titleEn: sectionEn(section, 'title'),
    descriptionAr: sectionAr(section, 'description'),
    descriptionEn: sectionEn(section, 'description'),
    cards: cards.length ? cards : emptyCoreValues().cards,
  };
}

function mapMilestone(row: RawMilestone): CompanyMilestone {
  const translation = row.translation;
  return {
    id: String(row.id),
    slug: text(row.slug),
    ...(row.image ? { image: row.image } : {}),
    titleAr: pickLocalized(translation?.title, 'ar') || text(row.title),
    titleEn: pickLocalized(translation?.title, 'en'),
    descriptionAr: pickLocalized(translation?.description, 'ar') || text(row.description),
    descriptionEn: pickLocalized(translation?.description, 'en'),
    year: text(row.year),
    order: row.order ?? 0,
    showOnWebsite: isActive(row.is_active),
  };
}

function mapTeamMember(row: RawTeamMember): TeamMember {
  const translation = row.translation;
  const social = row.social_links;
  return {
    id: String(row.id),
    slug: text(row.slug),
    ...(row.photo ? { image: row.photo } : {}),
    titleAr: pickLocalized(translation?.name, 'ar') || text(row.name),
    titleEn: pickLocalized(translation?.name, 'en'),
    roleAr: pickLocalized(translation?.position, 'ar') || text(row.position),
    roleEn: pickLocalized(translation?.position, 'en'),
    bioAr: pickLocalized(translation?.bio, 'ar') || text(row.bio),
    bioEn: pickLocalized(translation?.bio, 'en'),
    ...(text(social?.linkedin) ? { linkedinUrl: text(social?.linkedin) } : {}),
    ...(text(social?.facebook) ? { facebookUrl: text(social?.facebook) } : {}),
    ...(text(social?.twitter) ? { twitterUrl: text(social?.twitter) } : {}),
    ...(text(social?.instagram) ? { instagramUrl: text(social?.instagram) } : {}),
    order: row.order ?? 0,
    showOnWebsite: isActive(row.is_active),
  };
}

export function emptyAboutData(): WebsiteAboutData {
  return {
    titleAr: '',
    titleEn: '',
    mainDescriptionAr: '',
    mainDescriptionEn: '',
    successTitleAr: '',
    successTitleEn: '',
    successDescriptionAr: '',
    successDescriptionEn: '',
    valuesAr: '',
    valuesEn: '',
    valuesDescriptionAr: '',
    valuesDescriptionEn: '',
    smallBanners: [emptyBanner(), emptyBanner()],
    mediumBanners: [emptyBanner()],
    largeBanners: [emptyBanner()],
    coreValues: emptyCoreValues(),
    ceoNameAr: '',
    ceoNameEn: '',
    ceoTitleAr: '',
    ceoTitleEn: '',
    ceoMessageAr: '',
    ceoMessageEn: '',
    milestones: [],
    teamMembers: [],
  };
}

export function appendBanners(form: FormData, key: string, list: BannerSlot[]): void {
  let index = 0;
  for (const banner of list) {
    if (banner.id == null) {
      if (!banner.file) continue;
      form.append(`${key}[${index}][file]`, banner.file);
      form.append(`${key}[${index}][description][ar]`, banner.descAr);
      form.append(`${key}[${index}][description][en]`, banner.descEn);
      index += 1;
      continue;
    }
    form.append(`${key}[${index}][id]`, String(banner.id));
    if (banner.file) form.append(`${key}[${index}][file]`, banner.file);
    form.append(`${key}[${index}][description][ar]`, banner.descAr);
    form.append(`${key}[${index}][description][en]`, banner.descEn);
    index += 1;
  }
}

export const aboutService = {
  async getAboutData(): Promise<WebsiteAboutData> {
    const [aboutBody, ceoBody, sectionsBody, milestonesBody, teamBody] = await Promise.all([
      apiGet<JsonObject>(WEB_SETTINGS_URL, {
        params: { section_type: SECTION_TYPES.ABOUT_PAGE },
      }),
      apiGet<JsonObject>(WEB_SETTINGS_URL, {
        params: { section_type: SECTION_TYPES.CEO_MESSAGE },
      }),
      apiGet<SectionResponse>(SECTIONS_URL, {
        params: { 'section_type[0]': CORE_VALUES_TYPE },
      }),
      apiGet<MilestonesResponse>(MILESTONES_URL, {
        params: { page: 1, per_page: 50 },
      }),
      apiGet<TeamMembersResponse>(TEAM_MEMBERS_URL, {
        params: { page: 1, per_page: 100 },
      }),
    ]);

    const data = emptyAboutData();

    const aboutPage = aboutBody[SECTION_TYPES.ABOUT_PAGE];
    if (isObject(aboutPage)) {
      const page = aboutPage;
      data.titleAr = fieldAr(page, 'hero_title');
      data.titleEn = fieldEn(page, 'hero_title');
      data.mainDescriptionAr = fieldAr(page, 'hero_description');
      data.mainDescriptionEn = fieldEn(page, 'hero_description');
      data.successTitleAr = fieldAr(page, 'success_title');
      data.successTitleEn = fieldEn(page, 'success_title');
      data.successDescriptionAr = fieldAr(page, 'success_description');
      data.successDescriptionEn = fieldEn(page, 'success_description');
      data.valuesAr = fieldAr(page, 'values_title');
      data.valuesEn = fieldEn(page, 'values_title');
      data.valuesDescriptionAr = fieldAr(page, 'values_description');
      data.valuesDescriptionEn = fieldEn(page, 'values_description');
      const cover = text(page.image);
      if (cover) data.coverImage = cover;

      const small = (page.about_small_banners ?? page.small_banners) as RawBanner[] | undefined;
      const medium = (page.about_medium_banners ?? page.medium_banners) as RawBanner[] | undefined;
      const large = (page.about_large_banners ?? page.large_banners) as RawBanner[] | undefined;
      data.smallBanners = padBanners(mapBannerList(small), 2);
      data.mediumBanners = padBanners(mapBannerList(medium), 1);
      data.largeBanners = padBanners(mapBannerList(large), 1);
    }

    const ceo = ceoBody[SECTION_TYPES.CEO_MESSAGE];
    if (isObject(ceo)) {
      const message = ceo;
      data.ceoNameAr = fieldAr(message, 'name');
      data.ceoNameEn = fieldEn(message, 'name');
      data.ceoTitleAr = fieldAr(message, 'position');
      data.ceoTitleEn = fieldEn(message, 'position');
      data.ceoMessageAr = fieldAr(message, 'message');
      data.ceoMessageEn = fieldEn(message, 'message');
      const ceoImage = text(message.image);
      if (ceoImage) data.ceoImage = ceoImage;
    }

    const sections = normalizePage(sectionsBody.website_sections);
    const coreValues =
      sections.items.find(
        (section) => text(section.type) === CORE_VALUES_TYPE || text(section.slug) === CORE_VALUES_SLUG
      ) ?? sections.items[0];
    if (coreValues) data.coreValues = mapCoreValues(coreValues);

    data.milestones = normalizePage(milestonesBody.company_milestones).items.map(mapMilestone);
    data.teamMembers = normalizePage(teamBody.team_members).items.map(mapTeamMember);

    return data;
  },

  /** Mirrors the live save: about-us form, CEO section, then core-values section. */
  async saveAll(payload: AboutSavePayload): Promise<void> {
    const { about } = payload;

    const aboutForm = new FormData();
    aboutForm.append('_method', 'PUT');
    aboutForm.append('about_page[hero_title][ar]', about.titleAr);
    aboutForm.append('about_page[hero_title][en]', about.titleEn);
    aboutForm.append('about_page[hero_description][ar]', about.mainDescriptionAr);
    aboutForm.append('about_page[hero_description][en]', about.mainDescriptionEn);
    aboutForm.append('about_page[success_title][ar]', about.successTitleAr);
    aboutForm.append('about_page[success_title][en]', about.successTitleEn);
    aboutForm.append('about_page[success_description][ar]', about.successDescriptionAr);
    aboutForm.append('about_page[success_description][en]', about.successDescriptionEn);
    aboutForm.append('about_page[values_title][ar]', about.valuesAr);
    aboutForm.append('about_page[values_title][en]', about.valuesEn);
    aboutForm.append('about_page[values_description][ar]', about.valuesDescriptionAr);
    aboutForm.append('about_page[values_description][en]', about.valuesDescriptionEn);
    payload.deletedBannerIds.forEach((id, index) => {
      aboutForm.append(`deleted_media_ids[${index}]`, String(id));
    });
    appendBanners(aboutForm, 'about_small_banners', about.smallBanners);
    appendBanners(aboutForm, 'about_medium_banners', about.mediumBanners);
    appendBanners(aboutForm, 'about_large_banners', about.largeBanners);
    if (payload.coverFile) aboutForm.append('image', payload.coverFile);
    else if (payload.coverRemoved) aboutForm.append('remove_image', '1');

    await apiPost(API_ENDPOINTS.WEB_SETTINGS.ABOUT_US, aboutForm, { headers: MULTIPART });

    const ceoForm = new FormData();
    ceoForm.append('_method', 'patch');
    ceoForm.append('ceo_message[name][ar]', about.ceoNameAr);
    ceoForm.append('ceo_message[name][en]', about.ceoNameEn);
    ceoForm.append('ceo_message[position][ar]', about.ceoTitleAr);
    ceoForm.append('ceo_message[position][en]', about.ceoTitleEn);
    ceoForm.append('ceo_message[message][ar]', about.ceoMessageAr);
    ceoForm.append('ceo_message[message][en]', about.ceoMessageEn);
    if (payload.ceoFile) ceoForm.append('image', payload.ceoFile);
    else if (payload.ceoRemoved) ceoForm.append('remove_image', '1');

    await apiPost(WEB_SETTINGS_URL, ceoForm, {
      params: { section_type: SECTION_TYPES.CEO_MESSAGE },
      headers: MULTIPART,
    });

    const section = about.coreValues;
    const body = {
      type: CORE_VALUES_TYPE,
      slug: section.slug || CORE_VALUES_SLUG,
      title: { ar: section.titleAr, en: section.titleEn },
      description: { ar: section.descriptionAr, en: section.descriptionEn },
      website_section_items: section.cards
        .filter((card) => card.titleAr || card.titleEn || card.iconKey)
        .map((card, index) => ({
          ...(card.id != null ? { id: card.id } : {}),
          ...(card.slug ? { slug: card.slug } : {}),
          title: { ar: card.titleAr, en: card.titleEn },
          description: { ar: card.descriptionAr, en: card.descriptionEn },
          icon: card.iconKey,
          order: card.order ?? index + 1,
        })),
    };

    if (section.id != null) {
      await apiPatch(API_ENDPOINTS.SECTIONS.DETAIL(section.id), body, {
        headers: { 'Content-Type': 'application/json' },
      });
    } else {
      await apiPost(SECTIONS_URL, body, { headers: { 'Content-Type': 'application/json' } });
    }
  },

  async addMilestone(dto: Omit<CompanyMilestone, 'id'>, image: File | null): Promise<void> {
    const form = buildMilestoneForm(dto);
    if (image) form.append('image', image);
    await apiPost(MILESTONES_URL, form, { headers: MULTIPART });
  },

  async updateMilestone(dto: CompanyMilestone, image: File | null): Promise<void> {
    const form = buildMilestoneForm(dto);
    form.append('_method', 'patch');
    if (image) form.append('image', image);
    await apiPost(API_ENDPOINTS.MILESTONES.DETAIL(dto.slug), form, { headers: MULTIPART });
  },

  async deleteMilestone(slug: string): Promise<void> {
    await apiDelete(API_ENDPOINTS.MILESTONES.DETAIL(slug));
  },

  async addTeamMember(dto: Omit<TeamMember, 'id'>, image: File | null): Promise<void> {
    const form = buildTeamForm(dto);
    if (image) form.append('photo', image);
    await apiPost(TEAM_MEMBERS_URL, form, { headers: MULTIPART });
  },

  async updateTeamMember(dto: TeamMember, image: File | null): Promise<void> {
    const form = buildTeamForm(dto);
    if (image) form.append('photo', image);
    await apiPut(API_ENDPOINTS.TEAM_MEMBERS.DETAIL(dto.slug), form, { headers: MULTIPART });
  },

  async deleteTeamMember(slug: string): Promise<void> {
    await apiDelete(API_ENDPOINTS.TEAM_MEMBERS.DETAIL(slug));
  },
};

function buildMilestoneForm(dto: Omit<CompanyMilestone, 'id'>): FormData {
  const form = new FormData();
  form.append('slug', dto.slug.trim());
  form.append('title[ar]', dto.titleAr.trim());
  form.append('title[en]', dto.titleEn.trim());
  form.append('description[ar]', (dto.descriptionAr || '').trim());
  form.append('description[en]', (dto.descriptionEn || '').trim());
  form.append('year', String(dto.year || ''));
  form.append('order', String(dto.order));
  form.append('is_active', String(dto.showOnWebsite));
  return form;
}

function buildTeamForm(dto: Omit<TeamMember, 'id'>): FormData {
  const form = new FormData();
  form.append('slug', dto.slug.trim());
  form.append('name[ar]', dto.titleAr.trim());
  form.append('name[en]', dto.titleEn.trim());
  form.append('position[ar]', (dto.roleAr || '').trim());
  form.append('position[en]', (dto.roleEn || '').trim());
  form.append('bio[ar]', (dto.bioAr || '').trim());
  form.append('bio[en]', (dto.bioEn || '').trim());
  form.append('social_links[linkedin]', (dto.linkedinUrl || '').trim());
  form.append('social_links[facebook]', (dto.facebookUrl || '').trim());
  form.append('social_links[twitter]', (dto.twitterUrl || '').trim());
  form.append('social_links[instagram]', (dto.instagramUrl || '').trim());
  form.append('order', String(dto.order));
  form.append('is_active', String(dto.showOnWebsite));
  return form;
}
