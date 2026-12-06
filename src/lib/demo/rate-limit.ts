import "server-only";
import { createAdminClient } from "@/lib/supabase/admin";

/** Daily cap on AI extractions (uploads + re-parses) per signed-in account. */
export const USER_EXTRACTIONS_PER_DAY = 30;

/**
 * Per-account cost guard for authenticated endpoints. Returns false only when the account is over
 * its daily cap. Unlike the anonymous demo this FAILS OPEN on limiter errors, so a signed-in
 * student's core workflow never breaks because of the abuse-protection layer.
 */
export async function userMayExtract(userId: string): Promise<boolean> {
  return (await hit(`user:${userId}`, USER_EXTRACTIONS_PER_DAY, 24 * 60 * 60)) !== "limited";
}

export type LimitResult = "ok" | "limited" | "error";

/**
 * Atomic check-and-increment backed by public.demo_rate_limit_hit (service role only).
 * FAILS CLOSED: if the limiter can't be reached, the caller must refuse the request,
 * because an unmetered public endpoint that spends API credits is the worse failure.
 */
export async function hit(key: string, limit: number, windowSeconds: number): Promise<LimitResult> {
  try {
    const { data, error } = await createAdminClient().rpc("demo_rate_limit_hit", {
      p_key: key,
      p_limit: limit,
      p_window_seconds: windowSeconds,
    });
    if (error) {
      console.error("[rate-limit] rpc failed:", error.message);
      return "error";
    }
    return data === true ? "ok" : "limited";
  } catch (err) {
    console.error("[rate-limit] unexpected failure:", err instanceof Error ? err.message : err);
    return "error";
  }
}
