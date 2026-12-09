import { describe, expect, it } from "vitest";
import { routeFor, switchSeries } from "./screens.ts";

const SERIES = ["f1", "nascar-cup"];
/** The Series with a Reference Car to explore. */
const WITH_CARS = ["f1", "nascar-cup"];

describe("routeFor", () => {
  it("opens a Series' Journey with or without a trailing slash", () => {
    expect(routeFor("/journey/f1", SERIES)).toEqual({
      screen: "journey",
      series: "f1",
    });
    expect(routeFor("/journey/nascar-cup/", SERIES)).toEqual({
      screen: "journey",
      series: "nascar-cup",
    });
  });

  it("opens a Series' Car Explorer", () => {
    expect(routeFor("/car-explorer/nascar-cup", SERIES)).toEqual({
      screen: "car-explorer",
      series: "nascar-cup",
    });
  });

  it("opens the F1 Car Explorer from a v1 Car Explorer link", () => {
    expect(routeFor("/car-explorer", SERIES)).toEqual({
      screen: "car-explorer",
      series: "f1",
    });
    expect(routeFor("/car-explorer/", SERIES)).toEqual({
      screen: "car-explorer",
      series: "f1",
    });
  });

  it("opens the landing screen for an unknown path or Series", () => {
    expect(routeFor("/no-such-page", SERIES)).toEqual({ screen: "landing" });
    expect(routeFor("/journey/indycar", SERIES)).toEqual({
      screen: "landing",
    });
    expect(routeFor("/car-explorer/indycar", SERIES)).toEqual({
      screen: "landing",
    });
    expect(routeFor("/journey/f1/extra", SERIES)).toEqual({
      screen: "landing",
    });
  });
});

describe("switching Series", () => {
  it("keeps the Learner in the Car Explorer or the Journey", () => {
    expect(
      switchSeries(
        { screen: "car-explorer", series: "f1" },
        "nascar-cup",
        WITH_CARS
      )
    ).toEqual({ screen: "car-explorer", series: "nascar-cup" });
    expect(
      switchSeries({ screen: "journey", series: "nascar-cup" }, "f1", WITH_CARS)
    ).toEqual({ screen: "journey", series: "f1" });
  });

  it("opens the Series' Journey from the Car Explorer when that Series has no Reference Car yet", () => {
    expect(
      switchSeries({ screen: "car-explorer", series: "f1" }, "nascar-cup", [
        "f1",
      ])
    ).toEqual({ screen: "journey", series: "nascar-cup" });
  });

  it("opens the Series' Journey from a screen that has no Series", () => {
    expect(
      switchSeries({ screen: "dictionary" }, "nascar-cup", WITH_CARS)
    ).toEqual({
      screen: "journey",
      series: "nascar-cup",
    });
    expect(switchSeries({ screen: "landing" }, "f1", WITH_CARS)).toEqual({
      screen: "journey",
      series: "f1",
    });
  });
});
