export const runtime = "nodejs";
export const maxDuration = 60;

import { NextResponse } from "next/server";
import { extractSyllabus } from "@/lib/anthropic/extract-syllabus";
import {
  DEMO_GLOBAL_WINDOW_SECONDS,
  DEMO_IP_LIMIT,
  DEMO_IP_WINDOW_SECONDS,
  buildPreview,
  checkRequestShape,
  demoEnabled,
  getClientIp,
  globalDailyLimit,
  hashIp,
  validatePdf,
} from "@/lib/demo/guard";
import { hit } from "@/lib/demo/rate-limit";
import { turnstileRequired, verifyTurnstile } from "@/lib/demo/turnstile";

const DEMO_MODEL = process.env.ANTHROPIC_DEMO_MODEL ?? "claude-sonnet-5-5";
const NO_STORE = { "Cache-Control": "no-store" } as const;

const fail = (status: number, error: string, extra?: Record<string, unknown>) =>
  NextResponse.json({ error, ...extra }, { status, headers: NO_STORE });

/**
 * Public, unauthenticated demo: reads a syllabus PDF and returns a LIMITED preview.
 * Nothing is stored, no file name or content is logged, and the PDF only lives in memory
 * for the duration of the request.
 *
 * Defense in depth (cheapest checks first, money is only spent at the very end):
 *  1. kill switch  2. same-origin + bounded Content-Length  3. optional Turnstile bot check
 *  4. PDF validation (size, MIME, magic bytes)  5. per-IP daily limit  6. global daily budget
 *  7. fail-closed if the limiter is unavailable  8. bounded, sanitized output
 */
export async function POST(request: Request) {
  if (!demoEnabled()) return fail(503, "The demo is temporarily unavailable. Please sign up to try Syllaplan.");

  const shape = checkRequestShape(request.headers, request.headers.get("host"));
  if (!shape.ok) return fail(shape.status, shape.error);

  const ip = getClientIp(request.headers);

  let form: FormData;
  try {
    form = await request.formData();
  } catch {
    return fail(400, "Please upload a PDF file.");
  }

  if (turnstileRequired() && !(await verifyTurnstile(form.get("cf-turnstile-response"), ip))) {
    return fail(403, "We couldn't verify you're human. Please refresh and try again.");
  }

  const file = form.get("file");
  const typeCheck = validatePdf(file);
  if (!typeCheck.ok) return fail(typeCheck.status, typeCheck.error);

  const bytes = new Uint8Array(await (file as File).arrayBuffer());
  const pdfCheck = validatePdf(file, bytes);
  if (!pdfCheck.ok) return fail(pdfCheck.status, pdfCheck.error);

  const ipResult = await hit(`ip:${hashIp(ip)}`, DEMO_IP_LIMIT, DEMO_IP_WINDOW_SECONDS);
  if (ipResult === "error") return fail(503, "The demo is temporarily unavailable. Please try again later or sign up.");
  if (ipResult === "limited") {
    return fail(429, "You've used today's free demo uploads. Create a free account to keep going.", { signup: true });
  }

  const globalResult = await hit(`global:${new Date().toISOString().slice(0, 10)}`, globalDailyLimit(), DEMO_GLOBAL_WINDOW_SECONDS);
  if (globalResult === "error") return fail(503, "The demo is temporarily unavailable. Please try again later or sign up.");
  if (globalResult === "limited") {
    return fail(429, "The demo is at capacity for today. Create a free account to try Syllaplan now.", { signup: true });
  }

  try {
    const extraction = await extractSyllabus(Buffer.from(bytes).toString("base64"), {
      model: DEMO_MODEL,
      maxTokens: 4000,
      thinking: false,
    });
    return NextResponse.json(buildPreview(extraction), { headers: NO_STORE });
  } catch {
    // extractSyllabus already logged the details server-side; never leak them to anonymous callers.
    return fail(502, "We couldn't read that PDF. Try another syllabus, or sign up to retry with full-size files.");
  }
}
