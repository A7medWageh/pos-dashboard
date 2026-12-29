import { resolveStorageUrl } from "@/lib/shared/media";
import { stripHtml } from "@/lib/shared/text";
import type { UiLang } from "../applications/types";
import type { AreaOfWorkCard, AreaOfWorkItem } from "./types";

function stableIdFromSlug(slug: string): number {
  let h = 0;
  for (let i = 0; i < slug.length; i++) {
    h = (Math.imul(31, h) + slug.charCodeAt(i)) | 0;
  }
  return Math.abs(h) || 1;
}

export function areaTitle(item: AreaOfWorkItem, lang: UiLang): string {
  return item.translation?.title?.[lang] ?? item.title;
}

export function areaDescription(item: AreaOfWorkItem, lang: UiLang): string {
  return item.translation?.description?.[lang] ?? item.description ?? "";
}

export function areaShortDescription(
  item: AreaOfWorkItem,
  lang: UiLang,
): string {
  const tr =
    item.translation?.short_desck ?? item.translation?.short_description;
  if (tr && typeof tr === "object" && lang in tr) {
    const v = (tr as Record<string, string | undefined>)[lang];
    if (v?.trim()) return v;
  }
  const raw = item.short_desck ?? item.short_description;
  if (typeof raw === "string" && raw.trim()) return raw;
  return "";
}

export function areaContent(item: AreaOfWorkItem, lang: UiLang): string {
  const t = item.translation?.content;
  if (t && typeof t === "object" && lang in t) {
    const v = (t as Record<string, string | undefined>)[lang];
    if (v) return v;
  }
  return item.content ?? "";
}

function resolveOneImage(
  raw: string | null | undefined,
  publicBaseUrl: string,
): string {
  if (!raw?.trim()) return "";
  const s = raw.trim();
  if (/^https?:\/\//i.test(s)) return s;
  return resolveStorageUrl(publicBaseUrl, s) || s;
}

export function pickAreaCardImage(
  item: AreaOfWorkItem,
  publicBaseUrl: string,
): string {
  const first = item.images?.find((x) => x?.trim());
  if (first) return resolveOneImage(first, publicBaseUrl);
  return resolveOneImage(item.image, publicBaseUrl);
}

export function pickAreaDetailImage(
  item: AreaOfWorkItem,
  publicBaseUrl: string,
): string {
  const list = item.images?.filter((x) => x?.trim()) ?? [];
  if (list.length >= 2) return resolveOneImage(list[1], publicBaseUrl);
  if (list.length === 1) return resolveOneImage(list[0], publicBaseUrl);
  return resolveOneImage(item.image, publicBaseUrl);
}

export function isAreaActive(item: AreaOfWorkItem): boolean {
  return (
    item.is_active === undefined ||
    item.is_active === true ||
    item.is_active === 1
  );
}

export function toAreaCard(
  item: AreaOfWorkItem,
  lang: UiLang,
  publicBaseUrl: string,
): AreaOfWorkCard {
  const id = item.id ?? stableIdFromSlug(item.slug);
  return {
    id,
    slug: item.slug.trim(),
    title: areaTitle(item, lang),
    descriptionPlain: stripHtml(areaShortDescription(item, lang)).trim(),
    image: pickAreaCardImage(item, publicBaseUrl),
  };
}
