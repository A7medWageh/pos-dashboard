import toast from "react-hot-toast";
import { getStoredAccessToken, normalizeAccessToken } from "./auth-token";
import { env } from "./env";
import { formatApiErrorMessage } from "./shared/errors";
import type { ApiOptions, ApiResult } from "./http-types";

function isBrowser(): boolean {
  return typeof window !== "undefined";
}

function readToken(): string | null {
  return getStoredAccessToken();
}

function readLocale(): string {
  if (!isBrowser()) return "ar";
  const fromStorage = window.localStorage.getItem("lang");
  if (fromStorage) return fromStorage;
  const fromHtml = document.documentElement.getAttribute("lang");
  return fromHtml?.split("-")[0] || "ar";
}

function clearSession(): void {
  if (!isBrowser()) return;
  window.localStorage.removeItem("userData");
  window.localStorage.removeItem("accessToken");
  window.localStorage.removeItem("auth_token");
  window.localStorage.removeItem("userAbilities");
}

function navigate(pathname: string): void {
  if (!isBrowser()) return;
  window.location.href = pathname.startsWith("/") ? pathname : `/${pathname}`;
}

function buildUrl(
  endpoint: string,
  baseURL: string,
  params?: ApiOptions["params"],
): string {
  const trimmedBase = baseURL.replace(/\/+$/, "");
  const path = endpoint.startsWith("/") ? endpoint : `/${endpoint}`;
  const isAbsoluteBase = /^https?:\/\//i.test(trimmedBase);
  const origin = isBrowser() ? window.location.origin : "http://localhost";

  const url = new URL(
    `${trimmedBase}${path}`,
    isAbsoluteBase ? `${trimmedBase}/` : `${origin}/`,
  );

  if (params) {
    for (const [key, value] of Object.entries(params)) {
      if (value === undefined || value === null || value === "") continue;
      url.searchParams.set(key, String(value));
    }
  }

  if (!isAbsoluteBase && isBrowser()) {
    return `${url.pathname}${url.search}`;
  }
  return url.toString();
}

function normalizeBearer(token: string): string {
  return normalizeAccessToken(token);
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

export async function request<T = unknown>(
  endpoint: string,
  options: ApiOptions = {},
): Promise<ApiResult<T>> {
  const {
    method = "GET",
    body,
    params,
    headers = {},
    baseURL = env.baseUrl,
    token: optionToken,
    omitAuthorization = false,
    skipErrorToast = false,
    skipAuthRedirect = false,
    signal,
    cache,
    next,
  } = options;

  const token = omitAuthorization ? null : (optionToken ?? readToken());
  const lang = readLocale();
  const url = buildUrl(endpoint, baseURL, params);
  const isFormData =
    typeof FormData !== "undefined" && body instanceof FormData;

  const requestHeaders: Record<string, string> = {
    Accept: "application/json, text/plain, */*",
    ...(isFormData ? {} : { "Content-Type": "application/json" }),
    "Accept-Language": lang,
    "X-Authorization": env.xAuthorization,
    ...(token ? { Authorization: `Bearer ${normalizeBearer(token)}` } : {}),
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
      cache,
      next,
    });

    if (response.status === 401 && !skipAuthRedirect) {
      clearSession();
      navigate("/login");
      return {
        data: null,
        error: new Error("Unauthorized"),
        status: 401,
      };
    }

    if (response.status === 503) {
      navigate("/under-maintenance");
      return {
        data: null,
        error: new Error("Service Unavailable"),
        status: 503,
      };
    }

    const data = await parseBody<T>(response);

    if (!response.ok) {
      const errorPayload = { data, message: response.statusText };
      if (isBrowser() && !skipErrorToast) {
        toast.error(formatApiErrorMessage(errorPayload));
      }
      return {
        data: null,
        error: errorPayload,
        status: response.status,
      };
    }

    return { data, error: null, status: response.status };
  } catch (err) {
    if (isBrowser() && !skipErrorToast) {
      toast.error(formatApiErrorMessage(err));
    }
    return { data: null, error: err, status: null };
  }
}

export const get: import("./http-types").ApiGet = (endpoint, options) =>
  request(endpoint, { ...options, method: "GET" });

export const post: import("./http-types").ApiPost = (endpoint, body, options) =>
  request(endpoint, { ...options, method: "POST", body });

export const put: import("./http-types").ApiPut = (endpoint, body, options) =>
  request(endpoint, { ...options, method: "PUT", body });

export const patch: import("./http-types").ApiPut = (
  endpoint,
  body,
  options,
) => request(endpoint, { ...options, method: "PATCH", body });

export function del<T = unknown>(
  endpoint: string,
  options?: Omit<ApiOptions, "method" | "body">,
): Promise<ApiResult<T>> {
  return request<T>(endpoint, { ...options, method: "DELETE" });
}

export type { ApiOptions, ApiResult } from "./http-types";
export { formatApiErrorMessage };
