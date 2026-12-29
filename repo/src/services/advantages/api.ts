import type { ApiGet } from "@/lib/http-types";
import type { AdvantageItem, AdvantagePaginate } from "./types";

const PATH = "/advantage/advantages";

export function advantagesListUrl(page: number): string {
  return `${PATH}?page=${page}`;
}

export function parseAdvantagesList(data: unknown): {
  rows: AdvantageItem[];
  paginate: AdvantagePaginate | null;
} | null {
  const root = data as {
    status?: boolean;
    body?: {
      advantages?: { data?: AdvantageItem[]; paginate?: AdvantagePaginate };
    };
  };
  if (!root?.status || !root.body?.advantages) return null;
  return {
    rows: root.body.advantages.data ?? [],
    paginate: root.body.advantages.paginate ?? null,
  };
}

export async function requestAdvantagesList(get: ApiGet, page: number) {
  const res = await get(advantagesListUrl(page), { omitAuthorization: true });
  return parseAdvantagesList(res.data);
}
