import { describe, expect, it } from "vitest";
import { hasAuthCookie, isAuthRoute, isProtectedRoute, needsSessionCheck } from "./proxy-routes";

const anon: string[] = [];
const authed = ["sb-abc-auth-token.0", "sb-abc-auth-token.1"];

describe("proxy route rules", () => {
  it("detects chunked Supabase auth cookies", () => {
    expect(hasAuthCookie(authed)).toBe(true);
    expect(hasAuthCookie(["sb-abc-auth-token-code-verifier", "theme"])).toBe(true);
    expect(hasAuthCookie(["theme", "_ga"])).toBe(false);
  });

  it("skips Supabase for public marketing pages", () => {
    for (const p of ["/pricing", "/try", "/how-it-works", "/for/college-students", "/use-cases/assignment-tracker", "/guides", "/guides/how-to-read-a-syllabus", "/privacy", "/terms"]) {
      expect(needsSessionCheck(p, anon)).toBe(false);
      expect(needsSessionCheck(p, authed)).toBe(false);
    }
  });

  it("only checks the homepage for visitors with a session cookie", () => {
    expect(needsSessionCheck("/", anon)).toBe(false);
    expect(needsSessionCheck("/", authed)).toBe(true);
  });

  it("always checks protected, auth, and session-reading routes", () => {
    for (const p of ["/classes", "/classes/abc/calendar", "/login", "/signup", "/account", "/api/syllabi/upload", "/verify-email"]) {
      expect(needsSessionCheck(p, anon)).toBe(true);
    }
  });

  it("does not confuse look-alike prefixes", () => {
    expect(isProtectedRoute("/classesfoo")).toBe(false);
    expect(isAuthRoute("/signup-tips")).toBe(false);
    expect(isProtectedRoute("/classes/upload")).toBe(true);
  });
});
