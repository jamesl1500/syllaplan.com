import { describe, expect, it } from "vitest";
import {
  DEMO_MAX_FILE_BYTES,
  buildPreview,
  checkRequestShape,
  cleanText,
  demoEnabled,
  getClientIp,
  globalDailyLimit,
  hashIp,
  validatePdf,
} from "./guard";
import { siteConfig } from "@/lib/site-config";

const h = (o: Record<string, string>) => ({ get: (k: string) => o[k.toLowerCase()] ?? null });
const siteOrigin = new URL(siteConfig.url).origin;
const good = { origin: siteOrigin, "content-type": "multipart/form-data; boundary=x", "content-length": "1000" };

describe("checkRequestShape", () => {
  it("accepts a same-origin multipart request with a bounded length", () => {
    expect(checkRequestShape(h(good), "localhost:3000").ok).toBe(true);
  });
  it("accepts the request's own host as origin", () => {
    expect(checkRequestShape(h({ ...good, origin: "http://localhost:3000" }), "localhost:3000").ok).toBe(true);
  });
  it("rejects missing, malformed, and foreign origins", () => {
    for (const origin of [undefined, "not a url", "https://evil.example", "null"]) {
      const headers = { ...good } as Record<string, string>;
      if (origin === undefined) delete headers.origin;
      else headers.origin = origin;
      const r = checkRequestShape(h(headers), "localhost:3000");
      expect(r.ok, String(origin)).toBe(false);
      if (!r.ok) expect(r.status).toBe(403);
    }
  });
  it("rejects non-multipart bodies", () => {
    const r = checkRequestShape(h({ ...good, "content-type": "application/json" }), null);
    expect(r).toMatchObject({ ok: false, status: 415 });
  });
  it("requires a positive integer Content-Length (no unbounded/chunked bodies)", () => {
    for (const v of [undefined, "0", "-5", "abc", "1.5"]) {
      const headers = { ...good } as Record<string, string>;
      if (v === undefined) delete headers["content-length"];
      else headers["content-length"] = v;
      expect(checkRequestShape(h(headers), null), String(v)).toMatchObject({ ok: false, status: 411 });
    }
  });
  it("rejects oversized bodies before they're read", () => {
    const r = checkRequestShape(h({ ...good, "content-length": String(DEMO_MAX_FILE_BYTES + 1_000_000) }), null);
    expect(r).toMatchObject({ ok: false, status: 413 });
  });
});

describe("validatePdf", () => {
  const pdf = (bytes: string, type = "application/pdf", size?: number) => {
    const f = new File([bytes], "a.pdf", { type });
    return size === undefined ? f : Object.defineProperty(f, "size", { value: size });
  };
  it("accepts a real PDF header", () => {
    const f = pdf("%PDF-1.7 content");
    expect(validatePdf(f, new TextEncoder().encode("%PDF-1.7 content")).ok).toBe(true);
  });
  it("rejects non-files, empty files, wrong MIME, and oversized files", () => {
    expect(validatePdf("nope")).toMatchObject({ ok: false, status: 400 });
    expect(validatePdf(pdf(""))).toMatchObject({ ok: false, status: 400 });
    expect(validatePdf(pdf("%PDF-", "text/plain"))).toMatchObject({ ok: false, status: 400 });
    expect(validatePdf(pdf("%PDF-", "application/pdf", DEMO_MAX_FILE_BYTES + 1))).toMatchObject({ ok: false, status: 413 });
  });
  it("rejects a file with a PDF MIME type but non-PDF bytes", () => {
    const r = validatePdf(pdf("MZ\x90 executable"), new TextEncoder().encode("MZ\x90 executable"));
    expect(r).toMatchObject({ ok: false, status: 400 });
  });
});

describe("client identity", () => {
  it("prefers platform headers over spoofable X-Forwarded-For", () => {
    expect(getClientIp(h({ "x-vercel-forwarded-for": "1.1.1.1", "x-forwarded-for": "6.6.6.6" }))).toBe("1.1.1.1");
    expect(getClientIp(h({ "x-forwarded-for": "2.2.2.2, 10.0.0.1" }))).toBe("2.2.2.2");
    expect(getClientIp(h({}))).toBe("unknown");
  });
  it("bounds header length", () => {
    expect(getClientIp(h({ "x-real-ip": "a".repeat(500) })).length).toBeLessThanOrEqual(64);
  });
  it("hashes IPs deterministically without exposing them", () => {
    const a = hashIp("1.2.3.4", "salt");
    expect(a).toBe(hashIp("1.2.3.4", "salt"));
    expect(a).not.toBe(hashIp("1.2.3.5", "salt"));
    expect(a).not.toBe(hashIp("1.2.3.4", "other"));
    expect(a).not.toContain("1.2.3.4");
    expect(a).toMatch(/^[0-9a-f]{32}$/);
  });
});

describe("configuration", () => {
  it("honours the kill switch", () => {
    expect(demoEnabled({})).toBe(true);
    expect(demoEnabled({ DEMO_ENABLED: "false" })).toBe(false);
  });
  it("parses the global limit with a safe default", () => {
    expect(globalDailyLimit({})).toBe(200);
    expect(globalDailyLimit({ DEMO_DAILY_GLOBAL_LIMIT: "50" })).toBe(50);
    for (const bad of ["0", "-1", "abc", ""]) expect(globalDailyLimit({ DEMO_DAILY_GLOBAL_LIMIT: bad })).toBe(200);
  });
});

describe("output sanitising", () => {
  it("strips control characters and bounds length", () => {
    expect(cleanText("a\u0000b\u001bc\n\td")).toBe("a b c d");
    expect(cleanText("x".repeat(1000)).length).toBe(160);
    expect(cleanText(undefined)).toBe("");
  });
  it("caps preview size but reports true totals", () => {
    const many = <T,>(n: number, f: (i: number) => T) => Array.from({ length: n }, (_, i) => f(i));
    const preview = buildPreview({
      course: { name: "Intro\u0000 to <script>alert(1)</script>", code: "X 101", term: "Fall" },
      schedule: many(20, () => ({ dayOfWeek: 1, startTime: "09:00", endTime: "10:00", location: "Room" })),
      events: many(20, (i) => ({ type: "exam" as const, title: `E${i}`, date: "2026-10-01", allDay: true })),
      tasks: many(40, (i) => ({ title: `T${i}`, dueDate: "2026-10-02" })),
    });
    expect(preview.schedule).toHaveLength(6);
    expect(preview.events).toHaveLength(6);
    expect(preview.tasks).toHaveLength(6);
    expect(preview.totals).toEqual({ schedule: 20, events: 20, tasks: 40 });
    expect(preview.course.name).not.toContain("\u0000");
  });
});
