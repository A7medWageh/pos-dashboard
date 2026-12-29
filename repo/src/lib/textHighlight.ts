export interface HighlightPart {
  text: string;
  isHighlight: boolean;
}

export function getHighlightedParts(
  text: string,
  highlights: string | string[]
): HighlightPart[] {
  if (!text) return [];
  if (!highlights || (Array.isArray(highlights) && highlights.length === 0)) {
    return [{ text, isHighlight: false }];
  }

  const highlightsArray = Array.isArray(highlights) ? highlights : [highlights];
  const escapedHighlights = highlightsArray
    .filter((h) => h && h.trim() !== "")
    .map((h) => h.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"));

  if (escapedHighlights.length === 0) {
    return [{ text, isHighlight: false }];
  }

  const regex = new RegExp(`(${escapedHighlights.join("|")})`, "g");
  const parts = text.split(regex);

  return parts
    .filter((part) => part !== "")
    .map((part) => ({
      text: part,
      isHighlight: highlightsArray.includes(part),
    }));
}
