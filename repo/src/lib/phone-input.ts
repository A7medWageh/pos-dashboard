/** Second digit after leading 5 in Saudi mobile (5X or 05X). */
const VALID_DIGIT_AFTER_5 = new Set(["0", "3", "4", "5", "6", "7", "8", "9"]);

const COMPLETE_SAUDI_9 = /^5[03456789]\d{7}$/;
const COMPLETE_SAUDI_10 = /^05[03456789]\d{7}$/;

function isPartialSaudiPhoneValid(partial: string): boolean {
  if (!partial) return true;
  if (partial.length === 1) return partial === "0" || partial === "5";

  if (partial.startsWith("5")) {
    if (partial.length >= 2 && !VALID_DIGIT_AFTER_5.has(partial[1]!)) return false;
    return true;
  }

  if (partial.startsWith("0")) {
    if (partial.length >= 2 && partial[1] !== "5") return false;
    if (partial.length >= 3 && !VALID_DIGIT_AFTER_5.has(partial[2]!)) return false;
    return true;
  }

  return false;
}

/** Normalize Unicode decimal digits (e.g. Arabic-Indic) to ASCII before stripping. */
function extractAsciiDigits(raw: string): string {
  return raw
    .replace(/[٠-٩]/g, (d) => String(d.charCodeAt(0) - 0x0660))
    .replace(/[۰-۹]/g, (d) => String(d.charCodeAt(0) - 0x06f0))
    .replace(/[^0-9]/g, "");
}

/** Local Saudi mobile — digits only, blocks invalid prefix while typing. */
export function sanitizeLocalPhoneInput(raw: string, maxLen = 10): string {
  const digits = extractAsciiDigits(raw).slice(0, maxLen);
  let out = "";
  for (const ch of digits) {
    const next = out + ch;
    if (isPartialSaudiPhoneValid(next)) out = next;
  }
  return out;
}

export function isValidSaudiLocalPhone(raw: string): boolean {
  const d = extractAsciiDigits(raw);
  if (d.length === 9) return COMPLETE_SAUDI_9.test(d);
  if (d.length === 10) return COMPLETE_SAUDI_10.test(d);
  return false;
}

export const SAUDI_PHONE_VALIDATION_MESSAGE =
  "رقم الجوال غير صحيح — بعد 5 يجب أن يكون الرقم التالي: 0 أو 3 أو 4 أو 5 أو 6 أو 7 أو 8 أو 9";
