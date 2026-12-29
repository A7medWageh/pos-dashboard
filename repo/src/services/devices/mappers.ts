import { resolveStorageUrl } from "@/lib/shared/media";
import { stripHtml } from "@/lib/shared/text";
import type { UiLang } from "../applications/types";
import type { DeviceItem, DeviceListRow, DeviceLocalizedString } from "./types";

function pickLocalizedString(
  value: DeviceLocalizedString,
  lang: UiLang,
): string {
  if (value == null) return "";
  if (typeof value === "string") return value;
  return value[lang] ?? value.ar ?? value.en ?? "";
}

export function deviceTitle(item: DeviceItem, lang: UiLang): string {
  return item.translation?.title?.[lang] ?? item.title;
}

export function deviceLabel(item: DeviceItem, lang: UiLang): string {
  return item.translation?.label?.[lang] ?? `${item.label ?? ""}`.trim();
}

export function deviceShortDescription(
  item: DeviceItem,
  lang: UiLang,
): string {
  const fromTr = item.translation?.short_description?.[lang];
  if (fromTr != null && `${fromTr}`.trim()) return `${fromTr}`.trim();
  const fromField = pickLocalizedString(item.short_description, lang);
  if (fromField.trim()) return fromField.trim();
  return "";
}

export function deviceDescription(item: DeviceItem, lang: UiLang): string {
  const fromTr = item.translation?.description?.[lang];
  if (fromTr != null && `${fromTr}`.trim()) return `${fromTr}`.trim();
  return pickLocalizedString(item.description, lang);
}

export function deviceContent(item: DeviceItem, lang: UiLang): string {
  const fromTr = item.translation?.content?.[lang];
  if (fromTr != null && `${fromTr}`.trim()) return `${fromTr}`.trim();
  return pickLocalizedString(item.content, lang);
}

function resolveImage(
  raw: string | null | undefined,
  publicBaseUrl: string,
): string {
  if (!raw?.trim()) return "";
  const s = raw.trim();
  if (/^https?:\/\//i.test(s)) return s;
  return resolveStorageUrl(publicBaseUrl, s) || s;
}

export function pickDeviceImage(
  item: DeviceItem,
  publicBaseUrl: string,
): string {
  return resolveImage(item.device_image, publicBaseUrl);
}

export function isDeviceActive(item: DeviceItem): boolean {
  return (
    item.is_active === undefined ||
    item.is_active === true ||
    item.is_active === 1
  );
}

export function toDeviceListRow(
  item: DeviceItem,
  lang: UiLang,
  publicBaseUrl: string,
): DeviceListRow {
  const shortRaw = stripHtml(deviceShortDescription(item, lang)).trim();
  const descPlain = stripHtml(deviceDescription(item, lang)).trim();
  return {
    slug:
      String(item.slug ?? "").trim() ||
      (item.id != null ? String(item.id) : "device"),
    name: deviceTitle(item, lang),
    image: pickDeviceImage(item, publicBaseUrl),
    shortDesc: shortRaw,
    desc: descPlain,
    label: deviceLabel(item, lang),
  };
}
