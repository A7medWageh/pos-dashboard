import type { UiLang } from "../applications/types";
import { resolveStorageUrl } from "@/lib/shared/media";
import type { PartnerApiItem } from "./types";

export interface PartnerCardView {
  id: number;
  name: string;
  logoUrl: string;
  href: string;
}

export function toPartnerCard(
  item: PartnerApiItem,
  lang: UiLang,
  publicBaseUrl: string,
  fallbackLogo: string,
): PartnerCardView {
  const name = item.translation?.name?.[lang] ?? item.name;
  const raw = item.logo?.trim();
  const logoUrl = raw
    ? resolveStorageUrl(publicBaseUrl, raw) || fallbackLogo
    : fallbackLogo;
  return {
    id: item.id,
    name,
    logoUrl,
    href: (item.url && item.url.trim()) || "",
  };
}

export function isHttpUrl(url: string): boolean {
  return /^https?:\/\//i.test(url.trim());
}
