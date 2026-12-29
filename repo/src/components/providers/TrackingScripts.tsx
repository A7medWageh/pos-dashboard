"use client";

import { useEffect, useRef } from "react";
import { get } from "@/lib/api";
import { env } from "@/lib/env";
import { injectGoogleTagManager } from "@/lib/tracking/gtm";
import { initSnapPixel } from "@/lib/tracking/snap-pixel";
import { initTikTokPixel } from "@/lib/tracking/tiktok-pixel";
import { parseTrackingFromWebSettings } from "@/lib/tracking/web-settings-tags";
import { getCachedWebSettings } from "@/services/web-settings";

/**
 * Tracking provider for GTM, Snap Pixel, and TikTok Pixel.
 * Gated by trackingEnabled flag (process.env.NEXT_PUBLIC_ENABLE_TRACKING !== "false").
 */
export default function TrackingScripts() {
  const startedRef = useRef(false);

  useEffect(() => {
    if (startedRef.current) return;
    startedRef.current = true;

    let cancelled = false;

    void (async () => {
      try {
        const body = await getCachedWebSettings(get);
        if (cancelled || !body) return;

        // Prefer API-provided pixel; fall back to env default.
        const { gtmId, snapPixelId, snapEventName, tiktokPixelId } =
          parseTrackingFromWebSettings(body);

        if (gtmId) injectGoogleTagManager(gtmId);
        if (snapPixelId && snapEventName) {
          await initSnapPixel(snapPixelId, snapEventName);
        }

        const effectiveTikTokId = tiktokPixelId || env.tiktokPixelId;
        if (effectiveTikTokId) {
          initTikTokPixel(effectiveTikTokId);
        }
      } catch {
        /* silent — tracking must not affect UX */
      }
    })();

    return () => {
      cancelled = true;
    };
  }, []);

  return null;
}
