import { describe, expect, it } from "vitest";
import { createCatalogue, UnknownContentError } from "../catalogue.ts";
import { fixtureWith, validFixture } from "./fixture.ts";
import { parseContent } from "./parse.ts";

function catalogueOf(files: Record<string, string>) {
  const result = parseContent(files);
  if (!result.ok) throw new Error(JSON.stringify(result.problems, null, 2));
  return createCatalogue(result.content);
}

const catalogue = catalogueOf(validFixture);
const names = (items: readonly { name: string }[]) => items.map((i) => i.name);

describe("Content Catalogue queries", () => {
  it("lists Locations in Journey order, not file order", () => {
    expect(names(catalogue.list("location", "f1"))).toEqual([
      "Cockpit",
      "Garage",
    ]);
  });

  it("gives the Series Overview with its sections in reading order", () => {
    const overview = catalogue.overview("f1");

    expect(overview.title).toBe("How Formula 1 works");
    expect(overview.sections.map((s) => s.title)).toEqual([
      "The race weekend",
      "Points",
    ]);
  });

  it("finds the Roles that work at a Location", () => {
    expect(names(catalogue.rolesAt("f1/garage"))).toEqual([
      "Aerodynamicist",
      "Race Engineer",
    ]);
    expect(names(catalogue.rolesAt("f1/cockpit"))).toEqual(["Aerodynamicist"]);
  });

  it("finds the Roles in a Department", () => {
    expect(names(catalogue.rolesIn("f1/race-operations"))).toEqual([
      "Race Engineer",
    ]);
  });

  it("finds the Assemblies a Department owns", () => {
    expect(names(catalogue.assembliesOwnedBy("f1/aerodynamics"))).toEqual([
      "Floor",
    ]);
    expect(catalogue.assembliesOwnedBy("f1/race-operations")).toEqual([]);
  });

  it("looks up a Component and the Assembly it belongs to", () => {
    const plank = catalogue.get("component", "f1/floor/plank");

    expect(plank.name).toBe("Plank");
    expect(plank.lifing).not.toBeNull();
    expect(catalogue.get("assembly", plank.assembly).name).toBe("Floor");
  });

  it("finds the Deep Dives that branch off a Location, at each of their anchors", () => {
    const titles = (location: string) =>
      catalogue.deepDivesAt(location).map((deepDive) => deepDive.title);

    expect(titles("f1/garage")).toEqual(["Lifing"]);
    expect(titles("f1/cockpit")).toEqual(["Lifing"]);
  });

  it("gives a Deep Dive's sections in reading order", () => {
    const lifing = catalogue.get("deep-dive", "f1/lifing");

    expect(lifing.sections.map((section) => section.title)).toEqual([
      "Lifed parts",
      "Penalties",
    ]);
  });

  it("gives the Components a Deep Dive section points to on the car", () => {
    const [lifedParts, penalties] = catalogue.get(
      "deep-dive",
      "f1/lifing"
    ).sections;

    expect(lifedParts?.components).toEqual([]);
    expect(penalties?.components).toEqual(["f1/floor/plank"]);
  });

  it("gives a Series' Sanctioning Bodies from its Ecosystem", () => {
    const series = catalogue.get("series", "f1");

    expect(
      series.sanctioningBodies.map((id) => catalogue.get("ecosystem", id).name)
    ).toEqual(["FIA"]);
  });

  it("says where each Term is taught", () => {
    expect(catalogue.whereTaught("f1/plank")).toEqual([
      { kind: "overview-section", id: "f1/race-weekend" },
      { kind: "deep-dive", id: "f1/lifing" },
    ]);
  });

  it("fails loudly on an ID that doesn't exist, and finds nothing quietly", () => {
    expect(() => catalogue.get("role", "f1/team-principal")).toThrow(
      UnknownContentError
    );
    expect(catalogue.find("role", "f1/team-principal")).toBeUndefined();
  });

  it("shows a comparable-to link from both Roles, whichever one declares it", () => {
    const withNascar = catalogueOf(
      fixtureWith({
        "f1/roles/race-engineer.yaml": (
          validFixture["f1/roles/race-engineer.yaml"] ?? ""
        ).replace("comparableTo: []", "comparableTo: [nascar-cup/crew-chief]"),
        "nascar-cup/series.yaml": `
name: NASCAR Cup Series
shortName: NASCAR Cup Series
regulationEra: 2026
sanctioningBodies: [nascar]
classes: [{ id: cup, name: Cup }]
sources: [{ title: Rule Book, publisher: NASCAR, url: "https://www.nascar.com/" }]
verified: false
`,
        "nascar-cup/overview.md": `---
title: How the NASCAR Cup Series works
sources: [{ title: Rule Book, publisher: NASCAR, url: "https://www.nascar.com/" }]
verified: false
---
Intro.
`,
        "nascar-cup/ecosystem/nascar.yaml": `
name: NASCAR
type: sanctioning-body
summary: Writes the rules.
sources: [{ title: Rule Book, publisher: NASCAR, url: "https://www.nascar.com/" }]
verified: false
`,
        "nascar-cup/departments/competition.yaml": `
name: Competition
responsibility: Runs the car.
sources: [{ title: Rule Book, publisher: NASCAR, url: "https://www.nascar.com/" }]
verified: false
`,
        "nascar-cup/roles/crew-chief.yaml": `
name: Crew Chief
department: competition
locations: []
comparableTo: []
summary: Leads the car's crew.
sources: [{ title: Rule Book, publisher: NASCAR, url: "https://www.nascar.com/" }]
verified: false
`,
      })
    );

    expect(names(withNascar.comparableRoles("f1/race-engineer"))).toEqual([
      "Crew Chief",
    ]);
    expect(names(withNascar.comparableRoles("nascar-cup/crew-chief"))).toEqual([
      "Race Engineer",
    ]);
    expect(withNascar.comparableRoles("f1/aerodynamicist")).toEqual([]);
    expect(names(withNascar.allSeries())).toEqual([
      "Formula 1",
      "NASCAR Cup Series",
    ]);
  });
});
