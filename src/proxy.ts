import { betterFetch } from "@better-fetch/fetch";
import type { Session, User } from "better-auth/types";
import { NextResponse, type NextRequest } from "next/server";

export async function proxy(request: NextRequest) {
  const { data } = await betterFetch<{ session: Session; user: User }>(
    "/api/auth/get-session",
    {
      baseURL: request.nextUrl.origin,
      headers: {
        cookie: request.headers.get("cookie") || "",
      },
    },
  );

  const path = request.nextUrl.pathname;

  // Admin auth pages that should NOT be protected
  const adminAuthRoutes = ["/admin/login", "/admin/register", "/admin/forgot-password", "/admin/reset-password"];
  const isAdminAuthRoute = adminAuthRoutes.some((route) => path === route);

  // Protect Admin routes (RBAC) — but allow admin auth pages through
  if (path.startsWith("/admin") && !isAdminAuthRoute) {
    if (!data?.user) {
      return NextResponse.redirect(new URL("/admin/login", request.url));
    }
    // Note: To properly enforce RBAC you would check session.user.role === 'ADMIN'.
    // BetterAuth standard session object provides user. Assuming role is exposed or extending it.
    // If not injected into the JWT/session by Better Auth directly, you might need a DB lookup or plugin.
    // Assuming role exists on user object for now:
    if ((data.user as any)?.role !== "ADMIN") {
      return NextResponse.redirect(new URL("/", request.url));
    }
  }

  // Protect User Portal / Checkout routes
  const protectedRoutes = ["/checkout", "/orders", "/profile"];
  const isProtected = protectedRoutes.some((route) => path.startsWith(route));

  if (isProtected && !data?.user) {
    return NextResponse.redirect(new URL("/login", request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/admin/:path*", "/checkout/:path*", "/orders/:path*", "/profile/:path*"],
};
