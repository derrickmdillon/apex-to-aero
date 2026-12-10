import { describe, expect, it } from "vitest";
import { referenceCarProblems } from "../../car-explorer/seriesWithCars.ts";
import { createCatalogue } from "../catalogue.ts";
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

/** Asserts exactly these problems, as [file, message pattern] pairs. */
function expectProblems(
  files: Record<string, string>,
  expected: readonly (readonly [file: string, message: RegExp])[]
) {
  const problems = problemsIn(files);
  expect(problems.map((p) => p.file)).toEqual(expected.map(([file]) => file));
  problems.forEach((problem, i) => {
    expect(problem.message).toMatch(expected[i]?.[1] ?? /^$/);
  });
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
    expectProblems(
      edited(
        "f1/departments/aerodynamics.yaml",
        SOURCES_BLOCK,
        "sources: []\n"
      ),
      [["f1/departments/aerodynamics.yaml", /source/i]]
    );
  });

  it("rejects an item whose sources are left out altogether", () => {
    expectProblems(
      edited("f1/departments/aerodynamics.yaml", SOURCES_BLOCK, ""),
      [["f1/departments/aerodynamics.yaml", /sources/]]
    );
  });

  it("rejects a source without a web address", () => {
    expectProblems(
      edited(
        "f1/locations/garage.md",
        "url: https://www.formula1.com/",
        "url: see the rulebook"
      ),
      [["f1/locations/garage.md", /url/]]
    );
  });

  it("rejects an item that doesn't say whether it is verified", () => {
    expectProblems(edited("f1/terms/plank.yaml", "verified: false", ""), [
      ["f1/terms/plank.yaml", /verified/],
    ]);
  });

  it("rejects an Assembly without an owning Department", () => {
    expectProblems(
      edited("f1/assemblies/floor.yaml", "owner: aerodynamics\n", ""),
      [["f1/assemblies/floor.yaml", /owner/]]
    );
  });

  it("rejects an Assembly owned by a Department that doesn't exist", () => {
    expectProblems(
      edited(
        "f1/assemblies/floor.yaml",
        "owner: aerodynamics",
        "owner: aero-department"
      ),
      [["f1/assemblies/floor.yaml", /f1\/aero-department/]]
    );
  });

  it("rejects a Component's Lifing that cites no regulation of its own", () => {
    expectProblems(
      edited(
        "f1/assemblies/floor.yaml",
        `      summary: Checked for wear after every session.
      sources:
        - title: Technical Regulations
          publisher: FIA
          url: https://www.fia.com/regulation/category/110
`,
        "      summary: Checked for wear after every session.\n"
      ),
      [["f1/assemblies/floor.yaml", /components\[0\]\.lifing.*sources/]]
    );
  });

  it("rejects an Assembly with more than one owner", () => {
    expectProblems(
      edited(
        "f1/assemblies/floor.yaml",
        "owner: aerodynamics",
        "owner: [aerodynamics, race-operations]"
      ),
      [["f1/assemblies/floor.yaml", /owner/]]
    );
  });

  it("rejects a Role in a Department or at a Location that doesn't exist", () => {
    expectProblems(
      edited(
        "f1/roles/race-engineer.yaml",
        "department: race-operations\nlocations: [garage]",
        "department: strategy\nlocations: [pit-wall]"
      ),
      [
        ["f1/roles/race-engineer.yaml", /f1\/strategy/],
        ["f1/roles/race-engineer.yaml", /f1\/pit-wall/],
      ]
    );
  });

  it("rejects a comparable-to link that doesn't resolve", () => {
    expectProblems(
      edited(
        "f1/roles/race-engineer.yaml",
        "comparableTo: []",
        "comparableTo: [nascar-cup/crew-chief]"
      ),
      [["f1/roles/race-engineer.yaml", /nascar-cup\/crew-chief/]]
    );
  });

  it("rejects a comparable-to link to a Role in the same Series", () => {
    expectProblems(
      edited(
        "f1/roles/race-engineer.yaml",
        "comparableTo: []",
        "comparableTo: [aerodynamicist]"
      ),
      [["f1/roles/race-engineer.yaml", /other Series/]]
    );
  });

  it("rejects prose that names a Term not in the Dictionary", () => {
    expectProblems(
      edited("f1/overview/race-weekend.md", "term:plank", "term:parc-ferme"),
      [["f1/overview/race-weekend.md", /f1\/parc-ferme/]]
    );
  });

  it("rejects two Terms that share a name, since highlighting couldn't tell them apart", () => {
    expectProblems(
      fixtureWith({
        "f1/terms/skid-block.yaml": `
name: Skid Block
definition: Another word for the plank.
sources:
  - title: Technical Regulations
    publisher: FIA
    url: https://www.fia.com/regulation/category/110
verified: false
`,
      }),
      [["f1/terms/skid-block.yaml", /"Skid Block".*f1\/plank/]]
    );
  });

  it("rejects a Deep Dive anchored at a Location that doesn't exist", () => {
    expectProblems(
      edited(
        "f1/deep-dives/lifing.md",
        "locations: [garage, cockpit]",
        "locations: [garage, factory]"
      ),
      [["f1/deep-dives/lifing.md", /f1\/factory/]]
    );
  });

  it("rejects a Deep Dive with no anchor Location", () => {
    expectProblems(
      edited(
        "f1/deep-dives/lifing.md",
        "locations: [garage, cockpit]",
        "locations: []"
      ),
      [["f1/deep-dives/lifing.md", /"locations".*at least one/]]
    );
  });

  it("rejects a Deep Dive with no sections to work through", () => {
    const text = validFixture["f1/deep-dives/lifing.md"] ?? "";
    const withoutSections = text.replace(
      /sections:\n(?: {2}.*\n)+/,
      "sections: []\n"
    );
    expectProblems(
      fixtureWith({ "f1/deep-dives/lifing.md": withoutSections }),
      [["f1/deep-dives/lifing.md", /"sections".*at least one/]]
    );
  });

  it("rejects a Deep Dive section pointing to a Component that doesn't exist", () => {
    expectProblems(
      edited(
        "f1/deep-dives/lifing.md",
        "components: [floor/plank]",
        "components: [floor/skid]"
      ),
      [["f1/deep-dives/lifing.md", /f1\/floor\/skid/]]
    );
  });

  it("rejects a Deep Dive section without a title", () => {
    expectProblems(
      edited("f1/deep-dives/lifing.md", "  - title: Penalties\n", "  - \n"),
      [["f1/deep-dives/lifing.md", /sections\[1\].*"title"/]]
    );
  });

  it("rejects a Series whose Sanctioning Body isn't in its Ecosystem", () => {
    expectProblems(fixtureWith({ "f1/ecosystem/fia.yaml": null }), [
      ["f1/series.yaml", /f1\/fia/],
    ]);
  });

  it("rejects a Series with no Sanctioning Body", () => {
    expectProblems(
      edited(
        "f1/series.yaml",
        "sanctioningBodies: [fia]",
        "sanctioningBodies: []"
      ),
      [["f1/series.yaml", /"sanctioningBodies".*at least one/]]
    );
  });

  it("rejects a Series that names a Sanctioning Body that isn't one", () => {
    expectProblems(
      fixtureWith({
        "f1/series.yaml": (validFixture["f1/series.yaml"] ?? "").replace(
          "sanctioningBodies: [fia]",
          "sanctioningBodies: [fia, pirelli]"
        ),
        "f1/ecosystem/pirelli.yaml": `
name: Pirelli
type: supplier
summary: Makes the tyres.
${SOURCES_BLOCK}verified: false
`,
      }),
      [["f1/series.yaml", /f1\/pirelli.*supplier, not a sanctioning-body/]]
    );
  });

  it("rejects a Series with no Series Overview", () => {
    expectProblems(fixtureWith({ "f1/overview.md": null }), [
      ["f1/series.yaml", /overview/],
    ]);
  });

  it("rejects two Locations at the same place in the Journey", () => {
    expectProblems(edited("f1/locations/garage.md", "order: 2", "order: 1"), [
      ["f1/locations/garage.md", /order 1/],
    ]);
  });

  it("rejects a Location with no place on its Series' Journey board", () => {
    expectProblems(edited("f1/board.yaml", "  garage: [-7, 0.3, -0.5]\n", ""), [
      ["f1/board.yaml", /no place for the Location f1\/garage/],
    ]);
  });

  it("rejects a board place for a Location that doesn't exist", () => {
    expectProblems(
      edited(
        "f1/board.yaml",
        "locations:\n",
        "locations:\n  pit-wall: [1, 0.3, 4]\n"
      ),
      [["f1/board.yaml", /f1\/pit-wall, which doesn't exist/]]
    );
  });

  it("rejects a board place that isn't a point in 3D", () => {
    expectProblems(edited("f1/board.yaml", "[-7, 0.3, -0.5]", "[-7, 0.3]"), [
      ["f1/board.yaml", /"locations.garage" must be a point/],
      ["f1/board.yaml", /no place for the Location f1\/garage/],
    ]);
  });

  it("rejects a Series that has Locations but no Journey board", () => {
    expectProblems(fixtureWith({ "f1/board.yaml": null }), [
      ["f1/board.yaml", /missing/],
    ]);
  });

  it("rejects a misspelt field, so a typo can't silently drop content", () => {
    const problems = problemsIn(
      edited("f1/terms/plank.yaml", "alternativeNames:", "alternateNames:")
    );

    expect(problems.map((p) => p.message).join("\n")).toMatch(/alternateNames/);
  });

  it("rejects a content file in a folder the catalogue doesn't know", () => {
    expectProblems(fixtureWith({ "f1/role/driver.yaml": "name: Driver" }), [
      ["f1/role/driver.yaml", /role/],
    ]);
  });

  it("rejects Markdown the app can't show, rather than dropping it", () => {
    expectProblems(
      edited(
        "f1/locations/garage.md",
        "Where the car is prepared.",
        "## Heading\n\nWhere the car is prepared."
      ),
      [["f1/locations/garage.md", /heading/]]
    );
  });

  it("rejects a file that isn't valid YAML", () => {
    const problems = problemsIn(
      fixtureWith({ "f1/terms/plank.yaml": "name: [unclosed" })
    );

    const inFile = problems.filter((p) => p.file === "f1/terms/plank.yaml");
    expect(inFile.map((p) => p.message).join("\n")).toMatch(/YAML/);
  });
});

describe("the Reference Car check", () => {
  const result = parseContent(validFixture);
  if (!result.ok) throw new Error("The fixture doesn't load");
  const catalogue = createCatalogue(result.content);

  it("rejects an Assembly whose Class has no Reference Car", () => {
    expect(referenceCarProblems(catalogue, [])).toEqual([
      expect.stringMatching(/f1\/floor.*Class f1 of f1 has no Reference Car/),
    ]);
  });
});
