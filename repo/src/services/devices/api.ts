import type { ApiGet } from "@/lib/http-types";
import type { DeviceItem, DevicePaginate } from "./types";

const PATH = "/devices/devices";

export function devicesListUrl(page: number, status = 1): string {
  return `${PATH}?status=${status}&page=${page}`;
}

export function deviceShowUrl(slug: string): string {
  return `${PATH}/${encodeURIComponent(slug.trim())}`;
}

export function parseDevicesList(data: unknown): {
  rows: DeviceItem[];
  paginate: DevicePaginate | null;
} | null {
  const root = data as {
    status?: boolean;
    body?: { devices?: { data?: DeviceItem[]; paginate?: DevicePaginate } };
  };
  if (!root?.status || !root.body?.devices) return null;
  const block = root.body.devices;
  return { rows: block.data ?? [], paginate: block.paginate ?? null };
}

export function parseDeviceShow(body: unknown): DeviceItem | null {
  if (!body || typeof body !== "object") return null;
  const b = body as Record<string, unknown>;
  const row = b.devices as Record<string, unknown> | undefined;
  if (!row || typeof row !== "object" || Array.isArray(row)) return null;
  if (row.slug == null && row.id == null) return null;
  return row as unknown as DeviceItem;
}

export async function requestDevicesList(
  get: ApiGet,
  page: number,
  status = 1,
) {
  const res = await get(devicesListUrl(page, status), {
    omitAuthorization: true,
  });
  return parseDevicesList(res.data);
}

export async function requestDeviceShow(get: ApiGet, slug: string) {
  const s = slug.trim();
  if (!s) return null;
  const res = await get(deviceShowUrl(s), {
    omitAuthorization: true,
    skipErrorToast: true,
  });
  if (res.error || res.data == null) return null;
  const root = res.data as { status?: boolean; body?: unknown };
  if (!root.status || root.body == null) return null;
  return parseDeviceShow(root.body);
}
