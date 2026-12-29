export const ABOUT_IMAGE_PLACEHOLDER =
  "https://placehold.co/600x400?text=placeholder";

export function withPlaceholder(src: string | null | undefined): string {
  const s = `${src ?? ""}`.trim();
  return s.length > 0 ? s : ABOUT_IMAGE_PLACEHOLDER;
}
