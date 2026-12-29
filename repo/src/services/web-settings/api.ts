import type { ApiGet } from "@/lib/http-types";

export const WEB_SETTINGS_PATH = "/web-setting/webSettings";
export const WEB_SETTINGS_SECTION_ABOUT_PAGE = "about_page";

export function parseWebSettingsBody(data: unknown): Record<string, unknown> | null {
  const r = data as { status?: boolean; body?: unknown };
  if (!r?.status || r.body == null) return null;
  if (typeof r.body !== "object" || Array.isArray(r.body)) return null;
  return r.body as Record<string, unknown>;
}

export async function requestWebSettings(
  get: ApiGet,
): Promise<Record<string, unknown> | null> {
  const res = await get(WEB_SETTINGS_PATH, { omitAuthorization: true });
  return parseWebSettingsBody(res.data);
}

export async function requestWebSettingsSection(
  get: ApiGet,
  sectionType: string,
): Promise<Record<string, unknown> | null> {
  const res = await get(WEB_SETTINGS_PATH, {
    omitAuthorization: true,
    params: { section_type: sectionType },
  });
  return parseWebSettingsBody(res.data);
}

export async function requestAboutPageWebSettings(
  get: ApiGet,
): Promise<Record<string, unknown> | null> {
  return requestWebSettingsSection(get, WEB_SETTINGS_SECTION_ABOUT_PAGE);
}
