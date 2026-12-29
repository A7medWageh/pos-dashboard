const MOYASAR_FIELD_LABELS: Record<string, string> = {
  "source.number": "رقم البطاقة",
  "source.month": "شهر الانتهاء",
  "source.year": "سنة الانتهاء",
  year: "سنة الانتهاء",
  month: "شهر الانتهاء",
  "source.cvc": "رمز الأمان",
  cvc: "رمز الأمان",
  "source.name": "اسم حامل البطاقة",
  amount: "المبلغ",
};

function flattenMoyasarErrors(errors: unknown): string[] {
  if (!errors || typeof errors !== "object") return [];
  const parts: string[] = [];
  for (const [key, val] of Object.entries(errors as Record<string, unknown>)) {
    const label = MOYASAR_FIELD_LABELS[key] ?? key;
    if (Array.isArray(val)) {
      for (const msg of val) {
        parts.push(`${label}: ${String(msg)}`);
      }
    } else if (typeof val === "string" && val.trim()) {
      parts.push(`${label}: ${val}`);
    }
  }
  return parts;
}

export function isMoyasarErrorBody(data: Record<string, unknown>): boolean {
  const type = `${data.type ?? ""}`;
  if (type.endsWith("_error")) return true;
  const status = `${data.status ?? ""}`.toLowerCase();
  if (status === "failed") return true;
  if (data.errors && typeof data.errors === "object") return true;
  return false;
}

export function formatMoyasarErrorMessage(data: Record<string, unknown>): string {
  const fieldMsgs = flattenMoyasarErrors(data.errors);
  if (fieldMsgs.length) return fieldMsgs.join(" — ");
  const msg = `${data.message ?? ""}`.trim();
  if (msg) return msg;
  return "تعذر إتمام عملية الدفع. تحقق من بيانات البطاقة وحاول مرة أخرى.";
}

/** Map Moyasar field keys → react-hook-form field names */
export function mapMoyasarFieldToForm(
  key: string,
): "cardNumber" | "expiryDate" | "cvv" | "cardHolder" | null {
  if (key === "source.number") return "cardNumber";
  if (key === "source.cvc" || key === "cvc") return "cvv";
  if (key === "source.name") return "cardHolder";
  if (
    key === "source.month" ||
    key === "source.year" ||
    key === "month" ||
    key === "year"
  ) {
    return "expiryDate";
  }
  return null;
}

export function firstMoyasarFormFieldError(
  data: Record<string, unknown>,
): { field: "cardNumber" | "expiryDate" | "cvv" | "cardHolder"; message: string } | null {
  const errors = data.errors;
  if (!errors || typeof errors !== "object") return null;
  for (const [key, val] of Object.entries(errors as Record<string, unknown>)) {
    const field = mapMoyasarFieldToForm(key);
    if (!field) continue;
    const msg = Array.isArray(val) ? String(val[0] ?? "") : String(val ?? "");
    if (msg.trim()) return { field, message: msg.trim() };
  }
  return null;
}

const MOYASAR_MESSAGE_AR: Record<string, Record<string, string>> = {
  cardNumber: {
    "The value must be a proper credit/debit card number.": "رقم البطاقة غير صالح",
  },
  expiryDate: {
    "must be greater than or equal to 2026": "سنة الانتهاء يجب أن تكون 2026 أو أحدث",
  },
};

export function localizeMoyasarFieldMessage(
  field: "cardNumber" | "expiryDate" | "cvv" | "cardHolder",
  message: string,
): string {
  const exact = MOYASAR_MESSAGE_AR[field]?.[message];
  if (exact) return exact;
  if (field === "cardNumber" && /proper credit\/debit card/i.test(message)) {
    return "رقم البطاقة غير صالح";
  }
  if (field === "expiryDate" && /greater than or equal to/i.test(message)) {
    return "تاريخ الانتهاء غير صالح — اختر شهراً وسنة لاحقين";
  }
  return message;
}
