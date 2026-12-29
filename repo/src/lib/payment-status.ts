import type { ApiGet } from "@/lib/http-types";
import { requestPaymentDetails } from "@/services/subscription/api";

export type PaymentDetailsRecord = {
  id?: string;
  status?: string;
  message?: string;
  amount?: string | number;
  currency?: string;
};

export type ParsedPaymentStatus =
  | { kind: "success"; payment: PaymentDetailsRecord }
  | { kind: "failed"; message: string; payment: PaymentDetailsRecord }
  | { kind: "pending"; payment: PaymentDetailsRecord }
  | { kind: "unknown"; payment: PaymentDetailsRecord | null };

const SUCCESS_STATUSES = new Set([
  "paid",
  "captured",
  "authorized",
  "authorised",
  "approved",
  "success",
  "completed",
  "succeeded",
]);

const FAILURE_STATUSES = new Set([
  "failed",
  "failure",
  "cancelled",
  "canceled",
  "voided",
  "void",
  "declined",
  "decline",
  "expired",
  "error",
  "rejected",
]);

const PENDING_STATUSES = new Set([
  "initiated",
  "pending",
  "processing",
  "started",
  "in_progress",
]);

function normalizePaymentStatus(raw: unknown): string {
  return `${raw ?? ""}`.trim().toLowerCase();
}

export function parsePaymentDetailsRecord(raw: unknown): PaymentDetailsRecord | null {
  if (!raw || typeof raw !== "object") return null;
  return raw as PaymentDetailsRecord;
}

export function parsePaymentStatusOutcome(raw: unknown): ParsedPaymentStatus {
  const payment = parsePaymentDetailsRecord(raw);
  if (!payment) return { kind: "unknown", payment: null };

  const status = normalizePaymentStatus(payment.status);
  const gatewayMessage = `${payment.message ?? ""}`.trim();

  if (
    FAILURE_STATUSES.has(status) ||
    /fail|declin|reject|cancel|void|error|expire/.test(status)
  ) {
    return {
      kind: "failed",
      payment,
      message: gatewayMessage || "تعذر إتمام عملية الدفع.",
    };
  }

  if (SUCCESS_STATUSES.has(status)) {
    return { kind: "success", payment };
  }

  if (PENDING_STATUSES.has(status)) {
    return { kind: "pending", payment };
  }

  return { kind: "unknown", payment };
}

export function localizePaymentFailureMessage(raw: string): string {
  const s = raw.trim();
  if (!s) return "تعذر إتمام عملية الدفع.";
  if (/3ds.*reject/i.test(s)) {
    return "رفض البنك المصدر محاولة التحقق (3DS). حاول مرة أخرى أو استخدم بطاقة أخرى.";
  }
  if (/issuer bank/i.test(s) || /^3\d{2}:/i.test(s)) {
    return "رفض البنك المصدر عملية الدفع. حاول مرة أخرى أو استخدم بطاقة أخرى.";
  }
  if (/^3ds:/i.test(s)) {
    return s.replace(/^3DS:\s*/i, "التحقق من البطاقة: ");
  }
  return s;
}

export function paymentStatusUserMessage(outcome: ParsedPaymentStatus): string | null {
  if (outcome.kind === "failed") {
    return localizePaymentFailureMessage(outcome.message);
  }
  if (outcome.kind === "pending") {
    return "ما زالت عملية الدفع قيد المعالجة. انتظر قليلاً ثم أعد المحاولة أو تحقق مع البنك.";
  }
  if (outcome.kind === "unknown" && outcome.payment) {
    return "لم يتم تأكيد نجاح الدفع. تحقق من حالة العملية أو أعد المحاولة.";
  }
  return null;
}

export type PaymentGateResult =
  | { allow: true; payment: PaymentDetailsRecord }
  | { allow: false; message: string };

export function resolvePaymentIdFromSources(
  ...ids: Array<string | undefined | null>
): string {
  for (const raw of ids) {
    const id = `${raw ?? ""}`.trim();
    if (id) return id;
  }
  return "";
}

export function extractPaymentIdFromSnapshot(
  snapshot: Record<string, unknown> | null,
): string {
  if (!snapshot) return "";
  return resolvePaymentIdFromSources(
    typeof snapshot.id === "string" || typeof snapshot.id === "number"
      ? String(snapshot.id)
      : undefined,
  );
}

export async function resolvePaymentGate(
  get: ApiGet,
  paymentId: string,
): Promise<PaymentGateResult> {
  const id = paymentId.trim();
  if (!id) {
    return { allow: false, message: "معرّف الدفع غير متوفر." };
  }

  const raw = await requestPaymentDetails(get, id);
  if (!raw) {
    return {
      allow: false,
      message: "تعذر التحقق من حالة الدفع. أعد تحميل الصفحة أو حاول مرة أخرى.",
    };
  }

  const outcome = parsePaymentStatusOutcome(raw);
  const blockMsg = paymentStatusUserMessage(outcome);
  if (blockMsg) return { allow: false, message: blockMsg };

  if (outcome.kind !== "success") {
    return {
      allow: false,
      message: "لم يتم تأكيد نجاح الدفع بعد. تحقق من حالة العملية أو أعد المحاولة.",
    };
  }

  return { allow: true, payment: outcome.payment };
}
