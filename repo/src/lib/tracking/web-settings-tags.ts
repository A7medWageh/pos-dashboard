export interface TrackingTagConfig {
  gtmId: string;
  snapPixelId: string;
  snapEventName: string;
  tiktokPixelId: string;
}

function trimString(value: unknown): string {
  return typeof value === "string" ? value.trim() : "";
}

function isPlaceholder(value: string): boolean {
  if (!value) return true;
  const upper = value.toUpperCase();
  return (
    upper.includes("INSERT") ||
    upper === "SNAP_PIXEL_ID" ||
    upper === "TIKTOK_PIXEL_ID"
  );
}

/** GTM container IDs — e.g. GTM-MMPMP3T5 */
function sanitizeGtmId(raw: string): string {
  const id = trimString(raw);
  return /^GTM-[A-Z0-9]+$/i.test(id) ? id : "";
}

/** Snapchat pixel ID from API */
function sanitizeSnapPixelId(raw: string): string {
  const id = trimString(raw);
  return /^[a-zA-Z0-9-]+$/.test(id) ? id : "";
}

/** Snap event names — e.g. PAGE_VIEW, START_CHECKOUT */
function sanitizeSnapEventName(raw: string): string {
  const name = trimString(raw);
  return /^[A-Z][A-Z0-9_]*$/i.test(name) ? name : "";
}

/** TikTok pixel ID from API */
function sanitizeTikTokPixelId(raw: string): string {
  const id = trimString(raw);
  return /^[a-zA-Z0-9_-]+$/.test(id) ? id : "";
}

export function parseTrackingFromWebSettings(
  body: Record<string, unknown> | null | undefined,
): TrackingTagConfig {
  const empty: TrackingTagConfig = {
    gtmId: "",
    snapPixelId: "",
    snapEventName: "",
    tiktokPixelId: "",
  };
  if (!body) return empty;

  const googleTag = body.google_tag;
  let gtmId = "";
  if (googleTag && typeof googleTag === "object" && !Array.isArray(googleTag)) {
    gtmId = sanitizeGtmId(trimString((googleTag as Record<string, unknown>).gtm_id));
  }

  const snapPixel = body.snap_pixel;
  let snapPixelId = "";
  let snapEventName = "";
  if (snapPixel && typeof snapPixel === "object" && !Array.isArray(snapPixel)) {
    const snap = snapPixel as Record<string, unknown>;
    const rawPixelId = trimString(snap.event_id);
    const rawEventName = trimString(snap.event_name);
    snapPixelId = isPlaceholder(rawPixelId)
      ? ""
      : sanitizeSnapPixelId(rawPixelId);
    snapEventName = isPlaceholder(rawEventName)
      ? ""
      : sanitizeSnapEventName(rawEventName);
  }

  const tiktokPixel = body.tiktok_pixel || body.tiktok_tag;
  let tiktokPixelId = "";
  if (
    tiktokPixel &&
    typeof tiktokPixel === "object" &&
    !Array.isArray(tiktokPixel)
  ) {
    const tt = tiktokPixel as Record<string, unknown>;
    const rawId = trimString(tt.pixel_id || tt.id || tt.event_id);
    tiktokPixelId = isPlaceholder(rawId) ? "" : sanitizeTikTokPixelId(rawId);
  } else if (typeof tiktokPixel === "string") {
    tiktokPixelId = isPlaceholder(tiktokPixel)
      ? ""
      : sanitizeTikTokPixelId(tiktokPixel);
  }

  return { gtmId, snapPixelId, snapEventName, tiktokPixelId };
}
