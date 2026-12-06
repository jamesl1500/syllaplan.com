/**
 * Validates a post-login redirect target. Only same-site absolute paths are allowed;
 * anything that could leave the site ("https://evil.com", "//evil.com", "/\evil.com",
 * "javascript:...") falls back to the default.
 */
export function safeNextPath(next: string | null | undefined, fallback = "/classes"): string {
  if (!next || next.length > 2048) return fallback;
  if (!next.startsWith("/") || next.startsWith("//") || next.includes("\\")) return fallback;
   
  if (/[\u0000-\u001f\u007f]/.test(next)) return fallback;
  try {
    const url = new URL(next, "http://localhost");
    if (url.origin !== "http://localhost") return fallback;
  } catch {
    return fallback;
  }
  return next;
}
