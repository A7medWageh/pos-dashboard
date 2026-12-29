import type { ApiPost } from "@/lib/http-types";

export const SUPPORT_TICKETS_PATH = "/support-ticket/support-tickets";

export interface SupportTicketApiBody {
  name: string;
  email: string;
  phone: string;
  message: string;
}

export function parseSupportTicketResponse(
  data: unknown,
): { status: boolean; message?: string } | null {
  if (data == null || typeof data !== "object") return null;
  const d = data as { status?: boolean; message?: string };
  return { status: !!d.status, message: d.message };
}

export type SubmitSupportTicketResult =
  | { ok: true; message: string }
  | { ok: false; reason: "http" | "empty" | "api"; message?: string };

export async function submitSupportTicket(
  post: ApiPost,
  body: SupportTicketApiBody,
): Promise<SubmitSupportTicketResult> {
  const res = await post(SUPPORT_TICKETS_PATH, body, {
    omitAuthorization: true,
  });
  if (res.error) {
    return { ok: false, reason: "http" };
  }
  const parsed = parseSupportTicketResponse(res.data);
  if (!parsed) {
    return { ok: false, reason: "empty" };
  }
  if (!parsed.status) {
    return { ok: false, reason: "api", message: parsed.message };
  }
  return { ok: true, message: parsed.message || "تم إرسال رسالتك بنجاح." };
}
