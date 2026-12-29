/** MM/YY → month + 2-digit year + full 4-digit year for Moyasar */
export function parseCardExpiry(
  raw: string,
): { month: string; year: string; fullYear: number } | null {
  const digits = raw.replace(/\D/g, "").slice(0, 6);
  if (digits.length < 4) return null;
  const month = Number(digits.slice(0, 2));
  if (!Number.isFinite(month) || month < 1 || month > 12) return null;
  const yy = Number(digits.slice(2, 4));
  if (!Number.isFinite(yy)) return null;
  const fullYear = yy >= 70 && yy <= 99 ? 1900 + yy : 2000 + yy;
  return { month: digits.slice(0, 2), year: digits.slice(2, 4), fullYear };
}

export function isCardExpiryNotPast(raw: string): boolean {
  const exp = parseCardExpiry(raw);
  if (!exp) return false;
  const now = new Date();
  const expMonth = new Date(exp.fullYear, Number(exp.month) - 1, 1);
  const thisMonth = new Date(now.getFullYear(), now.getMonth(), 1);
  return expMonth >= thisMonth;
}

export function minCardExpiryMonthValue(): string {
  const n = new Date();
  return `${n.getFullYear()}-${String(n.getMonth() + 1).padStart(2, "0")}`;
}

export function expiryToMonthInputValue(raw: string | undefined): string {
  const p = parseCardExpiry(`${raw ?? ""}`);
  if (!p) return "";
  return `${p.fullYear}-${p.month}`;
}

export function monthInputToExpiryFormValue(ym: string): string {
  const m = ym.match(/^(\d{4})-(\d{2})$/);
  if (!m) return "";
  return `${m[2]}/${m[1].slice(-2)}`;
}

export function formatExpiryDigitsWhileTyping(raw: string): string {
  const digits = raw.replace(/\D/g, "").slice(0, 4);
  if (digits.length <= 2) return digits;
  return `${digits.slice(0, 2)}/${digits.slice(2)}`;
}

/** CVV — digits only, max 4 */
export function sanitizeCvvInput(raw: string, maxLen = 4): string {
  return raw.replace(/\D/g, "").slice(0, maxLen);
}

/** Cardholder name — letters and spaces only (Arabic/Latin), no digits. */
export function sanitizeCardHolderInput(raw: string, maxLen = 64): string {
  let out = "";
  for (const ch of raw) {
    const code = ch.codePointAt(0) ?? 0;
    const isLatin = /^[a-zA-Z]$/.test(ch);
    const isArabic = code >= 0x0600 && code <= 0x06ff;
    const isSpace = ch === " ";
    const isNamePunct = ch === "-" || ch === "'";
    if (isLatin || isArabic || isSpace || isNamePunct) {
      out += ch;
      if (out.length >= maxLen) break;
    }
  }
  return out;
}

/** Luhn check — rejects obviously invalid card numbers before API call */
export function isValidCardNumber(raw: string): boolean {
  const digits = raw.replace(/\D/g, "");
  if (digits.length < 13 || digits.length > 19) return false;
  let sum = 0;
  let alt = false;
  for (let i = digits.length - 1; i >= 0; i--) {
    let n = Number(digits[i]);
    if (alt) {
      n *= 2;
      if (n > 9) n -= 9;
    }
    sum += n;
    alt = !alt;
  }
  return sum % 10 === 0;
}
