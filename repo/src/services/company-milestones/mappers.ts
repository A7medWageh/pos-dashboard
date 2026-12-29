import { resolveStorageUrl } from "@/lib/shared/media";
import { ABOUT_IMAGE_PLACEHOLDER } from "@/lib/image-placeholder";
import type { UiLang } from "@/services/applications";
import type { CompanyMilestoneItem } from "./types";

export function milestoneTitle(
  item: CompanyMilestoneItem,
  lang: UiLang,
): string {
  return item.translation?.title?.[lang] ?? item.title ?? "";
}

export function milestoneDescription(
  item: CompanyMilestoneItem,
  lang: UiLang,
): string {
  const raw = item.translation?.description?.[lang] ?? item.description ?? "";
  return raw.replace(/\r\n/g, "\n").trim();
}

export function milestoneImageUrl(
  item: CompanyMilestoneItem,
  publicBaseUrl: string,
): string {
  const raw = `${item.image ?? ""}`.trim();
  if (!raw) return ABOUT_IMAGE_PLACEHOLDER;
  if (/^https?:\/\//i.test(raw)) return raw;
  const u = resolveStorageUrl(publicBaseUrl, raw).trim();
  return u || ABOUT_IMAGE_PLACEHOLDER;
}

export function isMilestoneActive(item: CompanyMilestoneItem): boolean {
  return (
    item.is_active === undefined ||
    item.is_active === true ||
    item.is_active === 1
  );
}
