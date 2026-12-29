import type { ApiGet } from "@/lib/http-types";
import type { BlogItem, BlogPaginate } from "./types";

const PATH = "/blog/blogs";

export function blogsListUrl(page: number): string {
  return `${PATH}?page=${page}`;
}

export function blogShowUrl(slug: string): string {
  return `${PATH}/${encodeURIComponent(slug.trim())}`;
}

export function parseBlogsList(data: unknown): {
  rows: BlogItem[];
  paginate: BlogPaginate | null;
} | null {
  const root = data as {
    status?: boolean;
    body?: { blogs?: { data?: BlogItem[]; paginate?: BlogPaginate } };
  };
  if (!root?.status || !root.body?.blogs) return null;
  const block = root.body.blogs;
  return { rows: block.data ?? [], paginate: block.paginate ?? null };
}

export function parseBlogShow(body: unknown): BlogItem | null {
  if (!body || typeof body !== "object") return null;
  const b = body as Record<string, unknown>;
  const row = b.blog as BlogItem | undefined;
  if (!row || typeof row !== "object") return null;
  if (!row.slug) return null;
  return row;
}

export async function requestBlogsList(get: ApiGet, page: number) {
  const res = await get(blogsListUrl(page), { omitAuthorization: true });
  return parseBlogsList(res.data);
}

export async function requestBlogShow(get: ApiGet, slug: string) {
  const s = slug.trim();
  if (!s) return null;
  const res = await get(blogShowUrl(s), {
    omitAuthorization: true,
    skipErrorToast: true,
  });
  if (res.error || res.data == null) return null;
  const root = res.data as { status?: boolean; body?: unknown };
  if (!root.status || root.body == null) return null;
  return parseBlogShow(root.body);
}
