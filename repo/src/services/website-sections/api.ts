import type { ApiGet } from "@/lib/http-types";
import type { WebsiteSectionRecord } from "./types";

export const WEBSITE_SECTIONS_PATH = "/website-section/website_sections";

/** query كما في الـ API: section_type[0]=core_values */
export function websiteSectionsListUrl(): string {
  return `${WEBSITE_SECTIONS_PATH}?section_type[0]=core_values`;
}

export function parseCoreValuesSection(data: unknown): WebsiteSectionRecord | null {
  const root = data as {
    status?: boolean;
    body?: {
      website_sections?: { data?: WebsiteSectionRecord[] };
    };
  };
  if (!root?.status || !root.body?.website_sections?.data?.length) return null;
  const first = root.body.website_sections.data[0];
  if (!first || typeof first !== "object") return null;
  return first;
}

export async function requestCoreValuesSection(get: ApiGet) {
  const res = await get(websiteSectionsListUrl(), {
    omitAuthorization: true,
    skipErrorToast: true,
  });
  if (!res.data) return null;
  return parseCoreValuesSection(res.data);
}
