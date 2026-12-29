export interface ApiResult<T = unknown> {
  data: T | null;
  error: unknown | null;
  status: number | null;
}

export interface ApiOptions {
  method?: "GET" | "POST" | "PUT" | "DELETE" | "PATCH";
  body?: unknown;
  headers?: Record<string, string>;
  params?: Record<string, string | number | boolean | undefined | null>;
  baseURL?: string;
  token?: string | null;
  omitAuthorization?: boolean;
  skipErrorToast?: boolean;
  skipAuthRedirect?: boolean;
  signal?: AbortSignal;
  cache?: RequestCache;
  next?: { revalidate?: number | false; tags?: string[] };
}

export type ApiGet = <T = unknown>(
  endpoint: string,
  options?: Omit<ApiOptions, "method" | "body">,
) => Promise<ApiResult<T>>;

export type ApiPost = <T = unknown>(
  endpoint: string,
  body: unknown,
  options?: Omit<ApiOptions, "method" | "body">,
) => Promise<ApiResult<T>>;

export type ApiPut = <T = unknown>(
  endpoint: string,
  body: unknown,
  options?: Omit<ApiOptions, "method" | "body">,
) => Promise<ApiResult<T>>;
