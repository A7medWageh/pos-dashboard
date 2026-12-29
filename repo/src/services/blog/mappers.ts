import { resolveStorageUrl } from "@/lib/shared/media";
import { stripHtml } from "@/lib/shared/text";
import type { UiLang } from "../applications/types";
import type { BlogCard, BlogItem } from "./types";

function stableIdFromSlug(slug: string): number {
  let h = 0;
  for (let i = 0; i < slug.length; i++) {
    h = (Math.imul(31, h) + slug.charCodeAt(i)) | 0;
  }
  return Math.abs(h) || 1;
}

export function blogTitle(item: BlogItem, lang: UiLang): string {
  return item.translation?.title?.[lang] ?? item.title;
}

export function blogShortDescription(item: BlogItem, lang: UiLang): string {
  const tr = item.translation?.short_description;
  if (tr && typeof tr === "object" && lang in tr) {
    const v = (tr as Record<string, string | undefined>)[lang];
    if (v?.trim()) return v;
  }
  const raw = item.short_description;
  if (typeof raw === "string" && raw.trim()) return raw;
  return "";
}

export function blogDescriptionRaw(item: BlogItem, lang: UiLang): string {
  const t = item.translation?.description;
  if (t && typeof t === "object" && lang in t) {
    const v = (t as Record<string, string | undefined>)[lang];
    if (v?.trim()) return v;
  }
  return item.description ?? "";
}

export function blogContent(item: BlogItem, lang: UiLang): string {
  const t = item.translation?.content;
  if (t && typeof t === "object" && lang in t) {
    const v = (t as Record<string, string | undefined>)[lang];
    if (v) return v;
  }
  return item.content ?? "";
}

export function pickBlogImage(item: BlogItem, publicBaseUrl: string): string {
  const s = item.image?.trim();
  if (!s) return "";
  if (/^https?:\/\//i.test(s)) return s;
  return resolveStorageUrl(publicBaseUrl, s) || s;
}

export function formatBlogDate(
  iso: string | undefined,
  lang: UiLang,
): string {
  if (!iso) return "";
  try {
    const d = new Date(iso);
    if (Number.isNaN(d.getTime())) return "";
    return d.toLocaleDateString(lang === "ar" ? "ar-SA" : "en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  } catch {
    return "";
  }
}

export function toBlogCard(
  item: BlogItem,
  lang: UiLang,
  publicBaseUrl: string,
): BlogCard {
  return {
    id: stableIdFromSlug(item.slug),
    slug: item.slug.trim(),
    title: blogTitle(item, lang),
    descriptionPlain: stripHtml(blogShortDescription(item, lang)).trim(),
    image: pickBlogImage(item, publicBaseUrl),
    dateLabel: formatBlogDate(item.created_at, lang),
  };
}
