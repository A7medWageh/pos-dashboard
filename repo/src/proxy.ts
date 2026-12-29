import { NextRequest, NextResponse } from "next/server";

const protectedPaths = ["/profile", "/edit-profile"];
const guestOnlyPaths = [
  "/login",
  "/register",
  "/forgot-password",
  "/otp",
  "/reset-password",
];

function stripLegacyLocalePrefix(pathname: string): string {
  const segments = pathname.split("/").filter(Boolean);
  if (segments[0] === "ar") {
    return `/${segments.slice(1).join("/")}` || "/";
  }
  return pathname;
}

function pathMatches(pathname: string, paths: string[]): boolean {
  const clean = stripLegacyLocalePrefix(pathname).replace(/\/+$/, "") || "/";
  return paths.some((p) => clean === p || clean.startsWith(`${p}/`));
}

export default function proxy(request: NextRequest) {
  const pathname = request.nextUrl.pathname;
  const normalizedPath = stripLegacyLocalePrefix(pathname);

  if (normalizedPath !== pathname) {
    const url = request.nextUrl.clone();
    url.pathname = normalizedPath;
    return NextResponse.redirect(url);
  }

  const token =
    request.cookies.get("accessToken")?.value ??
    request.cookies.get("auth_token")?.value;
  const isAuthenticated = Boolean(token);
  const isProtected = pathMatches(pathname, protectedPaths);
  const isGuestOnly = pathMatches(pathname, guestOnlyPaths);

  if (isProtected && !isAuthenticated) {
    return NextResponse.redirect(new URL("/login", request.url));
  }

  if (isGuestOnly && isAuthenticated) {
    return NextResponse.redirect(new URL("/", request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/((?!api|proxy-api|_next|_vercel|.*\\..*).*)"],
};
