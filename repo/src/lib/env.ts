const DEFAULT_BASE_URL = "https://api-dev.7lerp.com/central/api";
const DEFAULT_SITE_URL = "https://7-l-website-next.vercel.app";
const DEFAULT_X_AUTHORIZATION =
  "UecYq9HzazyIjQ116v8E82VRLxotWPKiCm10gmH2kGF55EMN1TiBK5AhNq7rAa9k";
const DEFAULT_MOYASAR_PK = "pk_test_5ucxbShp7iiJBcBSrpFPkNZTpZUfZZPHyTiBvhbL";
const DEFAULT_TIKTOK_PIXEL_ID = "DA7L4IJC77UC8FLJ7E50";

function trimTrailingSlash(value: string): string {
  return value.replace(/\/+$/, "");
}

function readEnv(value: string | undefined, fallback: string): string {
  const trimmed = (value ?? "").trim();
  return trimmed.length > 0 ? trimmed : fallback;
}

const baseUrl = trimTrailingSlash(
  readEnv(process.env.NEXT_PUBLIC_BASE_URL, DEFAULT_BASE_URL),
);

const clientBaseUrl = trimTrailingSlash(
  readEnv(process.env.NEXT_PUBLIC_API_PROXY_PATH, baseUrl),
);

const siteUrl = trimTrailingSlash(
  readEnv(
    process.env.NEXT_PUBLIC_SITE_URL ?? process.env.NEXT_PUBLIC_APP_ORIGIN,
    DEFAULT_SITE_URL,
  ),
);

const xAuthorization = readEnv(
  process.env.NEXT_PUBLIC_X_AUTHORIZATION,
  DEFAULT_X_AUTHORIZATION,
);

const moyasarPublishableKey = readEnv(
  process.env.NEXT_PUBLIC_MOYASAR_PUBLISHABLE_KEY,
  DEFAULT_MOYASAR_PK,
);

const subscriptionCallbackUrl = readEnv(
  process.env.NEXT_PUBLIC_SUBSCRIPTION_CALLBACK_URL,
  `${siteUrl}/subscriptions/confirmation/`,
);

const tiktokPixelId = readEnv(
  process.env.NEXT_PUBLIC_TIKTOK_PIXEL_ID,
  DEFAULT_TIKTOK_PIXEL_ID,
);

export const env = {
  baseUrl,
  clientBaseUrl,
  siteUrl,
  xAuthorization,
  moyasarPublishableKey,
  subscriptionCallbackUrl,
  tiktokPixelId,
} as const;

export type Env = typeof env;
