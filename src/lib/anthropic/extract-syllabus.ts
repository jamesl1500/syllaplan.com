import "server-only";
import Anthropic from "@anthropic-ai/sdk";
import {
  SYLLABUS_EXTRACTION_TOOL,
  syllabusExtractionSchema,
  type SyllabusExtraction,
} from "./schema";

// Created lazily so importing this module (e.g. during `next build`) never requires the key.
// Reads ANTHROPIC_API_KEY — server-only, never exposed to the client.
let client: Anthropic | undefined;
function getClient(): Anthropic {
  return (client ??= new Anthropic());
}

export const SYLLABUS_MODEL =
  process.env.ANTHROPIC_SYLLABUS_MODEL ?? "claude-opus-4-8";

// Students upload syllabi from undergraduate, graduate, doctoral, and professional
// (MBA, law, nursing, medical) programs. Graduate documents are denser and use different
// vocabulary, so the prompt spells out what counts as an event vs. a task.
const EXTRACTION_SYSTEM_PROMPT = [
  "You extract calendar data from course syllabi for students in undergraduate, graduate, doctoral, and professional programs (e.g. MBA, law, nursing, medicine).",
  "Only record dates actually stated in the document. Never invent or guess a date; if a date is vague (e.g. 'finals week', 'TBD'), omit it.",
  "Meeting patterns: record every distinct recurring session (lecture, seminar, lab, section, studio, simulation) as its own schedule entry, with its own time and room.",
  "Events: exams (midterms, finals, quizzes, comprehensive/qualifying exams), holidays, and no-class days.",
  "Tasks: anything a student must submit or do by a date: papers, problem sets, reading responses, proposals and drafts, presentations, discussion-leading turns, group-project milestones, lab reports, case write-ups, memos, clinical paperwork. Include dated readings only when the syllabus ties them to a specific due date.",
  "When the syllabus gives a date without a year, infer it from the term. Use 24-hour times. If the syllabus gives a multi-week schedule table, capture each dated deliverable in it.",
].join("\n");

export type ExtractOptions = {
  model?: string;
  maxTokens?: number;
  /** Adaptive thinking improves accuracy on dense syllabi but costs more; the public demo turns it off. */
  thinking?: boolean;
};

export async function extractSyllabus(
  pdfBase64: string,
  { model = SYLLABUS_MODEL, maxTokens = 8000, thinking = true }: ExtractOptions = {},
): Promise<SyllabusExtraction> {
  console.log(
    `[extractSyllabus] calling Anthropic model=${model} pdfBytes=${Math.round((pdfBase64.length * 3) / 4)}`,
  );

  // Streamed rather than a single blocking call: a large PDF plus adaptive
  // thinking can go a while with no bytes in flight, which is exactly what
  // trips idle-connection resets on proxies/AV between here and Anthropic
  // (this is what caused the earlier ECONNRESET) — streaming keeps data
  // flowing throughout the request.
  let response;
  try {
    const stream = getClient().messages.stream({
      model,
      max_tokens: maxTokens,
      ...(thinking ? { thinking: { type: "adaptive" as const } } : {}),
      system: EXTRACTION_SYSTEM_PROMPT,
      tools: [SYLLABUS_EXTRACTION_TOOL],
      tool_choice: { type: "tool", name: "record_syllabus_extraction" },
      messages: [
        {
          role: "user",
          content: [
            {
              type: "document",
              source: { type: "base64", media_type: "application/pdf", data: pdfBase64 },
            },
            {
              type: "text",
              text: "Extract the course schedule, calendar dates, and graded work or deliverables from this syllabus.",
            },
          ],
        },
      ],
    });
    response = await stream.finalMessage();
  } catch (err) {
    if (err instanceof Anthropic.APIError) {
      console.error(
        `[extractSyllabus] Anthropic API error: status=${err.status} name=${err.name} message=${err.message}`,
        err.error,
      );
    } else {
      console.error("[extractSyllabus] unexpected error calling Anthropic:", err);
    }
    throw err;
  }

  console.log(
    `[extractSyllabus] response stop_reason=${response.stop_reason} usage=${JSON.stringify(response.usage)} blocks=${response.content.map((b) => b.type).join(",")}`,
  );

  const toolUse = response.content.find((block) => block.type === "tool_use");
  if (!toolUse || toolUse.type !== "tool_use") {
    console.error("[extractSyllabus] no tool_use block in response:", JSON.stringify(response.content));
    throw new Error("Claude did not return the expected structured extraction.");
  }

  // Defense in depth even with strict + forced tool_choice.
  const parsed = syllabusExtractionSchema.safeParse(toolUse.input);
  if (!parsed.success) {
    console.error(
      "[extractSyllabus] tool input failed schema validation:",
      JSON.stringify(parsed.error.issues),
      "raw input:",
      JSON.stringify(toolUse.input),
    );
    throw new Error("Claude's extraction did not match the expected shape.");
  }

  console.log(
    `[extractSyllabus] parsed OK: schedule=${parsed.data.schedule.length} events=${parsed.data.events.length} tasks=${parsed.data.tasks.length}`,
  );
  return parsed.data;
}
