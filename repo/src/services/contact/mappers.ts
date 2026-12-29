import type { UiLang } from "../applications/types";
import type { ContactsBlock } from "./types";
import { formatContactPhoneDisplay } from "./phone";

function trimString(v: unknown): string {
  return typeof v === "string" ? v.trim() : "";
}

export function contactAddressText(
  c: ContactsBlock | null | undefined,
  lang: UiLang,
): string {
  if (!c) return "";
  const t = c.translation?.address;
  if (t && typeof t === "object" && lang in t) {
    return (t as Record<string, string>)[lang] || c.address || "";
  }
  return c.address || "";
}

export function contactMapEmbedUrl(c: ContactsBlock | null | undefined): string {
  const latStr = c?.location?.lat;
  const lonStr = c?.location?.long;
  const fallback =
    "https://www.openstreetmap.org/export/embed.html?bbox=39.12,21.47,39.22,21.53&layer=mapnik&marker=21.5,39.17";
  if (!latStr || !lonStr) return fallback;
  const lat = parseFloat(String(latStr));
  const lon = parseFloat(String(lonStr));
  if (Number.isNaN(lat) || Number.isNaN(lon)) return fallback;
  const d = 0.02;
  return `https://www.openstreetmap.org/export/embed.html?bbox=${lon - d},${lat - d},${lon + d},${lat + d}&layer=mapnik&marker=${lat},${lon}`;
}

export type ContactRowKind = "pin" | "phone" | "mail" | "clock";

export interface ContactRow {
  kind: ContactRowKind;
  title: string;
  value: string;
}

export function buildContactRows(
  c: ContactsBlock | null | undefined,
  lang: UiLang,
): ContactRow[] {
  const rows: ContactRow[] = [];
  if (!c) return rows;

  const addr = contactAddressText(c, lang);
  if (addr) rows.push({ kind: "pin", title: "العنوان", value: addr });

  const phoneDisplay = formatContactPhoneDisplay(c.phone);
  if (phoneDisplay) {
    rows.push({ kind: "phone", title: "اتصل بنا", value: phoneDisplay });
  } else if (
    c.phone != null &&
    typeof c.phone === "object" &&
    !Array.isArray(c.phone)
  ) {
    console.warn(
      "[buildContactRows] contacts.phone has unexpected shape:",
      c.phone,
    );
  }

  const email = trimString(c.email);
  if (email) rows.push({ kind: "mail", title: "البريد الإلكتروني", value: email });
  return rows;
}
