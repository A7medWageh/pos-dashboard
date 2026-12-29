import { resolveStorageUrl } from "@/lib/shared/media";
import { ABOUT_IMAGE_PLACEHOLDER } from "@/lib/image-placeholder";
import type { UiLang } from "@/services/applications";
import type { TeamMemberItem } from "./types";

export function teamMemberName(item: TeamMemberItem, lang: UiLang): string {
  return item.translation?.name?.[lang] ?? item.name ?? "";
}

export function teamMemberPosition(item: TeamMemberItem, lang: UiLang): string {
  return item.translation?.position?.[lang] ?? item.position ?? "";
}

export function teamMemberBio(item: TeamMemberItem, lang: UiLang): string {
  return item.translation?.bio?.[lang] ?? item.bio ?? "";
}

export function teamMemberPhotoUrl(
  item: TeamMemberItem,
  publicBaseUrl: string,
): string {
  const raw = `${item.photo ?? ""}`.trim();
  if (!raw) return ABOUT_IMAGE_PLACEHOLDER;
  const u = resolveStorageUrl(publicBaseUrl, raw).trim();
  return u || raw || ABOUT_IMAGE_PLACEHOLDER;
}

export function normalizeSocialUrl(raw: string | undefined): string {
  const s = `${raw ?? ""}`.trim();
  if (!s) return "#";
  if (/^https?:\/\//i.test(s)) return s;
  return `https://${s.replace(/^\/+/, "")}`;
}

export function isTeamMemberActive(item: TeamMemberItem): boolean {
  return (
    item.is_active === undefined ||
    item.is_active === true ||
    item.is_active === 1
  );
}
