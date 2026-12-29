import { resolveStorageUrl } from "@/lib/shared/media";
import type { UiLang } from "../applications/types";
import type { AdvantageCard, AdvantageItem } from "./types";

const FALLBACK_ICONIFY = ["heroicons:sparkles", "heroicons:shield-check"] as const;

function isLikelyImageSource(s: string): boolean {
  if (/^https?:\/\//i.test(s)) return true;
  if (s.includes("/")) return true;
  if (/\.(svg|png|jpe?g|gif|webp)(\?.*)?$/i.test(s)) return true;
  return false;
}

const ICON_COLLECTIONS = [
  "mdi",
  "heroicons",
  "lucide",
  "tabler",
  "ph",
  "ri",
  "material-symbols",
  "fa6-solid",
  "fa-solid",
] as const;

/**
 * يحوّل قيمة الـ API إلى معرّف Iconify (مثال: i-mdi-rocket → mdi:rocket).
 * يدعم: mdi:rocket | i-mdi-rocket | mdi-rocket | rocket
 */
export function normalizeAdvantageIconifyId(raw: string): string {
  const s = raw.trim();
  if (!s) return "";

  if (s.includes(":")) return s;

  const nuxtIcon = /^i-([a-z0-9][a-z0-9-]*)-(.+)$/i.exec(s);
  if (nuxtIcon) {
    return `${nuxtIcon[1]}:${nuxtIcon[2]}`;
  }

  const lower = s.toLowerCase();
  for (const col of ICON_COLLECTIONS) {
    const prefix = `${col}-`;
    if (lower.startsWith(prefix)) {
      return `${col}:${s.slice(prefix.length)}`;
    }
  }

  if (!s.includes("-")) {
    return `mdi:${s}`;
  }

  return `heroicons:${s.replace(/^heroicons-/i, "")}`;
}

function toIconifyName(raw: string): string {
  return normalizeAdvantageIconifyId(raw);
}

export function resolveAdvantageIcon(
  raw: string | null | undefined,
  index: number,
  publicBaseUrl: string,
): { icon: string; iconKind: "iconify" | "image" } {
  const fallback = FALLBACK_ICONIFY[index % FALLBACK_ICONIFY.length];
  if (!raw?.trim()) {
    return { icon: fallback, iconKind: "iconify" };
  }
  const s = raw.trim();

  if (isLikelyImageSource(s)) {
    if (/^https?:\/\//i.test(s)) {
      return { icon: s, iconKind: "image" };
    }
    const resolved = resolveStorageUrl(publicBaseUrl, s);
    return { icon: resolved || s, iconKind: "image" };
  }

  return { icon: toIconifyName(s), iconKind: "iconify" };
}

export function advantageTitle(a: AdvantageItem, lang: UiLang): string {
  return a.translation?.title?.[lang] ?? a.title;
}

export function advantageDescription(a: AdvantageItem, lang: UiLang): string {
  return a.translation?.description?.[lang] ?? a.description;
}

export function toAdvantageCard(
  a: AdvantageItem,
  index: number,
  lang: UiLang,
  publicBaseUrl: string,
): AdvantageCard {
  const pts = a.points?.filter(Boolean) ?? [];
  const { icon, iconKind } = resolveAdvantageIcon(a.icon, index, publicBaseUrl);
  return {
    id: a.id,
    slug: a.slug,
    title: advantageTitle(a, lang),
    description: advantageDescription(a, lang),
    icon,
    iconKind,
    list: pts,
  };
}
