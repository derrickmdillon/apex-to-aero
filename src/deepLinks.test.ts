import { describe, expect, it } from "vitest";
import {
  assemblyAsked,
  componentAsked,
  departmentAsked,
  departmentHref,
  locationAsked,
  locationHref,
} from "./deepLinks.ts";
import { routeFor } from "./screens.ts";

/** The Series the links open, with their Classes. */
const SERIES = [
  { id: "f1", classes: [{ id: "f1" }] },
  { id: "nascar-cup", classes: [{ id: "next-gen" }] },
];

function open(href: string) {
  const url = new URL(href, "https://apex-to-aero.test");
  return { route: routeFor(url.pathname, SERIES), search: url.search };
}

// The Car Explorer links need the catalogue's Reference Cars, so their tests
// run against the real content in `catalogue/build/content.test.ts`.
describe("deep links into the Journey", () => {
  it("opens the Series' Journey at the linked Department", () => {
    const { route, search } = open(
      departmentHref({ id: "nascar-cup/pit-crew", series: "nascar-cup" })
    );

    expect(route).toEqual({ screen: "journey", series: "nascar-cup" });
    expect(departmentAsked(search)).toBe("nascar-cup/pit-crew");
  });

  it("opens the Series' Journey at the linked Location", () => {
    const { route, search } = open(
      locationHref({ id: "f1/pit-wall", series: "f1" })
    );

    expect(route).toEqual({ screen: "journey", series: "f1" });
    expect(locationAsked(search)).toBe("f1/pit-wall");
    expect(departmentAsked(search)).toBeNull();
  });

  it("asks for nothing when the URL names no Assembly, Component, Department or Location", () => {
    expect(assemblyAsked("")).toBeNull();
    expect(componentAsked("?assembly=f1/floor")).toBeNull();
    expect(locationAsked("?department=f1/aerodynamics")).toBeNull();
    expect(departmentAsked("?assembly=f1/floor")).toBeNull();
    expect(assemblyAsked("?department=f1/aerodynamics")).toBeNull();
  });
});
