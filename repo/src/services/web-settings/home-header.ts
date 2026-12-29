import type { WebSettingsHomeHeader } from "./types";
import { resolveStorageUrl } from "@/lib/shared/media";

export function pickWebSettingLangField(field: unknown, lang: string): string {
  if (field == null) return "";
  if (typeof field === "string") return field.trim();
  if (typeof field !== "object" || Array.isArray(field)) return "";
  const o = field as Record<string, unknown>;
  const langs = [lang, "ar", "en"].filter(Boolean);
  for (const l of langs) {
    const v = o[String(l)];
    if (typeof v === "string" && v.trim()) return v.trim();
  }
  return "";
}

export function getWebSettingHeader(
  body: Record<string, unknown> | null | undefined,
): WebSettingsHomeHeader | null {
  if (!body) return null;
  const raw = body.header;
  if (!raw || typeof raw !== "object" || Array.isArray(raw)) return null;
  return raw as WebSettingsHomeHeader;
}

export function firstLargeBannerSrc(
  header: WebSettingsHomeHeader | null | undefined,
  publicBaseUrl: string,
  fallbackSrc: string,
): string {
  const list = header?.large_banners;
  if (!Array.isArray(list) || !list.length) return fallbackSrc;
  const b = list[0] as Record<string, unknown>;
  const raw =
    `${b.image ?? b.url ?? b.file ?? b.media ?? b.path ?? ""}`.trim();
  if (!raw) return fallbackSrc;
  const resolved = resolveStorageUrl(publicBaseUrl, raw).trim();
  return resolved || fallbackSrc;
}
