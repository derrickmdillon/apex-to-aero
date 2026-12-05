import { describe, expect, it } from "vitest";
import { fixtureWith, validFixture } from "./fixture.ts";
import { parseContent, type ContentProblem } from "./parse.ts";

function problemsIn(files: Record<string, string>): readonly ContentProblem[] {
  const result = parseContent(files);
  return result.ok ? [] : result.problems;
}

/** The fixture with `find` replaced by `replace` in one file. */
function edited(path: string, find: string, replace: string) {
  const text = validFixture[path];
  if (text === undefined) throw new Error(`No fixture file ${path}`);
  if (!text.includes(find)) throw new Error(`${path} has no "${find}"`);
  return fixtureWith({ [path]: text.replace(find, replace) });
}

const SOURCES_BLOCK = `sources:
  - title: Team guide
    publisher: Formula 1
    url: https://www.formula1.com/
`;

describe("content validation", () => {
  it("accepts a complete, consistent content set", () => {
    expect(problemsIn(validFixture)).toEqual([]);
  });

  it("rejects an item with no source", () => {
    const problems = problemsIn(
      edited("f1/departments/aerodynamics.yaml", SOURCES_BLOCK, "sources: []\n")
    );

    expect(problems).toEqual([
      {
        file: "f1/departments/aerodynamics.yaml",
        message: expect.stringMatching(/source/i),
      },
    ]);
  });

  it("rejects a source without a web address", () => {
    const problems = problemsIn(
      edited(
        "f1/locations/garage.md",
        "url: https://www.formula1.com/",
        "url: see the rulebook"
      )
    );

    expect(problems).toEqual([
      { file: "f1/locations/garage.md", message: expect.stringMatching(/url/) },
    ]);
  });

  it("rejects an item that doesn't say whether it is verified", () => {
    const problems = problemsIn(
      edited("f1/terms/plank.yaml", "verified: false", "")
    );

    expect(problems).toEqual([
      { file: "f1/terms/plank.yaml", message: expect.stringMatching(/verified/) },
    ]);
  });

  it("rejects an Assembly without an owning Department", () => {
    const problems = problemsIn(
      edited("f1/assemblies/floor.yaml", "owner: aerodynamics\n", "")
    );

    expect(problems).toEqual([
      {
        file: "f1/assemblies/floor.yaml",
        message: expect.stringMatching(/owner/),
      },
    ]);
  });

  it("rejects an Assembly owned by a Department that doesn't exist", () => {
    const problems = problemsIn(
      edited(
        "f1/assemblies/floor.yaml",
        "owner: aerodynamics",
        "owner: aero-department"
      )
    );

    expect(problems).toEqual([
      {
        file: "f1/assemblies/floor.yaml",
        message: expect.stringMatching(/f1\/aero-department/),
      },
    ]);
  });

  it("rejects an Assembly with more than one owner", () => {
    const problems = problemsIn(
      edited(
        "f1/assemblies/floor.yaml",
        "owner: aerodynamics",
        "owner: [aerodynamics, race-operations]"
      )
    );

    expect(problems).toEqual([
      {
        file: "f1/assemblies/floor.yaml",
        message: expect.stringMatching(/owner/),
      },
    ]);
  });

  it("rejects a Role in a Department or at a Location that doesn't exist", () => {
    const problems = problemsIn(
      edited(
        "f1/roles/race-engineer.yaml",
        "department: race-operations\nlocations: [garage]",
        "department: strategy\nlocations: [pit-wall]"
      )
    );

    expect(problems.map((p) => p.message)).toEqual([
      expect.stringMatching(/f1\/strategy/),
      expect.stringMatching(/f1\/pit-wall/),
    ]);
  });

  it("rejects a comparable-to link that doesn't resolve", () => {
    const problems = problemsIn(
      edited(
        "f1/roles/race-engineer.yaml",
        "comparableTo: []",
        "comparableTo: [nascar-cup/crew-chief]"
      )
    );

    expect(problems).toEqual([
      {
        file: "f1/roles/race-engineer.yaml",
        message: expect.stringMatching(/nascar-cup\/crew-chief/),
      },
    ]);
  });

  it("rejects a comparable-to link to a Role in the same Series", () => {
    const problems = problemsIn(
      edited(
        "f1/roles/race-engineer.yaml",
        "comparableTo: []",
        "comparableTo: [aerodynamicist]"
      )
    );

    expect(problems).toEqual([
      {
        file: "f1/roles/race-engineer.yaml",
        message: expect.stringMatching(/other Series/),
      },
    ]);
  });

  it("rejects prose that names a Term not in the Dictionary", () => {
    const problems = problemsIn(
      edited("f1/overview/race-weekend.md", "term:plank", "term:parc-ferme")
    );

    expect(problems).toEqual([
      {
        file: "f1/overview/race-weekend.md",
        message: expect.stringMatching(/f1\/parc-ferme/),
      },
    ]);
  });

  it("rejects a Deep Dive anchored at a Location that doesn't exist", () => {
    const problems = problemsIn(
      edited("f1/deep-dives/lifing.md", "location: garage", "location: factory")
    );

    expect(problems).toEqual([
      {
        file: "f1/deep-dives/lifing.md",
        message: expect.stringMatching(/f1\/factory/),
      },
    ]);
  });

  it("rejects a Series whose Sanctioning Body isn't in its Ecosystem", () => {
    const problems = problemsIn(fixtureWith({ "f1/ecosystem/fia.yaml": null }));

    expect(problems).toEqual([
      { file: "f1/series.yaml", message: expect.stringMatching(/f1\/fia/) },
    ]);
  });

  it("rejects two Locations at the same place in the Journey", () => {
    const problems = problemsIn(
      edited("f1/locations/garage.md", "order: 2", "order: 1")
    );

    expect(problems).toEqual([
      {
        file: "f1/locations/garage.md",
        message: expect.stringMatching(/order 1/),
      },
    ]);
  });

  it("rejects a misspelt field, so a typo can't silently drop content", () => {
    const problems = problemsIn(
      edited("f1/terms/plank.yaml", "alternativeNames:", "alternateNames:")
    );

    expect(problems.map((p) => p.message)).toContainEqual(
      expect.stringMatching(/alternateNames/)
    );
  });

  it("rejects a content file in a folder the catalogue doesn't know", () => {
    const problems = problemsIn(
      fixtureWith({ "f1/role/driver.yaml": "name: Driver" })
    );

    expect(problems).toEqual([
      { file: "f1/role/driver.yaml", message: expect.stringMatching(/role/) },
    ]);
  });

  it("rejects Markdown the app can't show, rather than dropping it", () => {
    const problems = problemsIn(
      edited(
        "f1/locations/garage.md",
        "Where the car is prepared.",
        "## Heading\n\nWhere the car is prepared."
      )
    );

    expect(problems).toEqual([
      {
        file: "f1/locations/garage.md",
        message: expect.stringMatching(/heading/),
      },
    ]);
  });

  it("rejects a file that isn't valid YAML", () => {
    const problems = problemsIn(
      fixtureWith({ "f1/terms/plank.yaml": "name: [unclosed" })
    );

    expect(problems).toEqual([
      { file: "f1/terms/plank.yaml", message: expect.stringMatching(/YAML/) },
    ]);
  });
});
