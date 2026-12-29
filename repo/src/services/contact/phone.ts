export interface ContactPhoneObject {
  main?: string;
  office?: string;
}

export type ContactPhoneValue = string | ContactPhoneObject;

function trimString(v: unknown): string {
  return typeof v === "string" ? v.trim() : "";
}

/** Parse API phone field — string or `{ main, office }`. */
export function parseContactPhoneParts(
  phone: unknown,
): { main: string; office: string } {
  if (typeof phone === "string") {
    const s = phone.trim();
    return { main: s, office: "" };
  }
  if (phone && typeof phone === "object" && !Array.isArray(phone)) {
    const p = phone as Record<string, unknown>;
    return {
      main: trimString(p.main),
      office: trimString(p.office),
    };
  }
  return { main: "", office: "" };
}

/** Single-line display for contact rows (main · office). */
export function formatContactPhoneDisplay(phone: unknown): string {
  const { main, office } = parseContactPhoneParts(phone);
  return [main, office].filter(Boolean).join(" · ");
}

/** Digits for wa.me (international, no + or leading 0 after 966). */
export function whatsappDigits(raw: string): string {
  let d = raw.replace(/\D/g, "");
  if (!d) return "";
  if (d.startsWith("00966")) d = d.slice(3);
  if (d.startsWith("9660")) d = `966${d.slice(4)}`;
  else if (d.startsWith("05") && d.length >= 10) d = `966${d.slice(1)}`;
  else if (d.startsWith("5") && d.length === 9) d = `966${d}`;
  return d;
}

export function whatsappHref(raw: string): string {
  const digits = whatsappDigits(raw);
  return digits ? `https://wa.me/${digits}` : "";
}

export function whatsappHrefFromContactPhone(phone: unknown): string {
  const { main, office } = parseContactPhoneParts(phone);
  return whatsappHref(main || office);
}
