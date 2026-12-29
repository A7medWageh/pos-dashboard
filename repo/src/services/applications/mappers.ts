import { resolveStorageUrl } from "@/lib/shared/media";
import { stripHtml } from "@/lib/shared/text";
import type { AppCard, AppItem, UiLang } from "./types";

export function slugValue(item: AppItem): string {
  if (item.slug && typeof item.slug === "object" && "value" in item.slug) {
    return String(item.slug.value || "").trim();
  }
  if (typeof item.slug === "string") return item.slug.trim();
  return "";
}

export function appTitle(item: AppItem, lang: UiLang): string {
  return item.translation?.title?.[lang] ?? item.title;
}

export function appDescription(item: AppItem, lang: UiLang): string {
  return item.translation?.description?.[lang] ?? item.description ?? "";
}

export function appShortDescription(item: AppItem, lang: UiLang): string {
  const tr = item.translation?.short_description ?? item.translation?.short_desck;
  if (tr && typeof tr === "object" && lang in tr) {
    const v = (tr as Record<string, string | undefined>)[lang];
    if (v?.trim()) return v;
  }
  const raw = item.short_desck;
  if (typeof raw === "string" && raw.trim()) return raw;
  return "";
}

export function appContent(item: AppItem, lang: UiLang): string {
  const t = item.translation?.content;
  if (t && typeof t === "object" && lang in t) {
    const v = (t as Record<string, string | undefined>)[lang];
    if (v) return v;
  }
  return item.content ?? "";
}

export function appLabel(item: AppItem, lang: UiLang): string {
  const tr = item.translation?.label;
  if (tr && typeof tr === "object" && lang in tr) {
    const v = (tr as Record<string, string | undefined>)[lang];
    if (v) return v;
  }
  if (item.label) return item.label;
  if (item.slug && typeof item.slug === "object" && "label" in item.slug) {
    return item.slug.label ?? "";
  }
  return "";
}

export function pickAppImage(item: AppItem, publicBaseUrl: string): string {
  return resolveStorageUrl(
    publicBaseUrl,
    item.applications_section_image || item.image,
  );
}

export function isAppActive(item: AppItem): boolean {
  return item.is_active === 1 || item.is_active === true;
}

export function splitApplicationContentParagraphs(text: string): string[] {
  return text
    .split(/\r?\n\r?\n+/)
    .map((p) => p.replace(/\r?\n/g, " ").trim())
    .filter(Boolean);
}

export function toAppCard(
  item: AppItem,
  lang: UiLang,
  publicBaseUrl: string,
): AppCard {
  return {
    id: item.id,
    slug: slugValue(item) || String(item.id),
    title: appTitle(item, lang),
    descriptionPlain: stripHtml(appShortDescription(item, lang)).trim(),
    image: pickAppImage(item, publicBaseUrl),
  };
}
