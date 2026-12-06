import { describe, expect, it } from "vitest";
import { safeNextPath } from "./safe-redirect";

const BS = String.fromCharCode(92);

describe("safeNextPath", () => {
  it("allows same-site paths, including query strings", () => {
    expect(safeNextPath("/classes")).toBe("/classes");
    expect(safeNextPath("/classes/abc/calendar?month=2026-10")).toBe("/classes/abc/calendar?month=2026-10");
  });
  it("falls back for missing values", () => {
    expect(safeNextPath(null)).toBe("/classes");
    expect(safeNextPath("")).toBe("/classes");
  });
  it("blocks every open-redirect shape", () => {
    for (const evil of [
      "https://evil.example",
      "http://evil.example/x",
      "/" + BS + "evil.example",
      BS + BS + "evil.example",
      "//evil.example",
      "\\evil.example",
      "javascript:alert(1)",
      "evil.example",
      "/\t/evil.example",
      "/%0d%0aSet-Cookie:x=1".replace("%0d%0a", "\r\n"),
      "/" + "a".repeat(3000),
    ]) {
      expect(safeNextPath(evil), evil).toBe("/classes");
    }
  });
});
