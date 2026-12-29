import type { UiLang } from "../applications/types";
import { resolveStorageUrl } from "@/lib/shared/media";
import type { TestimonialApiItem } from "./types";

export interface TestimonialCardView {
  id: number;
  name: string;
  position: string;
  comment: string;
  avatarUrl: string;
  rating: number;
}

export function toTestimonialCard(
  item: TestimonialApiItem,
  lang: UiLang,
  publicBaseUrl: string,
  fallbackAvatar: string,
): TestimonialCardView {
  const name = item.translation?.name?.[lang] ?? item.name;
  const position = item.translation?.position?.[lang] ?? item.position;
  const comment = item.translation?.comment?.[lang] ?? item.comment;
  const raw = item.avatar?.trim();
  const avatarUrl = raw
    ? resolveStorageUrl(publicBaseUrl, raw) || fallbackAvatar
    : fallbackAvatar;
  return {
    id: item.id,
    name,
    position,
    comment,
    avatarUrl,
    rating: typeof item.rating === "number" ? item.rating : 0,
  };
}
