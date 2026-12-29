import type { ApiGet } from "@/lib/http-types";
import { env } from "@/lib/env";
import { requestWebSettings } from "./api";

/**
 * Browser cache for full GET /web-setting/webSettings.
 *
 * Storage key includes `NEXT_PUBLIC_BASE_URL` (via env.baseUrl) so switching API
 * hosts does not reuse a stale payload. TTL defaults to 6h; override with
 * NEXT_PUBLIC_WEB_SETTINGS_CACHE_HOURS (see .env.example).
 *
 * localStorage is read/written only inside getCachedWebSettings (async) — never
 * during SSR or the first client render — to avoid hydration mismatches.
 */
const STORAGE_KEY_PREFIX = "7l:webSettings:v1:";
const DEFAULT_TTL_HOURS = 6;

let cachedSettings: Record<string, unknown> | null = null;
/** Epoch ms when `cachedSettings` was saved (memory TTL). */
let cachedAt = 0;
let inflight: Promise<Record<string, unknown> | null> | null = null;

type StoredWebSettings = {
  v: 1;
  savedAt: number;
  baseUrl: string;
  body: Record<string, unknown>;
};

function cacheTtlMs(): number {
  const raw = Number(process.env.NEXT_PUBLIC_WEB_SETTINGS_CACHE_HOURS);
  const hours =
    Number.isFinite(raw) && raw > 0 ? raw : DEFAULT_TTL_HOURS;
  return hours * 60 * 60 * 1000;
}

function storageKey(): string {
  return `${STORAGE_KEY_PREFIX}${env.baseUrl}`;
}

function canUseStorage(): boolean {
  return typeof window !== "undefined" && typeof localStorage !== "undefined";
}

function isFresh(savedAt: number): boolean {
  return Date.now() - savedAt <= cacheTtlMs();
}

function clearMemory(): void {
  cachedSettings = null;
  cachedAt = 0;
}

function setMemory(
  body: Record<string, unknown> | null,
  savedAt: number = Date.now(),
): void {
  if (!body) {
    clearMemory();
    return;
  }
  cachedSettings = body;
  cachedAt = savedAt;
}

function readLocalCache(): { body: Record<string, unknown>; savedAt: number } | null {
  if (!canUseStorage()) return null;
  try {
    const raw = localStorage.getItem(storageKey());
    if (!raw) return null;
    const parsed = JSON.parse(raw) as StoredWebSettings;
    if (
      !parsed ||
      parsed.v !== 1 ||
      typeof parsed.savedAt !== "number" ||
      !parsed.body ||
      typeof parsed.body !== "object" ||
      Array.isArray(parsed.body)
    ) {
      localStorage.removeItem(storageKey());
      return null;
    }
    if (!isFresh(parsed.savedAt)) {
      localStorage.removeItem(storageKey());
      return null;
    }
    return { body: parsed.body, savedAt: parsed.savedAt };
  } catch {
    try {
      localStorage.removeItem(storageKey());
    } catch {
      /* ignore */
    }
    return null;
  }
}

function writeLocalCache(body: Record<string, unknown>, savedAt: number): void {
  if (!canUseStorage()) return;
  try {
    const payload: StoredWebSettings = {
      v: 1,
      savedAt,
      baseUrl: env.baseUrl,
      body,
    };
    localStorage.setItem(storageKey(), JSON.stringify(payload));
  } catch {
    /* QuotaExceeded / private mode — app continues without persistence */
  }
}

/** Snapshot of in-memory webSettings if still within TTL. */
export function peekCachedWebSettings(): Record<string, unknown> | null {
  if (!cachedSettings) return null;
  if (!isFresh(cachedAt)) {
    clearMemory();
    return null;
  }
  return cachedSettings;
}

/**
 * Singleflight + memory TTL + localStorage TTL for webSettings.
 */
export async function getCachedWebSettings(
  get: ApiGet,
): Promise<Record<string, unknown> | null> {
  if (cachedSettings && isFresh(cachedAt)) {
    return cachedSettings;
  }
  if (cachedSettings && !isFresh(cachedAt)) {
    clearMemory();
  }

  const fromLocal = readLocalCache();
  if (fromLocal) {
    setMemory(fromLocal.body, fromLocal.savedAt);
    return fromLocal.body;
  }

  if (!inflight) {
    inflight = requestWebSettings(get)
      .then((body) => {
        const savedAt = Date.now();
        setMemory(body, savedAt);
        if (body && typeof body === "object" && !Array.isArray(body)) {
          writeLocalCache(body, savedAt);
        }
        return body;
      })
      .finally(() => {
        inflight = null;
      });
  }

  return inflight;
}
