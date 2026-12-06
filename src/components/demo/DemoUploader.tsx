"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { ArrowRight, CalendarDays, ListChecks, Lock, UploadCloud } from "lucide-react";
import { Button } from "@/components/ui/Button";
import type { DemoPreview } from "@/lib/demo/guard";

const MAX_BYTES = 4 * 1024 * 1024;
const DAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
const TURNSTILE_SITE_KEY = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY;

type State =
  | { phase: "idle" }
  | { phase: "working" }
  | { phase: "done"; preview: DemoPreview }
  | { phase: "error"; message: string; signup?: boolean };

export function DemoUploader() {
  const inputRef = useRef<HTMLInputElement>(null);
  const formRef = useRef<HTMLFormElement>(null);
  const [fileName, setFileName] = useState<string | null>(null);
  const [state, setState] = useState<State>({ phase: "idle" });

  function onPick(file: File | undefined) {
    setFileName(file?.name ?? null);
    setState({ phase: "idle" });
  }

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    const file = inputRef.current?.files?.[0];
    if (!file) return setState({ phase: "error", message: "Choose a PDF file first." });
    if (file.type !== "application/pdf") return setState({ phase: "error", message: "Please choose a PDF file." });
    if (file.size > MAX_BYTES) {
      return setState({ phase: "error", message: "That PDF is over 4 MB. Create a free account to upload files up to 15 MB.", signup: true });
    }

    setState({ phase: "working" });
    try {
      const res = await fetch("/api/demo/extract", { method: "POST", body: new FormData(formRef.current!) });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        return setState({ phase: "error", message: data.error ?? "Something went wrong. Please try again.", signup: Boolean(data.signup) || res.status === 413 });
      }
      setState({ phase: "done", preview: data as DemoPreview });
    } catch {
      setState({ phase: "error", message: "Upload failed. Check your connection and try again." });
    }
  }

  return (
    <div className="flex w-full max-w-2xl flex-col gap-6">
      {state.phase !== "done" && (
        <form ref={formRef} onSubmit={onSubmit} className="flex flex-col gap-4">
          <label
            htmlFor="demo-file"
            className="flex cursor-pointer flex-col items-center gap-3 rounded-2xl border-2 border-dashed border-stone-300 bg-white px-6 py-12 text-center transition-colors hover:border-clay-400 focus-within:border-clay-500"
          >
            <UploadCloud className="h-8 w-8 text-stone-400" />
            <span className="text-sm text-stone-600">{fileName ?? "Click to choose a syllabus PDF (up to 4 MB)"}</span>
            <input
              ref={inputRef}
              id="demo-file"
              name="file"
              type="file"
              accept="application/pdf"
              className="sr-only"
              onChange={(e) => onPick(e.target.files?.[0])}
            />
          </label>
          {TURNSTILE_SITE_KEY && <TurnstileWidget siteKey={TURNSTILE_SITE_KEY} />}
          <Button type="submit" disabled={state.phase === "working" || !fileName} className="py-3">
            {state.phase === "working" ? "Reading your syllabus..." : "Show me my schedule"}
          </Button>
          <p className="text-center text-xs text-stone-500" aria-live="polite">
            {state.phase === "working"
              ? "Claude is reading your syllabus. This usually takes under a minute."
              : "No account needed. Your PDF is sent to Claude to read, is not saved, and is discarded when the preview is done."}
          </p>
          {state.phase === "error" && (
            <div role="alert" className="rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
              {state.message}
              {state.signup && (
                <div className="mt-3">
                  <Link href="/signup?from=try-limit" className="font-medium text-clay-700 underline">Create a free account</Link>
                </div>
              )}
            </div>
          )}
        </form>
      )}

      {state.phase === "done" && <Results preview={state.preview} onReset={() => { setState({ phase: "idle" }); setFileName(null); if (inputRef.current) inputRef.current.value = ""; }} />}
    </div>
  );
}

function Results({ preview, onReset }: { preview: DemoPreview; onReset: () => void }) {
  const { course, schedule, events, tasks, totals } = preview;
  const hiddenEvents = Math.max(0, totals.events - events.length);
  const hiddenTasks = Math.max(0, totals.tasks - tasks.length);
  const hiddenSchedule = Math.max(0, totals.schedule - schedule.length);
  const hidden = hiddenEvents + hiddenTasks + hiddenSchedule;
  const found = totals.schedule + totals.events + totals.tasks;

  return (
    <div className="flex flex-col gap-5" aria-live="polite">
      <div className="rounded-2xl border border-stone-200 bg-white p-6">
        <p className="text-xs font-medium tracking-wide text-clay-600 uppercase">Here&apos;s what Claude found</p>
        <h2 className="mt-1 font-serif text-2xl font-medium text-stone-900">{course.name || "Your course"}</h2>
        <p className="text-sm text-stone-500">{[course.code, course.term].filter(Boolean).join(" · ")}</p>
        <p className="mt-3 text-sm text-stone-600">
          {found} dated item{found === 1 ? "" : "s"}: {totals.schedule} weekly meeting{totals.schedule === 1 ? "" : "s"}, {totals.events} exam/event{totals.events === 1 ? "" : "s"}, {totals.tasks} assignment{totals.tasks === 1 ? "" : "s"}.
        </p>
      </div>

      <Section icon={<CalendarDays className="h-4 w-4" />} title="Weekly meetings" empty={schedule.length === 0}>
        {schedule.map((s, i) => (
          <li key={i} className="flex justify-between gap-4">
            <span>{DAYS[s.dayOfWeek] ?? "?"} {s.startTime}–{s.endTime}</span>
            <span className="text-stone-500">{s.location}</span>
          </li>
        ))}
      </Section>
      <Section icon={<CalendarDays className="h-4 w-4" />} title="Exams and key dates" empty={events.length === 0}>
        {events.map((e, i) => (
          <li key={i} className="flex justify-between gap-4">
            <span>{e.title}</span>
            <span className="shrink-0 text-stone-500">{e.date} {e.time}</span>
          </li>
        ))}
      </Section>
      <Section icon={<ListChecks className="h-4 w-4" />} title="Assignments" empty={tasks.length === 0}>
        {tasks.map((t, i) => (
          <li key={i} className="flex justify-between gap-4">
            <span>{t.title}</span>
            <span className="shrink-0 text-stone-500">{t.dueDate} {t.dueTime}</span>
          </li>
        ))}
      </Section>

      <div className="rounded-2xl bg-stone-900 p-7 text-center">
        <Lock className="mx-auto h-5 w-5 text-clay-300" />
        <h3 className="mt-2 text-xl font-medium text-white">
          {hidden > 0 ? `${hidden} more item${hidden === 1 ? "" : "s"} are ready for you` : "Save it and sync it to your calendar"}
        </h3>
        <p className="mx-auto mt-2 max-w-md text-sm text-stone-300">
          This preview shows only the first few items and isn&apos;t saved. A free account lets you review and edit every date, keep it, add all your classes, and sync to Google, Apple, or Outlook Calendar.
        </p>
        <Link href="/signup?from=try-demo" className="mt-5 inline-block">
          <Button className="px-6 py-3 text-base">
            Create a free account
            <ArrowRight className="h-4 w-4" />
          </Button>
        </Link>
        <p className="mt-3 text-xs text-stone-400">You&apos;ll upload the syllabus again after signing up. Nothing from this preview is stored.</p>
      </div>
      <button type="button" onClick={onReset} className="self-center text-sm text-stone-500 underline-offset-2 hover:text-stone-800 hover:underline">
        Try a different syllabus
      </button>
    </div>
  );
}

function Section({ icon, title, empty, children }: { icon: React.ReactNode; title: string; empty: boolean; children: React.ReactNode }) {
  return (
    <section className="rounded-2xl border border-stone-200 bg-white p-6">
      <h3 className="flex items-center gap-2 font-sans text-sm font-semibold text-stone-900">
        <span className="text-clay-500">{icon}</span>
        {title}
      </h3>
      {empty ? (
        <p className="mt-3 text-sm text-stone-500">Nothing dated found for this section.</p>
      ) : (
        <ul className="mt-3 flex flex-col gap-2 text-sm text-stone-700">{children}</ul>
      )}
    </section>
  );
}

/** Cloudflare Turnstile, rendered only when NEXT_PUBLIC_TURNSTILE_SITE_KEY is configured. */
function TurnstileWidget({ siteKey }: { siteKey: string }) {
  return (
    <>
      { }
      <script src="https://challenges.cloudflare.com/turnstile/v0/api.js" async defer />
      <div className="cf-turnstile self-center" data-sitekey={siteKey} />
    </>
  );
}
