import { resolveStorageUrl } from "@/lib/shared/media";
import { ABOUT_IMAGE_PLACEHOLDER } from "@/lib/image-placeholder";
import { pickWebSettingLangField } from "./home-header";

export function pickNestedLocalizedField(
  root: Record<string, unknown>,
  key: string,
  lang: string,
): string {
  const direct = root[key];
  if (typeof direct === "string" && direct.trim()) return direct.trim();
  const tr = root.translation;
  if (tr && typeof tr === "object" && !Array.isArray(tr)) {
    const nested = (tr as Record<string, unknown>)[key];
    const fromNested = pickWebSettingLangField(nested, lang);
    if (fromNested) return fromNested;
  }
  return pickWebSettingLangField(direct, lang);
}

export function resolveAboutMediaUrl(
  raw: string | null | undefined,
  publicBaseUrl: string,
): string {
  const v = `${raw ?? ""}`.trim();
  if (!v) return ABOUT_IMAGE_PLACEHOLDER;
  const r = resolveStorageUrl(publicBaseUrl, v).trim();
  return r || v || ABOUT_IMAGE_PLACEHOLDER;
}

export interface AboutPageBannerView {
  id: number | string;
  src: string;
  description: string;
}

function pickBannerDescription(
  item: Record<string, unknown>,
  lang: string,
): string {
  const direct = item.description;
  if (typeof direct === "string" && direct.trim()) return direct.trim();
  const tr = item.translation;
  if (tr && typeof tr === "object" && !Array.isArray(tr)) {
    const nested = (tr as Record<string, unknown>).description;
    return pickWebSettingLangField(nested, lang);
  }
  return "";
}

function parseAboutBannerList(
  raw: unknown,
  publicBaseUrl: string,
  lang: string,
): AboutPageBannerView[] {
  if (!Array.isArray(raw)) return [];
  return raw
    .map((item, index) => {
      if (item == null || typeof item !== "object" || Array.isArray(item)) {
        return null;
      }
      const o = item as Record<string, unknown>;
      const src = bannerItemSrc(o, publicBaseUrl);
      if (!src || src === ABOUT_IMAGE_PLACEHOLDER) return null;
      return {
        id: o.id ?? index,
        src,
        description: pickBannerDescription(o, lang),
      };
    })
    .filter((x): x is AboutPageBannerView => x != null);
}

export function bannerItemSrc(
  item: unknown,
  publicBaseUrl: string,
): string {
  if (item == null) return ABOUT_IMAGE_PLACEHOLDER;
  if (typeof item === "string") {
    return resolveAboutMediaUrl(item, publicBaseUrl);
  }
  if (typeof item !== "object" || Array.isArray(item)) {
    return ABOUT_IMAGE_PLACEHOLDER;
  }
  const o = item as Record<string, unknown>;
  const raw =
    `${o.image ?? o.url ?? o.file ?? o.media ?? o.path ?? o.src ?? ""}`.trim();
  return resolveAboutMediaUrl(raw || null, publicBaseUrl);
}

export function extractAboutPage(
  body: Record<string, unknown> | null | undefined,
  lang: string,
  publicBaseUrl: string,
): {
  heroTitle: string;
  heroDescription: string;
  heroImage: string;
  successTitle: string;
  successDescription: string;
  valuesTitle: string;
  valuesDescription: string;
  smallBannerSrcs: string[];
  smallBanners: AboutPageBannerView[];
} | null {
  const raw = body?.about_page;
  if (!raw || typeof raw !== "object" || Array.isArray(raw)) return null;
  const page = raw as Record<string, unknown>;
  const heroTitle = pickNestedLocalizedField(page, "hero_title", lang);
  const heroDescription = pickNestedLocalizedField(page, "hero_description", lang);
  const successTitle = pickNestedLocalizedField(page, "success_title", lang);
  const successDescription = pickNestedLocalizedField(
    page,
    "success_description",
    lang,
  );
  const valuesTitle = pickNestedLocalizedField(page, "values_title", lang);
  const valuesDescription = pickNestedLocalizedField(
    page,
    "values_description",
    lang,
  );
  const heroImage = resolveAboutMediaUrl(
    typeof page.image === "string" ? page.image : null,
    publicBaseUrl,
  );
  const smallRaw =
    page.about_small_banners ?? page.small_banners ?? page.small_banner;
  const smallBanners = parseAboutBannerList(smallRaw, publicBaseUrl, lang);
  const smallBannerSrcs = smallBanners.map((b) => b.src);
  return {
    heroTitle,
    heroDescription,
    heroImage,
    successTitle,
    successDescription,
    valuesTitle,
    valuesDescription,
    smallBannerSrcs,
    smallBanners,
  };
}

export function extractCeoMessage(
  body: Record<string, unknown> | null | undefined,
  lang: string,
  publicBaseUrl: string,
): {
  name: string;
  position: string;
  message: string;
  image: string;
} | null {
  const raw = body?.ceo_message;
  if (!raw || typeof raw !== "object" || Array.isArray(raw)) return null;
  const ceo = raw as Record<string, unknown>;
  return {
    name: pickNestedLocalizedField(ceo, "name", lang),
    position: pickNestedLocalizedField(ceo, "position", lang),
    message: pickNestedLocalizedField(ceo, "message", lang),
    image: resolveAboutMediaUrl(
      typeof ceo.image === "string" ? ceo.image : null,
      publicBaseUrl,
    ),
  };
}
