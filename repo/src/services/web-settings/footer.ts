/** روابط خارجية من الـ API (قد تكون domain فقط مثل facebook.com) */
import { parseContactPhoneParts } from "@/services/contact/phone";

export function normalizeOutboundUrl(raw: string | null | undefined): string {
  const s = `${raw ?? ""}`.trim();
  if (!s) return "";
  if (/^https?:\/\//i.test(s)) return s;
  return `https://${s.replace(/^\/+/, "")}`;
}

export function telHref(phone: string): string {
  const digits = phone.replace(/[^\d+]/g, "");
  return digits ? `tel:${digits}` : "";
}

export interface FooterContacts {
  email: string;
  phoneMain: string;
  phoneOffice: string;
  address: string;
}

export interface FooterSocial {
  facebook: string;
  twitter: string;
  instagram: string;
  youtube: string;
}

export function extractFooterContacts(
  body: Record<string, unknown> | null | undefined,
): FooterContacts {
  const empty: FooterContacts = {
    email: "",
    phoneMain: "",
    phoneOffice: "",
    address: "",
  };
  const raw = body?.contacts;
  if (!raw || typeof raw !== "object" || Array.isArray(raw)) return empty;
  const c = raw as Record<string, unknown>;
  const email = typeof c.email === "string" ? c.email.trim() : "";
  const address = typeof c.address === "string" ? c.address.trim() : "";
  const { main, office } = parseContactPhoneParts(c.phone);
  return { email, address, phoneMain: main, phoneOffice: office };
}

export function extractFooterSocial(
  body: Record<string, unknown> | null | undefined,
): FooterSocial {
  const empty: FooterSocial = {
    facebook: "",
    twitter: "",
    instagram: "",
    youtube: "",
  };
  const raw = body?.social;
  if (!raw || typeof raw !== "object" || Array.isArray(raw)) return empty;
  const s = raw as Record<string, unknown>;
  const pick = (key: string) => {
    const v = s[key];
    return typeof v === "string" ? normalizeOutboundUrl(v) : "";
  };
  return {
    facebook: pick("facebook"),
    twitter: pick("twitter"),
    instagram: pick("instagram"),
    youtube: pick("youtube"),
  };
}
