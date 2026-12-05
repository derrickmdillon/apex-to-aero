import { describe, expect, it } from "vitest";
import { createCatalogue } from "../catalogue.ts";
import type { Prose, ProseInline } from "../model.ts";
import { fixtureWith } from "./fixture.ts";
import { parseContent } from "./parse.ts";

function catalogueOf(files: Record<string, string>) {
  const result = parseContent(files);
  if (!result.ok) throw new Error(JSON.stringify(result.problems, null, 2));
  return createCatalogue(result.content);
}

/** The highlighted runs of text in some prose, as [text, Term ID] pairs. */
function highlights(prose: Prose): [string, string][] {
  const inInlines = (inlines: readonly ProseInline[]): [string, string][] =>
    inlines.flatMap((inline): [string, string][] => {
      switch (inline.type) {
        case "text":
          return [];
        case "term":
          return [[textOf(inline.children), inline.term]];
        case "strong":
        case "emphasis":
        case "link":
          return inInlines(inline.children);
      }
    });
  return prose.flatMap((block) =>
    block.type === "paragraph"
      ? inInlines(block.children)
      : block.items.flatMap(inInlines)
  );
}

function textOf(inlines: readonly ProseInline[]): string {
  return inlines
    .map((inline) =>
      inline.type === "text" ? inline.value : textOf(inline.children)
    )
    .join("");
}

const SOURCES = `sources:
  - title: Sporting Regulations
    publisher: FIA
    url: https://www.fia.com/regulation/category/110
verified: false`;

function term(name: string, alternativeNames: string[] = []) {
  return `
name: ${name}
alternativeNames: [${alternativeNames.map((n) => JSON.stringify(n)).join(", ")}]
definition: A word for something.
${SOURCES}
`;
}

/** A Location whose body is `body`, in the valid fixture. */
function garageSaying(body: string, terms: Record<string, string> = {}) {
  return catalogueOf(
    fixtureWith({
      "f1/locations/garage.md": `---
name: Garage
order: 2
${SOURCES}
---
${body}
`,
      ...terms,
    })
  );
}

describe("Term highlighting", () => {
  it("marks a Term's name in prose without any markup", () => {
    const catalogue = garageSaying("The mechanics check the plank here.");

    expect(highlights(catalogue.get("location", "f1/garage").body)).toEqual([
      ["plank", "f1/plank"],
    ]);
    expect(catalogue.whereTaught("f1/plank")).toContainEqual({
      kind: "location",
      id: "f1/garage",
    });
  });

  it("marks alternative names, plurals and other capitalisations as the same Term", () => {
    const catalogue = garageSaying(
      "Skid blocks wear quickly. Each Plank is\nweighed; so is the SKID BLOCK."
    );

    expect(highlights(catalogue.get("location", "f1/garage").body)).toEqual([
      ["Skid blocks", "f1/plank"],
      ["Plank", "f1/plank"],
      ["SKID BLOCK", "f1/plank"],
    ]);
  });

  it("matches a name across a line break and with either apostrophe", () => {
    const catalogue = garageSaying(
      "Points count to the Constructors’\nChampionship.",
      {
        "f1/terms/constructors-championship.yaml": term(
          "Constructors' Championship"
        ),
      }
    );

    expect(highlights(catalogue.get("location", "f1/garage").body)).toEqual([
      ["Constructors’\nChampionship", "f1/constructors-championship"],
    ]);
  });

  it("prefers the longest name, so a Term inside another Term's name isn't split off", () => {
    const catalogue = garageSaying(
      "Sprint Qualifying sets the grid for the Sprint.",
      {
        "f1/terms/sprint.yaml": term("Sprint"),
        "f1/terms/sprint-qualifying.yaml": term("Sprint Qualifying", [
          "Sprint Shootout",
        ]),
      }
    );

    expect(highlights(catalogue.get("location", "f1/garage").body)).toEqual([
      ["Sprint Qualifying", "f1/sprint-qualifying"],
      ["Sprint", "f1/sprint"],
    ]);
  });

  it("only matches whole words", () => {
    const catalogue = garageSaying("A planking session, then a gangplank.");

    expect(highlights(catalogue.get("location", "f1/garage").body)).toEqual([]);
  });

  it("keeps a writer's explicit markup and leaves web links alone", () => {
    const catalogue = garageSaying(
      "The [wooden strip](term:plank) is in the [plank rules](https://www.fia.com/), **plank** included.",
      { "f1/terms/wooden-strip.yaml": term("Wooden strip") }
    );

    expect(highlights(catalogue.get("location", "f1/garage").body)).toEqual([
      ["wooden strip", "f1/plank"],
      ["plank", "f1/plank"],
    ]);
  });

  it("doesn't highlight a Term inside its own definition, but does mark other Terms there", () => {
    const catalogue = garageSaying("Where the car is prepared.", {
      "f1/terms/sprint.yaml": `
name: Sprint
definition: A short race, run before the plank is checked. A Sprint pays fewer points.
${SOURCES}
`,
    });

    expect(highlights(catalogue.get("term", "f1/sprint").definition)).toEqual([
      ["plank", "f1/plank"],
    ]);
    expect(catalogue.whereTaught("f1/plank")).toContainEqual({
      kind: "term",
      id: "f1/sprint",
    });
  });
});
