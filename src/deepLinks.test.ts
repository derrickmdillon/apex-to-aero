import { describe, expect, it } from "vitest";
import {
  assemblyAsked,
  assemblyHref,
  componentAsked,
  componentHref,
  departmentAsked,
  departmentHref,
  locationAsked,
  locationHref,
} from "./deepLinks.ts";
import { routeFor } from "./screens.ts";

function open(href: string) {
  const url = new URL(href, "https://apex-to-aero.test");
  return {
    route: routeFor(url.pathname, ["f1", "nascar-cup"]),
    search: url.search,
  };
}

describe("deep links between the Journey and the Car Explorer", () => {
  it("opens the Car Explorer with the linked Assembly selected", () => {
    const { route, search } = open(
      assemblyHref({ id: "f1/floor", series: "f1" })
    );

    expect(route).toEqual({ screen: "car-explorer", series: "f1" });
    expect(assemblyAsked(search)).toBe("f1/floor");
  });

  it("opens the Car Explorer with the linked Component selected", () => {
    const { route, search } = open(
      componentHref({ id: "f1/power-unit/ice", series: "f1" })
    );

    expect(route).toEqual({ screen: "car-explorer", series: "f1" });
    expect(componentAsked(search)).toBe("f1/power-unit/ice");
    expect(assemblyAsked(search)).toBeNull();
  });

  it("opens the NASCAR Cup Series Car Explorer from a NASCAR Cup Series Assembly link", () => {
    const { route, search } = open(
      assemblyHref({ id: "nascar-cup/chassis", series: "nascar-cup" })
    );

    expect(route).toEqual({ screen: "car-explorer", series: "nascar-cup" });
    expect(assemblyAsked(search)).toBe("nascar-cup/chassis");
  });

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
