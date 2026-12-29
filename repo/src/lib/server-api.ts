import { cache } from "react";
import { env } from "./env";
import type { ApiOptions, ApiResult } from "./http-types";

interface ServerFetchOptions extends Omit<ApiOptions, "skipErrorToast"> {
  locale?: string;
}

function buildUrl(
  endpoint: string,
  baseURL: string,
  params?: ApiOptions["params"],
): string {
  const base = baseURL.replace(/\/+$/, "");
  const path = endpoint.startsWith("/") ? endpoint : `/${endpoint}`;
  const raw = `${base}${path}`;
  const url = new URL(raw);
  if (params) {
    for (const [key, value] of Object.entries(params)) {
      if (value === undefined || value === null || value === "") continue;
      url.searchParams.set(key, String(value));
    }
  }
  return url.toString();
}

async function parseBody<T>(response: Response): Promise<T | null> {
  const text = await response.text();
  if (!text) return null;
  try {
    return JSON.parse(text) as T;
  } catch {
    return text as unknown as T;
  }
}

async function serverRequest<T = unknown>(
  endpoint: string,
  options: ServerFetchOptions = {},
): Promise<ApiResult<T>> {
  const {
    method = "GET",
    body,
    params,
    headers = {},
    baseURL = env.baseUrl,
    locale = "ar",
    cache: cacheMode,
    next,
    signal,
  } = options;

  const url = buildUrl(endpoint, baseURL, params);
  const isFormData =
    typeof FormData !== "undefined" && body instanceof FormData;

  const requestHeaders: Record<string, string> = {
    Accept: "application/json, text/plain, */*",
    ...(isFormData ? {} : { "Content-Type": "application/json" }),
    "Accept-Language": locale,
    "X-Authorization": env.xAuthorization,
    ...headers,
  };

  try {
    const response = await fetch(url, {
      method,
      headers: requestHeaders,
      ...(body !== undefined && method !== "GET"
        ? { body: isFormData ? (body as FormData) : JSON.stringify(body) }
        : {}),
      signal,
      cache: cacheMode,
      next: next ?? { revalidate: 60 },
    });

    const data = await parseBody<T>(response);
    if (!response.ok) {
      return { data: null, error: data, status: response.status };
    }
    return { data, error: null, status: response.status };
  } catch (err) {
    return { data: null, error: err, status: null };
  }
}

export const serverGet = cache(
  <T = unknown>(
    endpoint: string,
    options?: Omit<ServerFetchOptions, "method" | "body">,
  ): Promise<ApiResult<T>> =>
    serverRequest<T>(endpoint, { ...options, method: "GET" }),
);

export type { ServerFetchOptions };
