import { describe, expect, it } from "vitest";
import { screenFor } from "./screens.ts";

describe("screenFor", () => {
  it("opens the F1 Journey with or without a trailing slash", () => {
    expect(screenFor("/journey/f1")).toBe("f1-journey");
    expect(screenFor("/journey/f1/")).toBe("f1-journey");
  });

  it("opens the landing screen for an unknown path", () => {
    expect(screenFor("/no-such-page")).toBe("landing");
  });
});
