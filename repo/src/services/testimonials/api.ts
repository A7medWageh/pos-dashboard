import { formatApiErrorMessage } from "@/lib/shared/errors";
import type { ApiGet, ApiPost } from "@/lib/http-types";
import type { TestimonialApiItem, TestimonialPaginate } from "./types";

const PATH = "/testimonial/testimonials";

export interface CreateTestimonialInput {
  nameAr: string;
  nameEn: string;
  positionAr: string;
  positionEn: string;
  commentAr: string;
  commentEn: string;
  rating: number;
  order?: number;
  isActive?: 0 | 1;
}

/** JSON body — same transport as coupon / subscription POSTs (application/json + headers). */
export function buildCreateTestimonialBody(
  input: CreateTestimonialInput,
): Record<string, unknown> {
  return {
    name: { ar: input.nameAr, en: input.nameEn },
    position: { ar: input.positionAr, en: input.positionEn },
    comment: { ar: input.commentAr, en: input.commentEn },
    rating: input.rating,
    order: input.order ?? 1,
    is_active: input.isActive ?? 1,
  };
}

/** Multipart when avatar file is added later. */
export function buildCreateTestimonialFormData(
  input: CreateTestimonialInput,
  avatarFile?: File | null,
): FormData {
  const fd = new FormData();
  fd.append("name[ar]", input.nameAr);
  fd.append("name[en]", input.nameEn);
  fd.append("position[ar]", input.positionAr);
  fd.append("position[en]", input.positionEn);
  fd.append("comment[ar]", input.commentAr);
  fd.append("comment[en]", input.commentEn);
  fd.append("rating", String(input.rating));
  fd.append("order", String(input.order ?? 1));
  fd.append("is_active", String(input.isActive ?? 1));
  if (avatarFile) fd.append("avatar", avatarFile);
  return fd;
}

export function parseCreateTestimonialResponse(data: unknown): {
  ok: boolean;
  message: string;
} {
  const root = data as { status?: boolean; message?: string };
  if (root?.status === true) {
    return { ok: true, message: root.message?.trim() || "تمت الإضافة بنجاح" };
  }
  return {
    ok: false,
    message: root?.message?.trim() || "تعذر إرسال التقييم",
  };
}

export async function requestCreateTestimonial(
  post: ApiPost,
  input: CreateTestimonialInput,
) {
  const res = await post(PATH, buildCreateTestimonialFormData(input), {
    skipErrorToast: true,
    skipAuthRedirect: true,
    // Same as GET testimonials / support / newsletter: central API + X-Authorization only.
    // Sending tenant Bearer here causes 401 Unauthorized.
    omitAuthorization: true,
  });
  if (res.status === 401) {
    return {
      ok: false as const,
      message: "تعذر إرسال التقييم. تأكد من تسجيل الدخول أو حاول لاحقاً.",
    };
  }
  if (res.error) {
    return { ok: false as const, message: formatApiErrorMessage(res.error) };
  }
  return parseCreateTestimonialResponse(res.data);
}

export function testimonialsListUrl(page: number): string {
  return `${PATH}?page=${page}`;
}

export function parseTestimonialsList(data: unknown): {
  rows: TestimonialApiItem[];
  paginate: TestimonialPaginate | null;
} | null {
  const root = data as {
    status?: boolean;
    body?: {
      testimonials?: {
        data?: TestimonialApiItem[];
        paginate?: TestimonialPaginate;
      };
    };
  };
  if (!root?.status || !root.body?.testimonials) return null;
  const block = root.body.testimonials;
  return { rows: block.data ?? [], paginate: block.paginate ?? null };
}

export async function requestTestimonialsList(get: ApiGet, page: number) {
  const res = await get(testimonialsListUrl(page), {
    omitAuthorization: true,
  });
  return parseTestimonialsList(res.data);
}
