"use client";

import { useCallback, useEffect, useState } from "react";
import { get } from "@/lib/api";
import { getCachedWebSettings } from "@/services/web-settings";

/**
 * Always starts as null on first render (SSR + hydration match).
 * Loads from memory → localStorage → API only after mount.
 */
export function useWebSetting() {
  const [settings, setSettings] = useState<Record<string, unknown> | null>(null);
  const [loading, setLoading] = useState(true);

  const fetchSettings = useCallback(async () => {
    setLoading(true);
    try {
      const body = await getCachedWebSettings(get);
      setSettings(body);
      return body;
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void fetchSettings();
  }, [fetchSettings]);

  return { settings, loading, fetchSettings };
}
