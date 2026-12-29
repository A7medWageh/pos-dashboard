import type { ApiGet } from "@/lib/http-types";
import type { PackagePeriod } from "./period";
import type { PackageItem, PackagesPaginate } from "./types";

const PATH = "/package/active-packages";
const PATH_SINGLE_PACKAGE = "/package/packages";

/** `period` اختياري — إن دعمه الـ API يُفلتر من السيرفر؛ وإلا نفلتر محلياً */
export function packagesListUrl(page: number, period?: PackagePeriod): string {
  const params = new URLSearchParams({ page: String(page) });
  if (period) params.set("period", period);
  return `${PATH}?${params.toString()}`;
}

export function packageShowUrl(id: string | number): string {
  const n = `${id}`.trim();
  if (!n) return PATH_SINGLE_PACKAGE;
  return `${PATH_SINGLE_PACKAGE}/${encodeURIComponent(n)}`;
}

export function parsePackageShow(data: unknown): PackageItem | null {
  const root = data as {
    status?: boolean;
    body?: { package?: PackageItem };
  };
  if (!root?.status || root.body?.package == null) return null;
  return root.body.package;
}

export function parsePackagesList(data: unknown): {
  rows: PackageItem[];
  paginate: PackagesPaginate | null;
  isMonthlyPackagesActive: boolean;
} | null {
  const root = data as {
    status?: boolean;
    body?: {
      is_monthly_packages_active?: boolean;
      packages?: { data?: PackageItem[]; paginate?: PackagesPaginate };
      data?: PackageItem[];
      paginate?: PackagesPaginate;
    };
  };
  if (!root?.status || !root.body) return null;

  const rows = root.body.packages?.data || root.body.data || [];
  const paginate = root.body.packages?.paginate || root.body.paginate || null;

  return {
    rows,
    paginate,
    isMonthlyPackagesActive: !!root.body.is_monthly_packages_active,
  };
}

export async function requestPackagesList(
  get: ApiGet,
  page: number,
  period?: PackagePeriod,
) {
  const res = await get(packagesListUrl(page, period), { omitAuthorization: true });
  return parsePackagesList(res.data);
}

export async function requestPackageShow(get: ApiGet, id: string | number) {
  const res = await get(packageShowUrl(id), {
    omitAuthorization: true,
    skipErrorToast: true,
  });
  if (res.error || res.data == null) return null;
  return parsePackageShow(res.data);
}
