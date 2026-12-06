// @vitest-environment node
import { beforeEach, describe, expect, it, vi } from "vitest";

vi.mock("server-only", () => ({}));
const rpc = vi.fn();
vi.mock("@/lib/supabase/admin", () => ({ createAdminClient: () => ({ rpc }) }));

const { hit, userMayExtract } = await import("./rate-limit");

beforeEach(() => {
  vi.clearAllMocks();
  vi.spyOn(console, "error").mockImplementation(() => {});
});

describe("hit", () => {
  it("maps the RPC boolean to ok/limited and passes the arguments through", async () => {
    rpc.mockResolvedValueOnce({ data: true, error: null });
    expect(await hit("k", 3, 60)).toBe("ok");
    expect(rpc).toHaveBeenCalledWith("demo_rate_limit_hit", { p_key: "k", p_limit: 3, p_window_seconds: 60 });
    rpc.mockResolvedValueOnce({ data: false, error: null });
    expect(await hit("k", 3, 60)).toBe("limited");
  });
  it("reports an error (so callers can fail closed) on RPC errors and exceptions", async () => {
    rpc.mockResolvedValueOnce({ data: null, error: { message: "function does not exist" } });
    expect(await hit("k", 3, 60)).toBe("error");
    rpc.mockRejectedValueOnce(new Error("network down"));
    expect(await hit("k", 3, 60)).toBe("error");
  });
  it("treats any non-true payload as limited, never as allowed", async () => {
    rpc.mockResolvedValueOnce({ data: null, error: null });
    expect(await hit("k", 3, 60)).toBe("limited");
  });
});

describe("userMayExtract", () => {
  it("blocks only when the account is over its cap, and fails open on limiter errors", async () => {
    rpc.mockResolvedValueOnce({ data: true, error: null });
    expect(await userMayExtract("u1")).toBe(true);
    rpc.mockResolvedValueOnce({ data: false, error: null });
    expect(await userMayExtract("u1")).toBe(false);
    rpc.mockResolvedValueOnce({ data: null, error: { message: "boom" } });
    expect(await userMayExtract("u1")).toBe(true);
  });
});
