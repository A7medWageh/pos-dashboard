import { stripHtml } from "./text";

const H2_STYLE =
  "font-size: clamp(20px, 2.22vw, 30px); font-weight: 600; color: #131313; line-height: 1.5; margin: 0;";

const HIGHLIGHT_PHRASE = "هيئة الزكاة والضريبة والجمارك";

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

export type RepairShortDescriptionHtmlOptions = {
  /**
   * When `true` (default): applies the helper’s built-in H2 `style`.
   * When `false`: if the string already contains `<h2>...</h2>`, that block is returned as-is
   * (keeps editor `style` / `class` on the opening tag). Plain text still gets wrapped in `<h2>`
   * without the helper style.
   */
  h2Style?: boolean;
};

function h2OpenTag(h2Style: boolean): string {
  return h2Style ? `<h2 style="${H2_STYLE}">` : "<h2>";
}

export function repairApplicationShortDescriptionHtml(
  raw: string | null | undefined,
  options?: RepairShortDescriptionHtmlOptions,
): string {
  const h2Style = options?.h2Style !== false;

  if (!raw?.trim()) return "";

  let value = raw
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&amp;/g, "&")
    .replace(/<\/?p>/gi, "")
    .replace(/<h2style=/gi, "<h2 style=")
    .replace(/<spanstyle=/gi, "<span style=")
    .trim();

  const open = h2OpenTag(h2Style);

  const h2Block = value.match(/<h2[^>]*>[\s\S]*?<\/h2>/i);
  if (h2Block?.[0]) {
    if (!h2Style) {
      return h2Block[0].trim();
    }
    const innerMatch = h2Block[0].match(/<h2[^>]*>([\s\S]*?)<\/h2>/i);
    const inner = innerMatch?.[1]?.trim() ?? "";
    return `${open}${inner}</h2>`;
  }

  const plain = stripHtml(value).trim();
  if (!plain) return "";

  const idx = plain.indexOf(HIGHLIGHT_PHRASE);
  if (idx !== -1) {
    const before = plain.slice(0, idx).trim();
    const after = plain.slice(idx + HIGHLIGHT_PHRASE.length).trim();
    return `${open}${escapeHtml(before)} <span style="color: #243A96;">${HIGHLIGHT_PHRASE}</span> ${escapeHtml(after)}</h2>`;
  }

  return `${open}${escapeHtml(plain)}</h2>`;
}
