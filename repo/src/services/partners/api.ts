import type { ApiGet } from "@/lib/http-types";
import type { PartnerApiItem, PartnerPaginate } from "./types";

const PATH = "/partner/partners";

export function partnersListUrl(page: number, perPage?: number): string {
  const params = new URLSearchParams({ page: String(page) });
  if (perPage != null) params.set("per_page", String(perPage));
  return `${PATH}?${params.toString()}`;
}

export function parsePartnersList(data: unknown): {
  rows: PartnerApiItem[];
  paginate: PartnerPaginate | null;
} | null {
  const root = data as {
    status?: boolean;
    body?: { partners?: { data?: PartnerApiItem[]; paginate?: PartnerPaginate } };
  };
  if (!root?.status || !root.body?.partners) return null;
  const block = root.body.partners;
  return { rows: block.data ?? [], paginate: block.paginate ?? null };
}

export async function requestPartnersList(
  get: ApiGet,
  page: number,
  perPage?: number,
) {
  const res = await get(partnersListUrl(page, perPage), { omitAuthorization: true });
  return parsePartnersList(res.data);
}

export async function requestAllPartnersList(get: ApiGet): Promise<PartnerApiItem[]> {
  const rows: PartnerApiItem[] = [];
  let page = 1;
  let lastPage = 1;

  do {
    const parsed = await requestPartnersList(get, page);
    if (!parsed) break;
    rows.push(...parsed.rows);
    lastPage = parsed.paginate?.last_page ?? 1;
    page += 1;
  } while (page <= lastPage);

  return rows;
}
