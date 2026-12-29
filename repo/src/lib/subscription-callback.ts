export function withSubscriptionReturnQuery(
  callbackBaseUrl: string,
  ctx: { package_id: string; plan: string; coupon_code?: string },
): string {
  const base = `${callbackBaseUrl ?? ""}`.trim();
  if (!base) return base;
  try {
    const u = base.startsWith("http")
      ? new URL(base)
      : new URL(
          base,
          typeof window !== "undefined"
            ? window.location.origin
            : "https://7-l-website-next.vercel.app",
        );
    if (!u.pathname.endsWith("/")) {
      u.pathname = `${u.pathname}/`;
    }
    u.searchParams.set("package_id", ctx.package_id);
    u.searchParams.set("plan", ctx.plan || ".......");
    if (ctx.coupon_code?.trim())
      u.searchParams.set("coupon_code", ctx.coupon_code.trim());
    return u.toString();
  } catch {
    return base;
  }
}
