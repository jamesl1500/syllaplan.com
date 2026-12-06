export const PROTECTED_PREFIXES = ["/classes"];
export const AUTH_PREFIXES = ["/login", "/signup"];
/** Routes that read the session server-side, so the proxy must refresh the auth cookie for them. */
const SESSION_PREFIXES = ["/account", "/api/syllabi", "/verify-email"];

const matches = (pathname: string, prefixes: string[]) =>
  prefixes.some((p) => pathname === p || pathname.startsWith(`${p}/`));

export const isProtectedRoute = (pathname: string) => matches(pathname, PROTECTED_PREFIXES);
export const isAuthRoute = (pathname: string) => matches(pathname, AUTH_PREFIXES);

/** True when a Supabase auth cookie (possibly chunked) is present. Cheap, no network. */
export function hasAuthCookie(cookieNames: string[]): boolean {
  return cookieNames.some((n) => n.startsWith("sb-") && n.includes("-auth-token"));
}

/**
 * Whether the proxy needs to call Supabase (a network round-trip) for this request.
 * Public marketing pages skip it entirely so they stay fast and cacheable; the
 * homepage only pays the cost for visitors who actually have a session cookie
 * (to send them to their dashboard).
 */
export function needsSessionCheck(pathname: string, cookieNames: string[]): boolean {
  if (pathname === "/") return hasAuthCookie(cookieNames);
  return isProtectedRoute(pathname) || isAuthRoute(pathname) || matches(pathname, SESSION_PREFIXES);
}
