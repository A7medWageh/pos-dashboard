import { stripUnicodeNumbers } from "@/lib/shared/text";

export function normalizeRegisterPhone(raw: string): string {
  const trimmed = raw.trim();
  const digits = trimmed.replace(/\D/g, "");
  if (!digits) return trimmed;

  let local = digits;
  if (local.startsWith("00966")) local = local.slice(5);
  else if (local.startsWith("966")) local = local.slice(3);
  if (local.startsWith("5")) local = `0${local}`;
  if (!local.startsWith("0")) local = `0${local}`;

  return `+966${local}`;
}

export function slugFromCompanyName(name: string): string {
  const trimmed = name.trim();
  if (!trimmed) return "tenant";

  let out = "";
  for (const ch of trimmed) {
    const code = ch.codePointAt(0) ?? 0;
    const isLat = /^[a-zA-Z0-9_.-]$/.test(ch);
    const isAr = code >= 0x0600 && code <= 0x06ff;
    const isSpace = /\s/.test(ch);
    if (isLat || isAr) out += ch;
    else if (isSpace) out += "-";
    else out += "";
  }

  out = out
    .replace(/\s+/g, "-")
    .replace(/-{2,}/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 128);
  return out || "tenant";
}

export function sanitizeStoreNameInput(raw: string): string {
  return `${raw ?? ""}`.replace(/\s/g, "").replace(/[\u0600-\u06FF]/g, "");
}

export function sanitizePersonNameInput(raw: string): string {
  return stripUnicodeNumbers(`${raw ?? ""}`);
}

export function normalizeTenantUsernameInput(raw: string): string {
  return `${raw ?? ""}`.trim().slice(0, 64);
}

export function tenantUsernameFromNames(
  firstName: string,
  lastName: string,
): string {
  const raw = `${firstName} ${lastName}`.trim().replace(/\s+/g, "_");
  if (!raw) return `user_${Math.random().toString(36).slice(2, 10)}`;

  let out = "";
  for (const ch of raw) {
    const code = ch.codePointAt(0) ?? 0;
    if (/^[a-zA-Z0-9_.-]$/.test(ch)) out += ch;
    else if (code >= 0x0600 && code <= 0x06ff) out += ch;
    else if (ch === " ") out += "_";
  }
  return (
    out || `user_${Math.random().toString(36).slice(2, 10)}`
  ).slice(0, 64);
}

export function splitTenantUsername(username: string): {
  first: string;
  last: string;
} {
  const s = `${username ?? ""}`.trim();
  if (!s) return { first: "", last: "" };
  const idx = s.indexOf(" ");
  if (idx === -1) return { first: s, last: "" };
  return { first: s.slice(0, idx), last: s.slice(idx + 1).trim() };
}
