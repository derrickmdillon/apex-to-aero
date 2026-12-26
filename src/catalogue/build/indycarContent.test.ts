import { describe, expect, it } from "vitest";
import type { Term } from "../model.ts";
import { plainText, realCatalogue } from "./realContent.ts";

/** The names of the Roles a Learner meets at a Location. */
function namesAt(location: string): string[] {
  return realCatalogue()
    .rolesAt(location)
    .map((role) => role.name);
}

describe("the IndyCar Series content", () => {
  it("describes the IndyCar Series as of the 2026 Regulation Era, with INDYCAR and INDYCAR Officiating as its Sanctioning Bodies and one Class", () => {
    const catalogue = realCatalogue();
    const indycar = catalogue.get("series", "indycar");

    expect(indycar.name).toBe("IndyCar Series");
    expect(indycar.shortName).toBe("IndyCar");
    expect(indycar.regulationEra).toBe(2026);
    expect(indycar.classes.map((c) => c.name)).toEqual(["IndyCar"]);
    expect(indycar.classes[0]?.setup).toContain("superspeedway");
    expect(
      indycar.sanctioningBodies.map((id) => {
        const { name, type } = catalogue.get("ecosystem", id);
        return { name, type };
      })
    ).toEqual([
      { name: "INDYCAR", type: "sanctioning-body" },
      { name: "INDYCAR Officiating", type: "sanctioning-body" },
    ]);
  });

  it("gives the Overview its nine sections, in reading order", () => {
    const sections = realCatalogue().overview("indycar").sections;

    expect(sections.map((s) => s.title)).toEqual([
      "The race weekend",
      "Track types",
      "The Indianapolis 500",
      "Points and the championships",
      "Pit stops",
      "Tyres",
      "Cautions and restarts",
      "Push to pass and the hybrid system",
      "Charters and the Sanctioning Bodies",
    ]);
  });

  it("organises the team into its seven Departments", () => {
    const departments = realCatalogue().list("department", "indycar");

    expect(departments.map((d) => d.name).sort()).toEqual([
      "Car Build",
      "Drivers",
      "Race Operations",
      "Strategy",
      "Team Management",
      "Trackside Engineering",
      "Vehicle Performance",
    ]);
  });
});

describe("the IndyCar Series Journey at the track", () => {
  it("meets the Driver at the cockpit, and the Chief Mechanic and Mechanic in the garage", () => {
    expect(namesAt("indycar/cockpit")).toEqual(["Driver"]);
    expect(namesAt("indycar/garage")).toEqual(
      expect.arrayContaining(["Chief Mechanic", "Mechanic"])
    );
  });

  it("meets the engineers, the Strategist and the pit crew at the timing stand, and the Spotter at the spotter stand", () => {
    expect(namesAt("indycar/timing-stand")).toEqual(
      expect.arrayContaining([
        "Race Engineer",
        "Data Engineer",
        "Strategist",
        "Chief Mechanic",
        "Tire Changer",
        "Fueler",
        "Air Jack Operator",
      ])
    );
    expect(namesAt("indycar/spotter-stand")).toEqual(["Spotter"]);
  });

  it("says who usually does each race-day pit crew job", () => {
    const catalogue = realCatalogue();
    const unsaid = ["tire-changer", "fueler", "air-jack-operator"].filter(
      (role) =>
        !/mechanics/.test(
          plainText(catalogue.get("role", `indycar/${role}`).summary)
        )
    );

    expect(unsaid).toEqual([]);
  });

  it("teaches the Manufacturer's engine engineers at the timing stand, without making them a Role of the team", () => {
    const catalogue = realCatalogue();
    const roles = catalogue.list("role", "indycar").map((role) => role.name);

    expect(
      plainText(catalogue.get("location", "indycar/timing-stand").body)
    ).toContain("engine engineers");
    expect(roles.filter((name) => /engine\b/i.test(name))).toEqual([]);
  });

  it("is set at the Indianapolis 500, and says at each trackside Location what changes on road and street courses", () => {
    const catalogue = realCatalogue();
    const trackside = [
      "indycar/cockpit",
      "indycar/garage",
      "indycar/timing-stand",
      "indycar/spotter-stand",
    ];
    const silent = trackside.filter(
      (id) =>
        !plainText(catalogue.get("location", id).body).includes(
          "On road and street courses"
        )
    );

    expect(plainText(catalogue.overview("indycar").body)).toContain(
      "set at the Indianapolis 500"
    );
    expect(silent).toEqual([]);
  });

  it("teaches push to pass, the weight jacker and the aeroscreen at the cockpit", () => {
    const catalogue = realCatalogue();
    const cockpit = { kind: "location", id: "indycar/cockpit" };

    for (const term of ["push-to-pass", "weight-jacker", "aeroscreen"]) {
      expect(catalogue.whereTaught(`indycar/${term}`)).toContainEqual(cockpit);
    }
  });
});

describe("the IndyCar Series Journey at the team's home base and beyond", () => {
  it("moves outward from the car to the track, the home base and the Ecosystem", () => {
    const locations = realCatalogue().list("location", "indycar");

    expect(locations.map((l) => l.id)).toEqual([
      "indycar/cockpit",
      "indycar/garage",
      "indycar/timing-stand",
      "indycar/spotter-stand",
      "indycar/remote-operations",
      "indycar/race-shop",
      "indycar/ecosystem",
    ]);
  });

  it("meets the team's leaders, its Vehicle Performance engineers and the car's builders at the race shop", () => {
    expect(namesAt("indycar/race-shop")).toEqual(
      expect.arrayContaining([
        "Team Principal",
        "Team Manager",
        "Technical Director",
        "Performance Engineer",
        "Damper Engineer",
        "Simulation Engineer",
        "Fabricator",
        "Chief Mechanic",
        "Mechanic",
      ])
    );
  });

  it("explains the engine lease, and the Manufacturers' own engineers, through the Manufacturers in the Ecosystem", () => {
    const manufacturers = realCatalogue()
      .list("ecosystem", "indycar")
      .filter((entity) => entity.type === "manufacturer")
      .map((entity) => plainText(entity.summary))
      .join(" ");

    expect(manufacturers).toContain("lease");
    expect(manufacturers).toMatch(/engineers[^.]*not for them/);
  });
});

describe("the IndyCar Reference Car", () => {
  it("breaks every Assembly into Components", () => {
    const empty = realCatalogue()
      .list("assembly", "indycar")
      .filter((assembly) => assembly.components.length === 0)
      .map((assembly) => assembly.name);

    expect(empty).toEqual([]);
  });

  it("gives an Assembly to every Department but those that don't work on the car's parts", () => {
    const catalogue = realCatalogue();
    const without = catalogue
      .list("department", "indycar")
      .filter((d) => catalogue.assembliesOwnedBy(d.id).length === 0)
      .map((d) => d.name)
      .sort();

    expect(without).toEqual(["Drivers", "Strategy", "Team Management"]);
  });

  it("says on every Assembly whether it is standard, Manufacturer-supplied or open to the team", () => {
    const unsaid = realCatalogue()
      .list("assembly", "indycar")
      .filter(
        (assembly) =>
          !/standard\b|manufacturer-supplied|open to the team/i.test(
            plainText(assembly.summary)
          )
      )
      .map((assembly) => assembly.name);

    expect(unsaid).toEqual([]);
  });

  it("teaches the dampers on both suspensions as open to the team, and the weight jacker on the rear only", () => {
    const catalogue = realCatalogue();
    const componentsOf = (axle: string) =>
      catalogue
        .get("assembly", `indycar/${axle}-suspension`)
        .components.map((component) => component.name);

    for (const axle of ["front", "rear"]) {
      const dampers = catalogue.get(
        "component",
        `indycar/${axle}-suspension/dampers`
      );
      expect(plainText(dampers.summary)).toMatch(/open to the team/i);
    }
    expect(componentsOf("rear")).toContain("Weight jacker");
    expect(componentsOf("front")).not.toContain("Weight jacker");
  });

  it("explains on the parts that change with the track what road courses and short ovals need", () => {
    const catalogue = realCatalogue();
    const silent = [
      "front-wing",
      "rear-wing",
      "underwing",
      "bodywork",
      "brakes",
    ].filter((id) => {
      const text = plainText(
        catalogue.get("assembly", `indycar/${id}`).summary
      );
      return !/road (and street )?course/i.test(text) || !/oval/i.test(text);
    });

    expect(silent).toEqual([]);
  });

  it("shows the leased engine's Lifing: its season mileage and the penalty for an early change, cited to INDYCAR", () => {
    const catalogue = realCatalogue();
    const { lifing } = catalogue.get("component", "indycar/engine/block");
    const text = lifing === null ? "" : plainText(lifing.summary);

    expect(text).toContain("10,000 miles");
    expect(text).toMatch(/grid places|places on the grid/);
    expect(lifing?.sources.map((s) => s.publisher)).toContain("INDYCAR");
  });

  it("says that a team may not open its engine, and who may", () => {
    const summary = plainText(
      realCatalogue().get("assembly", "indycar/engine").summary
    );

    expect(summary).toMatch(/open/i);
    expect(summary).toMatch(/seal/i);
    expect(summary).toContain("Manufacturer's job");
    expect(summary).toContain("INDYCAR's approval");
  });

  it("compares the aeroscreen with F1's halo, citing a source for the F1 side", () => {
    const catalogue = realCatalogue();
    const aeroscreen = catalogue.get("assembly", "indycar/aeroscreen");
    const halo = catalogue.get("assembly", "f1/halo");

    expect(plainText(aeroscreen.summary)).toMatch(/halo/i);
    expect(aeroscreen.sources.map((s) => s.url)).toEqual(
      expect.arrayContaining(halo.sources.map((s) => s.url))
    );
  });
});

describe("the IndyCar Series Terms", () => {
  const OTHER_SERIES = ["f1", "nascar-cup", "wec"];

  /** IndyCar entries and the other Series' entries they could be mistaken for. */
  const OVERLAPS = [
    ["aeroscreen", "assembly", "f1/halo"],
    ["alternate-tyre", "term", "f1/compound"],
    ["caution", "term", "f1/safety-car"],
    ["chief-mechanic", "term", "nascar-cup/car-chief"],
    ["chief-mechanic", "term", "nascar-cup/crew-chief"],
    ["engine-change-out", "term", "f1/grid-penalty"],
    ["entrant-points", "term", "f1/constructors-championship"],
    ["entrant-points", "term", "nascar-cup/owner-points"],
    ["fast-six", "term", "f1/qualifying"],
    ["fast-six", "term", "wec/hyperpole"],
    ["impound", "term", "f1/parc-ferme"],
    ["oversteer", "term", "nascar-cup/loose"],
    ["pace-car", "term", "f1/safety-car"],
    ["pit-commitment-line", "term", "nascar-cup/commitment-line"],
    ["primary-tyre", "term", "f1/compound"],
    ["push-to-pass", "term", "wec/power-step"],
    ["short-oval", "term", "nascar-cup/short-track"],
    ["spec-car", "term", "f1/standard-supply-component"],
    ["spec-car", "term", "nascar-cup/single-source-part"],
    ["sticker-tyre", "term", "nascar-cup/stickers-and-scuffs"],
    ["timing-stand", "location", "f1/pit-wall"],
    ["timing-stand", "term", "nascar-cup/pit-box"],
    ["understeer", "term", "nascar-cup/tight"],
    ["wave-by", "term", "nascar-cup/wave-around"],
    ["wet-tyre", "term", "nascar-cup/wet-weather-tyre"],
  ] as const;

  /** Whether a Term names the other entry's Series and shares a source with it. */
  function comparesWith(
    term: Term,
    other: { series: string; sources: readonly { url: string }[] }
  ): boolean {
    const series = realCatalogue().get("series", other.series);
    const text = plainText(term.definition);
    return (
      (text.includes(series.name) || text.includes(series.shortName)) &&
      term.sources.some((source) =>
        other.sources.some((theirs) => theirs.url === source.url)
      )
    );
  }

  it("say, for a name another Series also uses, how IndyCar differs, citing a source for the other Series", () => {
    const catalogue = realCatalogue();
    const silent = catalogue.list("term", "indycar").flatMap((term) =>
      OTHER_SERIES.flatMap((series) => catalogue.list("term", series))
        .filter((twin) => twin.name.toLowerCase() === term.name.toLowerCase())
        .filter((twin) => !comparesWith(term, twin))
        .map((twin) => `${term.id} vs ${twin.id}`)
    );

    expect(silent).toEqual([]);
  });

  it("say how IndyCar differs where another Series has a similar thing under another name, citing a source for it", () => {
    const catalogue = realCatalogue();
    const silent = OVERLAPS.filter(
      ([id, kind, other]) =>
        !comparesWith(
          catalogue.get("term", `indycar/${id}`),
          catalogue.get(kind, other)
        )
    ).map(([id, , other]) => `${id} vs ${other}`);

    expect(silent).toEqual([]);
  });

  it("compare a pit stop with all three other Series, and lead the Learner there from the Overview", () => {
    const catalogue = realCatalogue();
    const pitStop = catalogue.get("term", "indycar/pit-stop");

    for (const series of OTHER_SERIES) {
      expect(
        comparesWith(pitStop, catalogue.get("term", `${series}/pit-stop`))
      ).toBe(true);
    }
    expect(catalogue.whereTaught("indycar/pit-stop")).toContainEqual({
      kind: "overview-section",
      id: "indycar/pit-stops",
    });
  });

  it("leave out names no source supports for IndyCar: loose, tight, and pit box for the timing stand", () => {
    const names = (id: string) => {
      const term = realCatalogue().get("term", `indycar/${id}`);
      return [term.name, ...term.alternativeNames].map((n) => n.toLowerCase());
    };

    expect(names("understeer")).not.toContain("tight");
    expect(names("oversteer")).not.toContain("loose");
    expect(names("timing-stand")).not.toContain("pit box");
  });
});

describe("the IndyCar Series Roles", () => {
  it.each([
    [
      "race-engineer",
      ["f1/race-engineer", "nascar-cup/crew-chief", "wec/car-engineer"],
    ],
    [
      "strategist",
      ["f1/strategy-engineer", "nascar-cup/strategist", "wec/strategist"],
    ],
    ["spotter", ["nascar-cup/spotter"]],
    ["chief-mechanic", ["f1/number-one-mechanic", "nascar-cup/car-chief"]],
    ["fueler", ["nascar-cup/fueler", "wec/refueller"]],
    ["data-engineer", ["wec/data-engineer"]],
    ["simulation-engineer", ["nascar-cup/simulation-engineer"]],
  ])(
    "compare the %s with Roles in other Series, declared once and shown from both",
    (id, others) => {
      const catalogue = realCatalogue();
      const role = catalogue.get("role", `indycar/${id}`);
      const shown = catalogue.comparableRoles(role.id).map((r) => r.id);

      expect([...shown].sort()).toEqual([...others].sort());
      for (const other of others) {
        expect(catalogue.comparableRoles(other).map((r) => r.id)).toContain(
          role.id
        );
        const declared = [
          role.comparableTo.includes(other),
          catalogue.get("role", other).comparableTo.includes(role.id),
        ].filter(Boolean);
        expect(declared).toHaveLength(1);
      }
    }
  );
});
