// @vitest-environment node
import { beforeEach, describe, expect, it, vi } from "vitest";

vi.mock("server-only", () => ({}));
const extractSyllabus = vi.fn();
const hit = vi.fn();
const verifyTurnstile = vi.fn();
vi.mock("@/lib/anthropic/extract-syllabus", () => ({ extractSyllabus }));
vi.mock("@/lib/demo/rate-limit", () => ({ hit }));
vi.mock("@/lib/demo/turnstile", () => ({ turnstileRequired: () => turnstileOn, verifyTurnstile }));

let turnstileOn = false;
const { POST } = await import("./route");

import { siteConfig } from "@/lib/site-config";

const ORIGIN = new URL(siteConfig.url).origin;
function req(opts: { file?: File | string | null; origin?: string | null; extra?: Record<string, string> } = {}) {
  const form = new FormData();
  const file = opts.file === undefined ? new File(["%PDF-1.7 hello"], "s.pdf", { type: "application/pdf" }) : opts.file;
  if (file !== null) form.set("file", file);
  for (const [k, v] of Object.entries(opts.extra ?? {})) form.set(k, v);
  const probe = new Request("http://x/", { method: "POST", body: form });
  return probe.arrayBuffer().then((buf) => {
    const headers: Record<string, string> = {
      "content-type": probe.headers.get("content-type")!,
      "content-length": String(buf.byteLength),
      "x-real-ip": "9.9.9.9",
    };
    if (opts.origin !== null) headers.origin = opts.origin ?? ORIGIN;
    return new Request("http://localhost/api/demo/extract", { method: "POST", headers, body: buf });
  });
}

const extraction = {
  course: { name: "Bio 101", code: "BIO 101", term: "Fall 2026" },
  schedule: [{ dayOfWeek: 2, startTime: "10:00", endTime: "11:15", location: "Hall" }],
  events: [{ type: "exam", title: "Midterm", date: "2026-10-10", allDay: true }],
  tasks: [{ title: "Lab 1", dueDate: "2026-09-15" }],
};

beforeEach(() => {
  vi.clearAllMocks();
  turnstileOn = false;
  hit.mockResolvedValue("ok");
  extractSyllabus.mockResolvedValue(extraction);
  verifyTurnstile.mockResolvedValue(true);
  vi.spyOn(console, "error").mockImplementation(() => {});
});

describe("POST /api/demo/extract", () => {
  it("returns a limited preview and never stores or echoes the file", async () => {
    const res = await POST(await req());
    expect(res.status).toBe(200);
    expect(res.headers.get("cache-control")).toBe("no-store");
    const json = await res.json();
    expect(json.course.name).toBe("Bio 101");
    expect(json.totals).toEqual({ schedule: 1, events: 1, tasks: 1 });
    expect(extractSyllabus).toHaveBeenCalledWith(expect.any(String), expect.objectContaining({ thinking: false, maxTokens: 4000 }));
  });

  it("rejects cross-origin and origin-less requests without spending anything", async () => {
    for (const origin of ["https://evil.example", null]) {
      const res = await POST(await req({ origin }));
      expect(res.status).toBe(403);
    }
    expect(hit).not.toHaveBeenCalled();
    expect(extractSyllabus).not.toHaveBeenCalled();
  });

  it("rejects non-PDFs before the rate limiter or the model", async () => {
    const bad = new File(["MZ not a pdf"], "x.pdf", { type: "application/pdf" });
    expect((await POST(await req({ file: bad }))).status).toBe(400);
    expect((await POST(await req({ file: null }))).status).toBe(400);
    expect(hit).not.toHaveBeenCalled();
    expect(extractSyllabus).not.toHaveBeenCalled();
  });

  it("returns 429 with a signup hint when the per-IP limit is hit, and does not call the model", async () => {
    hit.mockResolvedValueOnce("limited");
    const res = await POST(await req());
    expect(res.status).toBe(429);
    expect((await res.json()).signup).toBe(true);
    expect(extractSyllabus).not.toHaveBeenCalled();
    expect(hit).toHaveBeenCalledTimes(1); // a blocked IP must not burn the global budget
  });

  it("returns 429 when the global daily budget is exhausted", async () => {
    hit.mockResolvedValueOnce("ok").mockResolvedValueOnce("limited");
    expect((await POST(await req())).status).toBe(429);
    expect(extractSyllabus).not.toHaveBeenCalled();
  });

  it("fails closed when the limiter is unavailable", async () => {
    hit.mockResolvedValueOnce("error");
    expect((await POST(await req())).status).toBe(503);
    expect(extractSyllabus).not.toHaveBeenCalled();
  });

  it("enforces Turnstile when configured", async () => {
    turnstileOn = true;
    verifyTurnstile.mockResolvedValueOnce(false);
    expect((await POST(await req())).status).toBe(403);
    expect(extractSyllabus).not.toHaveBeenCalled();
    verifyTurnstile.mockResolvedValueOnce(true);
    expect((await POST(await req({ extra: { "cf-turnstile-response": "tok" } }))).status).toBe(200);
  });

  it("hides upstream failure details from anonymous callers", async () => {
    extractSyllabus.mockRejectedValueOnce(new Error("Anthropic 401 invalid x-api-key sk-secret"));
    const res = await POST(await req());
    expect(res.status).toBe(502);
    expect(JSON.stringify(await res.json())).not.toMatch(/sk-secret|Anthropic|401/);
  });

  it("honours the kill switch", async () => {
    vi.stubEnv("DEMO_ENABLED", "false");
    expect((await POST(await req())).status).toBe(503);
    expect(extractSyllabus).not.toHaveBeenCalled();
    vi.unstubAllEnvs();
  });
});
