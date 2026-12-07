// @vitest-environment node
import { beforeEach, describe, expect, it, vi } from "vitest";

vi.mock("server-only", () => ({}));

const { stream } = vi.hoisted(() => ({ stream: vi.fn() }));
vi.mock("@anthropic-ai/sdk", () => {
  class APIError extends Error {
    status: number;
    error: unknown;
    constructor(status: number, message: string) {
      super(message);
      this.status = status;
      this.name = "APIError";
    }
  }
  class Anthropic {
    static APIError = APIError;
    messages = { stream };
  }
  return { default: Anthropic };
});

import Anthropic from "@anthropic-ai/sdk";
import {
  extractSyllabus,
  isForcedToolUnsupportedError,
  isThinkingUnsupportedError,
  SYLLABUS_MODEL,
} from "./extract-syllabus";

const THINKING_400 = "adaptive thinking is not supported on this model";
const TOOL_CHOICE_400 = 'tool_choice: type "tool" and "any" are not supported for this model.';
// The mocked APIError takes (status, message); the real one has a longer signature.
const MockedAPIError = Anthropic.APIError as unknown as new (status: number, message: string) => Error;
const apiError = (status: number, message: string) => new MockedAPIError(status, message) as never;

const okMessage = {
  stop_reason: "tool_use",
  usage: {},
  content: [
    {
      type: "tool_use",
      input: { course: { name: "Bio 101", code: "BIO 101", term: "Fall 2026" }, schedule: [], events: [], tasks: [] },
    },
  ],
};
const resolves = () => ({ finalMessage: () => Promise.resolve(okMessage) });
const rejects = (err: unknown) => ({ finalMessage: () => Promise.reject(err) });
const sentThinking = (callIndex: number) => "thinking" in stream.mock.calls[callIndex][0];
const toolChoiceType = (callIndex: number) => stream.mock.calls[callIndex][0].tool_choice.type;

beforeEach(() => {
  stream.mockReset();
  vi.spyOn(console, "log").mockImplementation(() => {});
  vi.spyOn(console, "warn").mockImplementation(() => {});
  vi.spyOn(console, "error").mockImplementation(() => {});
});

describe("model default", () => {
  it("defaults to Sonnet 5.5 unless overridden", () => {
    expect(process.env.ANTHROPIC_SYLLABUS_MODEL).toBeUndefined();
    expect(SYLLABUS_MODEL).toBe("claude-sonnet-5-5");
  });
});

describe("isThinkingUnsupportedError", () => {
  it("matches only a 400 that mentions thinking", () => {
    expect(isThinkingUnsupportedError(apiError(400, THINKING_400))).toBe(true);
    expect(isThinkingUnsupportedError(apiError(400, "max_tokens too large"))).toBe(false);
    expect(isThinkingUnsupportedError(apiError(500, THINKING_400))).toBe(false);
    expect(isThinkingUnsupportedError(new Error(THINKING_400))).toBe(false);
  });
});

describe("isForcedToolUnsupportedError", () => {
  it("matches only a 400 that mentions tool_choice", () => {
    expect(isForcedToolUnsupportedError(apiError(400, TOOL_CHOICE_400))).toBe(true);
    expect(isForcedToolUnsupportedError(apiError(400, THINKING_400))).toBe(false);
    expect(isForcedToolUnsupportedError(apiError(500, TOOL_CHOICE_400))).toBe(false);
    expect(isForcedToolUnsupportedError(new Error(TOOL_CHOICE_400))).toBe(false);
  });
});

describe("extractSyllabus thinking fallback", () => {
  it("retries once without thinking when the model rejects it, and returns the result", async () => {
    stream.mockReturnValueOnce(rejects(apiError(400, THINKING_400))).mockReturnValueOnce(resolves());
    const result = await extractSyllabus("QUJD", { model: "model-a" });
    expect(result.course.name).toBe("Bio 101");
    expect(stream).toHaveBeenCalledTimes(2);
    expect(sentThinking(0)).toBe(true);
    expect(sentThinking(1)).toBe(false);
  });

  it("remembers the model and skips the doomed first attempt next time", async () => {
    stream.mockReturnValueOnce(rejects(apiError(400, THINKING_400))).mockReturnValueOnce(resolves());
    await extractSyllabus("QUJD", { model: "model-b" });
    stream.mockClear();
    stream.mockReturnValueOnce(resolves());
    await extractSyllabus("QUJD", { model: "model-b" });
    expect(stream).toHaveBeenCalledTimes(1);
    expect(sentThinking(0)).toBe(false);
  });

  it("does not retry other 400s or server errors", async () => {
    stream.mockReturnValueOnce(rejects(apiError(400, "messages.0.content: invalid pdf")));
    await expect(extractSyllabus("QUJD", { model: "model-c" })).rejects.toThrow(/invalid pdf/);
    expect(stream).toHaveBeenCalledTimes(1);

    stream.mockClear();
    stream.mockReturnValueOnce(rejects(apiError(529, "overloaded")));
    await expect(extractSyllabus("QUJD", { model: "model-c" })).rejects.toThrow(/overloaded/);
    expect(stream).toHaveBeenCalledTimes(1);
  });

  it("never sends thinking, and never retries, when thinking is disabled", async () => {
    stream.mockReturnValueOnce(rejects(apiError(400, THINKING_400)));
    await expect(extractSyllabus("QUJD", { model: "model-d", thinking: false })).rejects.toThrow();
    expect(stream).toHaveBeenCalledTimes(1);
    expect(sentThinking(0)).toBe(false);
  });

  it("surfaces the error if the retry itself fails", async () => {
    stream
      .mockReturnValueOnce(rejects(apiError(400, THINKING_400)))
      .mockReturnValueOnce(rejects(apiError(500, "internal error")));
    await expect(extractSyllabus("QUJD", { model: "model-e" })).rejects.toThrow(/internal error/);
    expect(stream).toHaveBeenCalledTimes(2);
  });

  it("uses thinking on the first attempt for models that support it", async () => {
    stream.mockReturnValueOnce(resolves());
    await extractSyllabus("QUJD", { model: "model-f" });
    expect(stream).toHaveBeenCalledTimes(1);
    expect(sentThinking(0)).toBe(true);
  });
});

describe("extractSyllabus forced tool_choice fallback", () => {
  it("forces the tool by default, then retries with auto when the model rejects it", async () => {
    stream.mockReturnValueOnce(rejects(apiError(400, TOOL_CHOICE_400))).mockReturnValueOnce(resolves());
    const result = await extractSyllabus("QUJD", { model: "model-g" });
    expect(result.course.name).toBe("Bio 101");
    expect(stream).toHaveBeenCalledTimes(2);
    expect(toolChoiceType(0)).toBe("tool");
    expect(toolChoiceType(1)).toBe("auto");
    expect(sentThinking(1)).toBe(true); // only the unsupported feature is dropped
  });

  it("remembers the model and goes straight to auto next time", async () => {
    stream.mockReturnValueOnce(rejects(apiError(400, TOOL_CHOICE_400))).mockReturnValueOnce(resolves());
    await extractSyllabus("QUJD", { model: "model-h" });
    stream.mockClear();
    stream.mockReturnValueOnce(resolves());
    await extractSyllabus("QUJD", { model: "model-h" });
    expect(stream).toHaveBeenCalledTimes(1);
    expect(toolChoiceType(0)).toBe("auto");
  });

  it("steps down through both unsupported features in either order", async () => {
    stream
      .mockReturnValueOnce(rejects(apiError(400, THINKING_400)))
      .mockReturnValueOnce(rejects(apiError(400, TOOL_CHOICE_400)))
      .mockReturnValueOnce(resolves());
    await extractSyllabus("QUJD", { model: "model-i" });
    expect(stream).toHaveBeenCalledTimes(3);
    expect(sentThinking(2)).toBe(false);
    expect(toolChoiceType(2)).toBe("auto");
  });

  it("gives up after the two step-downs instead of looping", async () => {
    stream
      .mockReturnValueOnce(rejects(apiError(400, THINKING_400)))
      .mockReturnValueOnce(rejects(apiError(400, TOOL_CHOICE_400)))
      .mockReturnValueOnce(rejects(apiError(400, TOOL_CHOICE_400)));
    await expect(extractSyllabus("QUJD", { model: "model-j" })).rejects.toThrow(/tool_choice/);
    expect(stream).toHaveBeenCalledTimes(3);
  });

  it("still errors cleanly if an auto-mode reply contains no tool call", async () => {
    stream.mockReturnValueOnce({
      finalMessage: () => Promise.resolve({ stop_reason: "end_turn", usage: {}, content: [{ type: "text", text: "Sorry" }] }),
    });
    await expect(extractSyllabus("QUJD", { model: "model-k" })).rejects.toThrow(/structured extraction/);
  });
});
