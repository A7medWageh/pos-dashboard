import type { ApiGet } from "@/lib/http-types";
import type { CompanyMilestoneItem } from "./types";

export const COMPANY_MILESTONES_PATH = "/company-milestone/company-milestones";

export function companyMilestonesListUrl(page: number, perPage: number): string {
  return `${COMPANY_MILESTONES_PATH}?page=${page}&per_page=${perPage}`;
}

export function parseCompanyMilestonesList(data: unknown): {
  rows: CompanyMilestoneItem[];
} | null {
  const root = data as {
    status?: boolean;
    body?: {
      company_milestones?: { data?: CompanyMilestoneItem[] };
    };
  };
  if (!root?.status || !root.body?.company_milestones) return null;
  const rows = root.body.company_milestones.data ?? [];
  return { rows };
}

export async function requestCompanyMilestonesList(
  get: ApiGet,
  page = 1,
  perPage = 50,
) {
  const res = await get(companyMilestonesListUrl(page, perPage), {
    omitAuthorization: true,
  });
  if (!res.data) return null;
  return parseCompanyMilestonesList(res.data);
}
