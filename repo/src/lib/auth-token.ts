const ACCESS_TOKEN_KEYS = ["accessToken", "auth_token"] as const;

export function normalizeAccessToken(raw: string): string {
  const trimmed = raw.trim();
  if (!trimmed) return "";
  return trimmed.startsWith('"') ? (JSON.parse(trimmed) as string) : trimmed;
}

/** Same sources as the rest of the app: localStorage, then session cookie. */
export function getStoredAccessToken(): string | null {
  if (typeof window === "undefined") return null;

  for (const key of ACCESS_TOKEN_KEYS) {
    const raw = window.localStorage.getItem(key);
    if (raw) {
      try {
        const token = normalizeAccessToken(raw);
        if (token) return token;
      } catch {
        /* ignore malformed JSON token */
      }
    }
  }

  const match = document.cookie.match(/(?:^|;\s*)accessToken=([^;]*)/);
  if (match?.[1]) {
    try {
      const token = decodeURIComponent(match[1]).trim();
      if (token) return token;
    } catch {
      /* ignore */
    }
  }

  return null;
}
