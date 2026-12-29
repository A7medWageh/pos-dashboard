import {
  formatMoyasarErrorMessage,
  isMoyasarErrorBody,
} from "@/lib/moyasar-errors";

export interface MoyasarCardPaymentPayload {
  amount: number;
  currency: string;
  description: string;
  callback_url: string;
  publishable_api_key: string;
  source: {
    type: "creditcard";
    name: string;
    number: string;
    month: string;
    year: string;
    cvc: string;
  };
}

export type MoyasarPaymentResult =
  | { ok: true; data: Record<string, unknown> }
  | { ok: false; message: string; status: number; data: Record<string, unknown> };

export async function requestMoyasarPayment(
  payload: MoyasarCardPaymentPayload,
): Promise<MoyasarPaymentResult> {
  const res = await fetch("https://api.moyasar.com/v1/payments", {
    method: "POST",
    body: JSON.stringify(payload),
    headers: {
      Accept: "application/json",
      "Content-Type": "application/json",
    },
  });

  let data: Record<string, unknown>;
  try {
    data = (await res.json()) as Record<string, unknown>;
  } catch {
    return {
      ok: false,
      status: res.status,
      message: "استجابة غير متوقعة من بوابة الدفع",
      data: {},
    };
  }

  if (!res.ok || isMoyasarErrorBody(data)) {
    return {
      ok: false,
      status: res.status,
      message: formatMoyasarErrorMessage(data),
      data,
    };
  }

  const status = `${data.status ?? ""}`.toLowerCase();
  if (status === "failed") {
    return {
      ok: false,
      status: res.status,
      message: formatMoyasarErrorMessage(data),
      data,
    };
  }

  return { ok: true, data };
}
