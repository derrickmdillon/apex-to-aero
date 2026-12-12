import { describe, expect, it } from "vitest";
import { routeFor, switchSeries } from "./screens.ts";

/** The Series the catalogue holds, with their Classes. */
const SERIES = [
  { id: "f1", classes: [{ id: "f1" }] },
  { id: "nascar-cup", classes: [{ id: "next-gen" }] },
  { id: "wec", classes: [{ id: "hypercar" }, { id: "lmgt3" }] },
];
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
      class: null,
    });
  });

  it("opens a Class's Car Explorer from the Class in the address, and the Series' first Class without one", () => {
    expect(routeFor("/car-explorer/wec/hypercar", SERIES)).toEqual({
      screen: "car-explorer",
      series: "wec",
      class: "hypercar",
    });
    expect(routeFor("/car-explorer/wec/", SERIES)).toEqual({
      screen: "car-explorer",
      series: "wec",
      class: null,
    });
  });

  it("opens the F1 Car Explorer from a v1 Car Explorer link", () => {
    expect(routeFor("/car-explorer", SERIES)).toEqual({
      screen: "car-explorer",
      series: "f1",
      class: null,
    });
    expect(routeFor("/car-explorer/", SERIES)).toEqual({
      screen: "car-explorer",
      series: "f1",
      class: null,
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

  it("opens the landing screen for a Car Explorer address naming a Class the Series doesn't have", () => {
    expect(routeFor("/car-explorer/f1/xyz", SERIES)).toEqual({
      screen: "landing",
    });
    expect(routeFor("/car-explorer/wec/xyz", SERIES)).toEqual({
      screen: "landing",
    });
  });
});

describe("switching Series", () => {
  it("keeps the Learner in the Car Explorer or the Journey", () => {
    expect(
      switchSeries(
        { screen: "car-explorer", series: "f1", class: null },
        "nascar-cup",
        WITH_CARS
      )
    ).toEqual({ screen: "car-explorer", series: "nascar-cup", class: null });
    expect(
      switchSeries({ screen: "journey", series: "nascar-cup" }, "f1", WITH_CARS)
    ).toEqual({ screen: "journey", series: "f1" });
  });

  it("opens the Series' Journey from the Car Explorer when that Series has no Reference Car yet", () => {
    expect(
      switchSeries(
        { screen: "car-explorer", series: "f1", class: null },
        "nascar-cup",
        ["f1"]
      )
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
