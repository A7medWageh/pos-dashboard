const SNAPSHOT_KEY = "7l_moyasar_payment_snapshot";

export function setMoyasarPaymentSnapshot(
  payment: Record<string, unknown>,
) {
  if (typeof window === "undefined") return;
  try {
    sessionStorage.setItem(SNAPSHOT_KEY, JSON.stringify(payment));
  } catch {
    /* ignore */
  }
}

export function peekMoyasarPaymentSnapshot(): Record<
  string,
  unknown
> | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = sessionStorage.getItem(SNAPSHOT_KEY);
    if (!raw) return null;
    const o = JSON.parse(raw) as Record<string, unknown>;
    return o && typeof o === "object" ? o : null;
  } catch {
    return null;
  }
}

export function clearMoyasarPaymentSnapshot() {
  if (typeof window === "undefined") return;
  try {
    sessionStorage.removeItem(SNAPSHOT_KEY);
  } catch {
    /* ignore */
  }
}
