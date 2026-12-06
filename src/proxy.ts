import { type NextRequest, NextResponse } from "next/server";
import { createServerClient } from "@supabase/ssr";

import { hasAuthCookie, isAuthRoute, isProtectedRoute, needsSessionCheck } from "@/lib/proxy-routes";

export async function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const cookieNames = request.cookies.getAll().map((c) => c.name);

  // Public pages: no Supabase round-trip, so they stay fast and cache-friendly.
  if (!needsSessionCheck(pathname, cookieNames)) {
    return NextResponse.next({ request });
  }

  let supabaseResponse = NextResponse.next({ request });

  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY!,
    {
      cookies: {
        getAll() {
          return request.cookies.getAll();
        },
        setAll(cookiesToSet) {
          cookiesToSet.forEach(({ name, value }) =>
            request.cookies.set(name, value),
          );
          supabaseResponse = NextResponse.next({ request });
          cookiesToSet.forEach(({ name, value, options }) =>
            supabaseResponse.cookies.set(name, value, options),
          );
        },
      },
    },
  );

  // Optimistic check only — real authorization happens in the DAL,
  // Server Actions, Route Handlers, and RLS policies.
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user && isProtectedRoute(pathname)) {
    const url = request.nextUrl.clone();
    url.pathname = "/login";
    return NextResponse.redirect(url);
  }

  // Signed-in visitors skip the marketing homepage and land on their classes.
  if (user && (isAuthRoute(pathname) || (pathname === "/" && hasAuthCookie(cookieNames)))) {
    const url = request.nextUrl.clone();
    url.pathname = "/classes";
    return NextResponse.redirect(url);
  }

  return supabaseResponse;
}

export const config = {
  matcher: [
    "/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)",
  ],
};
