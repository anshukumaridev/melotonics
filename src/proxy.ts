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


  const adminAuthRoutes = ["/admin/login", "/admin/register", "/admin/forgot-password", "/admin/reset-password"];
  const isAdminAuthRoute = adminAuthRoutes.some((route) => path === route);


  if (path.startsWith("/admin") && !isAdminAuthRoute) {
    if (!data?.user) {
      return NextResponse.redirect(new URL("/admin/login", request.url));
    }

    if ((data.user as any)?.role !== "ADMIN") {
      return NextResponse.redirect(new URL("/", request.url));
    }
  }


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
