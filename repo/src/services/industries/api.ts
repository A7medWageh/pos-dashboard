import type { ApiGet } from "@/lib/http-types";
import type { AreaOfWorkItem, AreaOfWorkPaginate } from "./types";

const PATH = "/area-of-work/area_of_works";

export function areaOfWorksListUrl(page: number): string {
  return `${PATH}?page=${page}`;
}

export function areaOfWorkShowUrl(slug: string): string {
  return `${PATH}/${encodeURIComponent(slug.trim())}`;
}

export function parseAreaOfWorksList(data: unknown): {
  rows: AreaOfWorkItem[];
  paginate: AreaOfWorkPaginate | null;
} | null {
  const root = data as {
    status?: boolean;
    body?: {
      area_of_works?: {
        data?: AreaOfWorkItem[];
        paginate?: AreaOfWorkPaginate;
      };
    };
  };
  if (!root?.status || !root.body?.area_of_works) return null;
  const block = root.body.area_of_works;
  return { rows: block.data ?? [], paginate: block.paginate ?? null };
}

export function parseAreaOfWorkShow(body: unknown): AreaOfWorkItem | null {
  if (!body || typeof body !== "object") return null;
  const b = body as Record<string, unknown>;
  const row = (b.area_of_work ?? b.area_of_works ?? b.data) as
    | Record<string, unknown>
    | undefined;
  if (!row || typeof row !== "object") return null;
  if (Array.isArray((row as { data?: unknown }).data)) return null;
  if (row.slug == null && row.id == null) return null;
  return row as unknown as AreaOfWorkItem;
}

export async function requestAreaOfWorksList(get: ApiGet, page: number) {
  const res = await get(areaOfWorksListUrl(page), { omitAuthorization: true });
  return parseAreaOfWorksList(res.data);
}

export async function requestAreaOfWorkShow(get: ApiGet, slug: string) {
  const s = slug.trim();
  if (!s) return null;
  const res = await get(areaOfWorkShowUrl(s), {
    omitAuthorization: true,
    skipErrorToast: true,
  });
  if (res.error || res.data == null) return null;
  const root = res.data as { status?: boolean; body?: unknown };
  if (!root.status || root.body == null) return null;
  return parseAreaOfWorkShow(root.body);
}
