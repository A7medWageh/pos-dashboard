const E164_KSA = /^\+9665[0-9]{8}$/;

export function normalizeKsaMobileForApi(raw: string): string {
  const trimmed = raw.trim();
  const digits = trimmed.replace(/\D/g, "");
  if (!digits) return trimmed;

  let mobile9 = "";

  if (digits.startsWith("966") && digits.length >= 12) {
    mobile9 = digits.slice(3, 12);
  } else if (digits.startsWith("00966") && digits.length >= 14) {
    mobile9 = digits.slice(5, 14);
  } else if (digits.length === 10 && digits.startsWith("05")) {
    mobile9 = digits.slice(1, 10);
  } else if (digits.length === 9 && digits.startsWith("5")) {
    mobile9 = digits;
  }

  if (mobile9.length === 9 && mobile9.startsWith("5")) {
    return `+966${mobile9}`;
  }

  return trimmed;
}

export function isValidKsaMobileForApi(raw: string): boolean {
  return E164_KSA.test(normalizeKsaMobileForApi(raw));
}
