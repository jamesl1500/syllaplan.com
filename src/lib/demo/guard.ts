import { createHash } from "node:crypto";
import { siteConfig } from "@/lib/site-config";
import type { SyllabusExtraction } from "@/lib/anthropic/schema";

/** Hard cap on the uploaded PDF. Real syllabi are almost always well under 2 MB. */
export const DEMO_MAX_FILE_BYTES = 4 * 1024 * 1024;
/** Multipart framing adds a little on top of the file itself. */
const DEMO_MAX_BODY_BYTES = DEMO_MAX_FILE_BYTES + 64 * 1024;

export const DEMO_IP_LIMIT = 3;
export const DEMO_IP_WINDOW_SECONDS = 24 * 60 * 60;
export const DEMO_GLOBAL_WINDOW_SECONDS = 24 * 60 * 60;

export function demoEnabled(env: Record<string, string | undefined> = process.env): boolean {
  return env.DEMO_ENABLED !== "false";
}

export function globalDailyLimit(env: Record<string, string | undefined> = process.env): number {
  const n = Number.parseInt(env.DEMO_DAILY_GLOBAL_LIMIT ?? "", 10);
  return Number.isFinite(n) && n > 0 ? n : 200;
}

type HeaderBag = { get(name: string): string | null };

/**
 * Best-effort client IP. Prefers headers set by the hosting platform (which
 * overwrite client-supplied values) over the leftmost X-Forwarded-For entry,
 * which is client-controlled when no trusted proxy is in front. The global
 * daily cap is the backstop if this is ever spoofed.
 */
export function getClientIp(headers: HeaderBag): string {
  const candidate =
    headers.get("x-vercel-forwarded-for") ??
    headers.get("cf-connecting-ip") ??
    headers.get("x-real-ip") ??
    headers.get("x-forwarded-for")?.split(",")[0] ??
    "";
  const ip = candidate.trim().slice(0, 64);
  return ip || "unknown";
}

/** One-way, salted hash so raw IPs are never stored. */
export function hashIp(ip: string, salt = process.env.DEMO_HASH_SALT ?? "syllaplan-demo"): string {
  return createHash("sha256").update(`${salt}:${ip}`).digest("hex").slice(0, 32);
}

export type GuardResult = { ok: true } | { ok: false; status: number; error: string };

/**
 * Cheap checks done BEFORE the body is read or any money is spent:
 *  - same-origin only (blocks other sites' pages from driving our endpoint from visitors' browsers)
 *  - a declared, bounded Content-Length (so we never buffer an unbounded body)
 *  - multipart content type
 */
export function checkRequestShape(headers: HeaderBag, requestHost: string | null): GuardResult {
  const origin = headers.get("origin");
  if (!origin) return { ok: false, status: 403, error: "Forbidden." };
  let originHost: string;
  try {
    originHost = new URL(origin).host;
  } catch {
    return { ok: false, status: 403, error: "Forbidden." };
  }
  const allowed = new Set([new URL(siteConfig.url).host]);
  if (requestHost) allowed.add(requestHost);
  if (!allowed.has(originHost)) return { ok: false, status: 403, error: "Forbidden." };

  if (!(headers.get("content-type") ?? "").toLowerCase().startsWith("multipart/form-data")) {
    return { ok: false, status: 415, error: "Please upload a PDF file." };
  }

  const lengthHeader = headers.get("content-length");
  const length = lengthHeader === null ? NaN : Number(lengthHeader);
  if (!Number.isInteger(length) || length <= 0) {
    return { ok: false, status: 411, error: "Please upload a PDF file." };
  }
  if (length > DEMO_MAX_BODY_BYTES) {
    return { ok: false, status: 413, error: "That PDF is too large for the demo (max 4 MB). Sign up to upload files up to 15 MB." };
  }
  return { ok: true };
}

export function validatePdf(file: unknown, bytes?: Uint8Array): GuardResult {
  if (!(file instanceof File)) return { ok: false, status: 400, error: "Please upload a PDF file." };
  if (file.size === 0) return { ok: false, status: 400, error: "That file is empty." };
  if (file.size > DEMO_MAX_FILE_BYTES) {
    return { ok: false, status: 413, error: "That PDF is too large for the demo (max 4 MB). Sign up to upload files up to 15 MB." };
  }
  if (file.type !== "application/pdf") return { ok: false, status: 400, error: "Please upload a PDF file." };
  if (bytes) {
    const head = Buffer.from(bytes.subarray(0, 5)).toString("latin1");
    if (head !== "%PDF-") return { ok: false, status: 400, error: "That file doesn't look like a valid PDF." };
  }
  return { ok: true };
}

// ---- Output shaping -------------------------------------------------------
// Whatever a (possibly adversarial) PDF makes the model say is untrusted. It's
// schema-validated upstream, rendered by React as escaped text, and additionally
// bounded and stripped of control characters here before it leaves the server.

const PREVIEW_LIMITS = { schedule: 6, events: 6, tasks: 6 } as const;
const MAX_TEXT = 160;

export function cleanText(value: string | undefined, max = MAX_TEXT): string {
   
  return (value ?? "").replace(/[\u0000-\u001f\u007f]/g, " ").replace(/\s+/g, " ").trim().slice(0, max);
}

export type DemoPreview = {
  course: { name: string; code: string; term: string };
  schedule: { dayOfWeek: number; startTime: string; endTime: string; location: string }[];
  events: { type: string; title: string; date: string; time: string }[];
  tasks: { title: string; dueDate: string; dueTime: string }[];
  totals: { schedule: number; events: number; tasks: number };
};

export function buildPreview(x: SyllabusExtraction): DemoPreview {
  return {
    course: { name: cleanText(x.course.name), code: cleanText(x.course.code, 40), term: cleanText(x.course.term, 40) },
    schedule: x.schedule.slice(0, PREVIEW_LIMITS.schedule).map((s) => ({
      dayOfWeek: s.dayOfWeek,
      startTime: cleanText(s.startTime, 8),
      endTime: cleanText(s.endTime, 8),
      location: cleanText(s.location, 60),
    })),
    events: x.events.slice(0, PREVIEW_LIMITS.events).map((e) => ({
      type: e.type,
      title: cleanText(e.title),
      date: cleanText(e.date, 10),
      time: e.allDay ? "" : cleanText(e.startTime, 8),
    })),
    tasks: x.tasks.slice(0, PREVIEW_LIMITS.tasks).map((t) => ({
      title: cleanText(t.title),
      dueDate: cleanText(t.dueDate, 10),
      dueTime: cleanText(t.dueTime, 8),
    })),
    totals: { schedule: x.schedule.length, events: x.events.length, tasks: x.tasks.length },
  };
}
