import { afterEach, describe, expect, it, vi } from "vitest";

describe("getApiDisplayUrl", () => {
  afterEach(() => {
    vi.unstubAllEnvs();
    vi.resetModules();
  });

  it("does not expose credentials or query values from VITE_API_BASE_URL", async () => {
    vi.stubEnv("VITE_API_BASE_URL", "https://user:pass@example.com/api?token=secret#frag");
    vi.resetModules();

    const { getApiDisplayUrl } = await import("./env");

    expect(getApiDisplayUrl()).toBe("https://example.com/api");
  });
});
