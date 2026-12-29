export function resolveStorageUrl(
  publicBaseUrl: string,
  raw: string | null | undefined,
): string {
  const value = (raw ?? "").trim();
  if (!value) return "";
  if (/^https?:\/\//i.test(value)) return value;
  const origin = String(publicBaseUrl || "").replace(/\/central\/api\/?$/i, "");
  if (!origin) return value;

  const cleanPath = value.replace(/^\//, "");
  if (cleanPath.startsWith("storage/")) {
    return `${origin}/${cleanPath}`;
  }
  return `${origin}/storage/${cleanPath}`;
}
