import type { SimpleOutcome } from "@/services/tenant-owner/types";
import type { ApiGet, ApiPost } from "@/lib/http-types";
import {
  requestPaymentCallbackById,
  requestPaymentDetails,
  requestStorePaymentId,
} from "@/services/subscription/api";
import { readPendingPaymentContext } from "@/lib/payment-pending-context";
import {
  clearMoyasarPaymentSnapshot,
  peekMoyasarPaymentSnapshot,
} from "@/lib/moyasar-payment-snapshot";
import { mergeStorePaymentPayload } from "@/lib/store-payment-payload";

const STAMP_STORE = "7l_payment_stored_ok_";
const STAMP_CHAIN = "7l_payment_after_store_chain_ok_";

function hasStamp(prefix: string, id: string) {
  if (typeof window === "undefined") return false;
  try {
    return sessionStorage.getItem(`${prefix}${id}`) === "1";
  } catch {
    return false;
  }
}

function setStamp(prefix: string, id: string) {
  if (typeof window === "undefined") return;
  try {
    sessionStorage.setItem(`${prefix}${id}`, "1");
  } catch {
    /* ignore */
  }
}

async function runPaymentPostStoreChain(
  apiGet: ApiGet,
  apiPost: ApiPost,
  idStr: string,
) {
  if (!idStr || hasStamp(STAMP_CHAIN, idStr)) return;
  try {
    await requestPaymentDetails(apiGet, idStr);
  } catch {
    /* ignore */
  }
  const cb = await requestPaymentCallbackById(apiPost, idStr);
  if (cb.success) setStamp(STAMP_CHAIN, idStr);
  return cb;
}

export async function finalizeStorePaymentGatewayReturn(
  apiGet: ApiGet,
  apiPost: ApiPost,
  query: Record<string, unknown>,
): Promise<{ skipped: true } | { skipped: false; outcome: SimpleOutcome }> {
  const pending = readPendingPaymentContext();
  const snapshot = peekMoyasarPaymentSnapshot();
  const body = mergeStorePaymentPayload({
    snapshot,
    query,
    pending,
  }) as Record<string, unknown>;

  const id = body?.id;
  const idStr = id != null && `${id}` !== "" ? `${id}` : "";

  if (!idStr) return { skipped: true };

  if (hasStamp(STAMP_STORE, idStr)) return { skipped: true };

  const outcome = await requestStorePaymentId(apiPost, body);

  if (outcome.success) {
    setStamp(STAMP_STORE, idStr);
    clearMoyasarPaymentSnapshot();
    const chain = await runPaymentPostStoreChain(apiGet, apiPost, idStr);
    if (chain && !chain.success) {
      return { skipped: false, outcome: chain };
    }
  }

  return { skipped: false, outcome };
}
