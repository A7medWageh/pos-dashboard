import { ADVANTAGE_ICON_BODIES } from './iconData';

const IMAGE_EXTENSION = /\.(png|jpe?g|gif|webp|svg)(\?.*)?$/i;

export function isImageUrl(value: string | null | undefined): boolean {
  if (value == null || value === '') return false;
  const candidate = String(value).trim();
  return (
    /^https?:\/\//i.test(candidate) ||
    (candidate.startsWith('/') &&
      (candidate.includes('/storage/') || candidate.includes('/media/'))) ||
    IMAGE_EXTENSION.test(candidate)
  );
}

export function normalizeIconName(value: string | null | undefined): string {
  const candidate = String(value ?? '').trim();
  if (!candidate || isImageUrl(candidate)) return '';
  if (/^[\w.-]+:[\w.-]+$/.test(candidate)) return candidate;
  if (candidate.startsWith('i-')) {
    const rest = candidate.slice(2);
    const separator = rest.indexOf('-');
    if (separator > 0) {
      const prefix = rest.slice(0, separator);
      const name = rest.slice(separator + 1);
      if (prefix && name) return `${prefix}:${name}`;
    }
    return '';
  }
  if (/^mdi-/i.test(candidate)) {
    const name = candidate.replace(/^mdi-/i, '');
    return /^[\w-]+$/.test(name) ? `mdi:${name}` : '';
  }
  return /^[\w-]+$/.test(candidate) ? `mdi:${candidate}` : '';
}

/** MDI path body for a normalized/plain icon name, or '' when outside the bundled dataset. */
export function resolveIconBody(value: string | null | undefined): string {
  const normalized = normalizeIconName(value);
  if (!normalized) return '';
  return ADVANTAGE_ICON_BODIES[normalized.replace(/^mdi:/, '')] ?? '';
}

/** Mirrors the live store: storage paths are prefixed with the API host (sans `/central/api`). */
export function resolveImageUrl(value: string | null | undefined): string {
  if (value == null || value === '') return '';
  const candidate = String(value).trim();
  if (!candidate || !isImageUrl(candidate)) return '';
  if (/^https?:\/\//i.test(candidate)) return candidate;
  const envBase = (import.meta.env.VITE_API_BASE_URL || '').replace(
    /\/central\/api\/?$/i,
    ''
  ).replace(/\/api\/?$/i, '');
  if (!envBase) return candidate;
  return candidate.startsWith('/') ? `${envBase}${candidate}` : `${envBase}/${candidate}`;
}
