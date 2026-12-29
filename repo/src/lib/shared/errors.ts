interface ErrorEnvelope {
  data?: { message?: string; body?: Record<string, string[] | string> };
  message?: string;
}

export function formatApiErrorMessage(err: unknown): string {
  const e = err as ErrorEnvelope;
  const d = e?.data;
  if (!d) return e?.message?.trim() || "Request failed";
  if (typeof d.message === "string" && d.message.trim()) return d.message;
  if (d.body && typeof d.body === "object") {
    const parts: string[] = [];
    for (const v of Object.values(d.body)) {
      if (Array.isArray(v)) parts.push(...v.map(String));
      else if (typeof v === "string") parts.push(v);
    }
    if (parts.length) return parts.join(" ");
  }
  return e?.message?.trim() || "Request failed";
}
