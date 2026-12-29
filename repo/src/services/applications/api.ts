import type { ApiGet } from "@/lib/http-types";
import type { AppItem, AppPaginate } from "./types";

const PATH = "/applications-section/applications-section";

export function applicationsListUrl(page: number): string {
  return `${PATH}?page=${page}`;
}

export function applicationsShowUrl(slug: string): string {
  return `${PATH}/${encodeURIComponent(slug.trim())}`;
}

export function parseApplicationsList(data: unknown): {
  rows: AppItem[];
  paginate: AppPaginate | null;
} | null {
  const root = data as {
    status?: boolean;
    body?: {
      applications_section?: { data?: AppItem[]; paginate?: AppPaginate };
    };
  };
  if (!root?.status || !root.body?.applications_section) return null;
  const block = root.body.applications_section;
  return { rows: block.data ?? [], paginate: block.paginate ?? null };
}

export function parseApplicationShow(body: unknown): AppItem | null {
  if (!body || typeof body !== "object") return null;
  const b = body as Record<string, unknown>;
  const row = (b.applications_section ?? b.data) as
    | Record<string, unknown>
    | undefined;
  if (!row || typeof row !== "object") return null;
  if (Array.isArray((row as { data?: unknown }).data)) return null;
  if (row.id == null) return null;
  return row as unknown as AppItem;
}

export async function requestApplicationsList(get: ApiGet, page: number) {
  const res = await get(applicationsListUrl(page), { omitAuthorization: true });
  return parseApplicationsList(res.data);
}

export async function requestApplicationShow(get: ApiGet, slug: string) {
  const s = slug.trim();
  if (!s) return null;
  const res = await get(applicationsShowUrl(s), {
    omitAuthorization: true,
    skipErrorToast: true,
  });
  if (res.error || res.data == null) return null;
  const root = res.data as { status?: boolean; body?: unknown };
  if (!root.status || root.body == null) return null;
  return parseApplicationShow(root.body);
}
