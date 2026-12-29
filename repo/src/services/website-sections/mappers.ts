import type { UiLang } from "@/services/applications";
import type {
  WebsiteSectionItem,
  WebsiteSectionRecord,
  WebsiteSectionTranslationField,
} from "./types";

function pickLangField(
  field: WebsiteSectionTranslationField | null | undefined,
  lang: UiLang,
): string {
  if (!field) return "";
  const v = lang === "en" ? field.en : field.ar;
  return `${v ?? ""}`.trim();
}

export function sectionLocalizedTitle(
  section: WebsiteSectionRecord,
  lang: UiLang,
): string {
  const fromT = pickLangField(section.translation?.title ?? undefined, lang);
  if (fromT) return fromT;
  return `${section.title ?? ""}`.trim();
}

export function sectionLocalizedDescription(
  section: WebsiteSectionRecord,
  lang: UiLang,
): string {
  const fromT = pickLangField(section.translation?.description ?? undefined, lang);
  if (fromT) return fromT;
  return `${section.description ?? ""}`.trim();
}

export function itemLocalizedTitle(item: WebsiteSectionItem, lang: UiLang): string {
  const fromT = pickLangField(item.translation?.title ?? undefined, lang);
  if (fromT) return fromT;
  return `${item.title ?? ""}`.trim();
}

export function itemLocalizedDescription(
  item: WebsiteSectionItem,
  lang: UiLang,
): string {
  const fromT = pickLangField(item.translation?.description ?? undefined, lang);
  if (fromT) return fromT;
  return `${item.description ?? ""}`.trim();
}

/** يطابق أيقونات الـ API مع ترتيب الرسوم في الواجهة (عين / قلب / هدف) */
export function coreValuesIconVisualIndex(icon: string | null | undefined): number {
  const s = `${icon ?? ""}`.toLowerCase();
  if (s.includes("eye")) return 0;
  if (s.includes("heart")) return 1;
  if (s.includes("target")) return 2;
  return 2;
}

const ICON_RINGS = [
  "bg-[rgba(36,58,150,0.10)]",
  "bg-[rgba(101,183,224,0.16)]",
  "bg-[rgba(129,224,139,0.18)]",
] as const;

export function coreValuesIconRing(icon: string | null | undefined): string {
  return ICON_RINGS[coreValuesIconVisualIndex(icon)] ?? ICON_RINGS[2];
}
