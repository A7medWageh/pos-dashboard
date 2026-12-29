import type { ApiGet } from "@/lib/http-types";

export const FAQ_LIST_PATH = "/f-a-q/faqs";

export function parseFaqListBody(data: unknown): unknown[] {
  const root = data as { body?: { faqs?: unknown[] } } | null | undefined;
  return root?.body?.faqs ?? [];
}

export async function requestFaqList(get: ApiGet) {
  const res = await get(FAQ_LIST_PATH, { omitAuthorization: true });
  if (!res.data) return [];
  return parseFaqListBody(res.data);
}
