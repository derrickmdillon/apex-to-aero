import { describe, expect, it } from "vitest";
import type { Term } from "../catalogue/index.ts";
import { searchTerms } from "./search.ts";

function term(name: string, alternativeNames: string[], definition: string) {
  return {
    kind: "term",
    id: `f1/${name.toLowerCase().replace(/\W+/g, "-")}`,
    series: "f1",
    name,
    alternativeNames,
    definition: [
      { type: "paragraph", children: [{ type: "text", value: definition }] },
    ],
    sources: [],
    verified: false,
  } satisfies Term;
}

const dictionary = [
  term("Constructors' Championship", ["WCC"], "The title for the team."),
  term("Cost cap", ["budget cap"], "How much a team may spend."),
  term("Pit stop", [], "When a car stops in the pit lane."),
  term("Sprint", ["Sprint race"], "A short race on Saturday."),
  term("Sprint Qualifying", ["Sprint Shootout"], "Sets the grid."),
  term("Starting grid", ["grid"], "The order the cars start a Sprint in."),
];

const namesFor = (query: string) =>
  searchTerms(dictionary, query).map((t) => t.name);

describe("searching the Dictionary", () => {
  it("lists every Term when the search is empty", () => {
    expect(namesFor("  ")).toHaveLength(dictionary.length);
  });

  it("finds a Term by one of its alternative names", () => {
    expect(namesFor("budget")).toEqual(["Cost cap"]);
    expect(namesFor("shootout")).toEqual(["Sprint Qualifying"]);
  });

  it("ignores case, apostrophes and extra spaces", () => {
    expect(namesFor("CONSTRUCTORS  championship")).toEqual([
      "Constructors' Championship",
    ]);
  });

  it("puts Terms whose names match before Terms that only mention it", () => {
    expect(namesFor("sprint")).toEqual([
      "Sprint",
      "Sprint Qualifying",
      "Starting grid",
    ]);
  });

  it("finds nothing for a word no Term uses", () => {
    expect(namesFor("drs")).toEqual([]);
  });
});
