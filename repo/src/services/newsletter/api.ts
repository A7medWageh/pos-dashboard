import type { ApiPost } from "@/lib/http-types";

export const NEWSLETTER_SUBSCRIBE_PATH =
  "/newsletter/newsletter-subscribers/subscribe";

export interface NewsletterSubscribeBody {
  email: string;
}

export function parseNewsletterSubscribeResponse(
  data: unknown,
): { status: boolean; message?: string } | null {
  if (data == null || typeof data !== "object") return null;
  const d = data as { status?: boolean; message?: string };
  return { status: !!d.status, message: d.message };
}

export type SubscribeNewsletterResult =
  | { ok: true; message: string }
  | { ok: false; reason: "http" | "empty" | "api"; message?: string };

export async function subscribeNewsletter(
  post: ApiPost,
  body: NewsletterSubscribeBody,
): Promise<SubscribeNewsletterResult> {
  const res = await post(NEWSLETTER_SUBSCRIBE_PATH, body, {
    omitAuthorization: true,
  });
  if (res.error) {
    return { ok: false, reason: "http" };
  }
  const parsed = parseNewsletterSubscribeResponse(res.data);
  if (!parsed) {
    return { ok: false, reason: "empty" };
  }
  if (!parsed.status) {
    return { ok: false, reason: "api", message: parsed.message };
  }
  return {
    ok: true,
    message: parsed.message || "تم الاشتراك في النشرة الإخبارية بنجاح.",
  };
}
