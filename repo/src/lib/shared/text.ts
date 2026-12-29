export function stripHtml(html: string | null | undefined): string {
  if (!html) return "";
  return String(html)
    .replace(/<[^>]+>/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

const UNICODE_NUMBER = /\p{N}/u;

export function containsUnicodeNumber(value: string): boolean {
  return UNICODE_NUMBER.test(value);
}

export function stripUnicodeNumbers(value: string): string {
  return value.replace(/\p{N}/gu, "");
}
