import { describe, expect, it } from "vitest";
import { screenFor, switchSeries } from "./screens.ts";

const SERIES = ["f1", "nascar-cup"];

describe("screenFor", () => {
  it("opens a Series' Journey with or without a trailing slash", () => {
    expect(screenFor("/journey/f1", SERIES)).toEqual({
      screen: "journey",
      series: "f1",
    });
    expect(screenFor("/journey/nascar-cup/", SERIES)).toEqual({
      screen: "journey",
      series: "nascar-cup",
    });
  });

  it("opens a Series' Car Explorer", () => {
    expect(screenFor("/car-explorer/nascar-cup", SERIES)).toEqual({
      screen: "car-explorer",
      series: "nascar-cup",
    });
  });

  it("opens the F1 Car Explorer from a v1 Car Explorer link", () => {
    expect(screenFor("/car-explorer", SERIES)).toEqual({
      screen: "car-explorer",
      series: "f1",
    });
    expect(screenFor("/car-explorer/", SERIES)).toEqual({
      screen: "car-explorer",
      series: "f1",
    });
  });

  it("opens the landing screen for an unknown path or Series", () => {
    expect(screenFor("/no-such-page", SERIES)).toEqual({ screen: "landing" });
    expect(screenFor("/journey/indycar", SERIES)).toEqual({
      screen: "landing",
    });
    expect(screenFor("/car-explorer/indycar", SERIES)).toEqual({
      screen: "landing",
    });
    expect(screenFor("/journey/f1/extra", SERIES)).toEqual({
      screen: "landing",
    });
  });
});

describe("switching Series", () => {
  it("keeps the Learner in the Car Explorer or the Journey", () => {
    expect(
      switchSeries({ screen: "car-explorer", series: "f1" }, "nascar-cup")
    ).toEqual({ screen: "car-explorer", series: "nascar-cup" });
    expect(
      switchSeries({ screen: "journey", series: "nascar-cup" }, "f1")
    ).toEqual({ screen: "journey", series: "f1" });
  });

  it("opens the Series' Journey from a screen that has no Series", () => {
    expect(switchSeries({ screen: "dictionary" }, "nascar-cup")).toEqual({
      screen: "journey",
      series: "nascar-cup",
    });
    expect(switchSeries({ screen: "landing" }, "f1")).toEqual({
      screen: "journey",
      series: "f1",
    });
  });
});
