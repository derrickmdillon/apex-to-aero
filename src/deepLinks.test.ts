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
import { screenFor } from "./screens.ts";

function open(href: string) {
  const url = new URL(href, "https://apex-to-aero.test");
  return { screen: screenFor(url.pathname), search: url.search };
}

describe("deep links between the Journey and the Car Explorer", () => {
  it("opens the Car Explorer with the linked Assembly selected", () => {
    const { screen, search } = open(assemblyHref("f1/floor"));

    expect(screen).toBe("car-explorer");
    expect(assemblyAsked(search)).toBe("f1/floor");
  });

  it("opens the Car Explorer with the linked Component selected", () => {
    const { screen, search } = open(componentHref("f1/power-unit/ice"));

    expect(screen).toBe("car-explorer");
    expect(componentAsked(search)).toBe("f1/power-unit/ice");
    expect(assemblyAsked(search)).toBeNull();
  });

  it("opens the Series' Journey at the linked Department", () => {
    const { screen, search } = open(
      departmentHref({ id: "f1/aerodynamics", series: "f1" })
    );

    expect(screen).toBe("f1-journey");
    expect(departmentAsked(search)).toBe("f1/aerodynamics");
  });

  it("opens the Series' Journey at the linked Location", () => {
    const { screen, search } = open(
      locationHref({ id: "f1/pit-wall", series: "f1" })
    );

    expect(screen).toBe("f1-journey");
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
