import { describe, expect, it } from "vitest";
import { registeredCarParts } from "../../car-explorer/scene/referenceCars.ts";
import {
  referenceCarFor,
  referenceCarProblems,
  referenceCarsIn,
} from "../../car-explorer/seriesWithCars.ts";
import {
  assemblyAsked,
  assemblyHref,
  componentAsked,
  componentHref,
} from "../../deepLinks.ts";
import { routeFor } from "../../screens.ts";
import { hasLocationProp } from "../../journey/diorama/locationProps.ts";
import { createCatalogue, type Catalogue } from "../catalogue.ts";
import type { Prose, ProseInline } from "../model.ts";
import { CONTENT_DIR, readContentFiles } from "./files.ts";
import { parseContent } from "./parse.ts";
import { formatProblems } from "./vitePlugin.ts";

const result = parseContent(readContentFiles(CONTENT_DIR));

/** The text a Learner reads in some prose, with line breaks as spaces. */
function plainText(prose: Prose): string {
  const inline = (nodes: readonly ProseInline[]): string =>
    nodes
      .map((node) =>
        node.type === "text" ? node.value : inline(node.children)
      )
      .join("");
  return prose
    .map((block) =>
      block.type === "paragraph"
        ? inline(block.children)
        : block.items.map(inline).join(" ")
    )
    .join(" ")
    .replace(/\s+/g, " ");
}

/** The catalogue of the real content files; fails the test if they don't load. */
function realCatalogue(): Catalogue {
  if (!result.ok) {
    throw new Error(
      `The content files don't load:\n${formatProblems(result.problems)}`
    );
  }
  return createCatalogue(result.content);
}

/** The name of the Department a Role of the real content belongs to. */
function departmentOf(role: string): string {
  const catalogue = realCatalogue();
  return catalogue.get("department", catalogue.get("role", role).department)
    .name;
}

describe("the real content files", () => {
  it("pass every content check", () => {
    expect(result.ok ? "" : formatProblems(result.problems)).toBe("");
  });

  it("describe Formula 1 as of the 2026 Regulation Era, with the FIA as its Sanctioning Body", () => {
    const catalogue = realCatalogue();
    const f1 = catalogue.get("series", "f1");

    expect(f1.name).toBe("Formula 1");
    expect(f1.regulationEra).toBe(2026);
    expect(
      f1.sanctioningBodies.map((id) => {
        const { name, type } = catalogue.get("ecosystem", id);
        return { name, type };
      })
    ).toEqual([
      {
        name: "FIA (Fédération Internationale de l'Automobile)",
        type: "sanctioning-body",
      },
    ]);
  });

  it("describe the NASCAR Cup Series, by its full name, as of the 2026 Regulation Era, with NASCAR as its Sanctioning Body and the Next Gen car as its one Class", () => {
    const catalogue = realCatalogue();
    const cup = catalogue.get("series", "nascar-cup");

    expect(cup.name).toBe("NASCAR Cup Series");
    expect(cup.regulationEra).toBe(2026);
    expect(cup.classes.map((c) => c.name)).toEqual(["Next Gen"]);
    expect(
      cup.sanctioningBodies.map((id) => catalogue.get("ecosystem", id).name)
    ).toEqual(["NASCAR"]);
  });

  it("describe WEC as of the 2026 Regulation Era, with the FIA and the ACO as its Sanctioning Bodies and Hypercar and LMGT3 as its Classes", () => {
    const catalogue = realCatalogue();
    const wec = catalogue.get("series", "wec");

    expect(wec.name).toBe("FIA World Endurance Championship");
    expect(wec.shortName).toBe("WEC");
    expect(wec.regulationEra).toBe(2026);
    expect(wec.classes.map((c) => c.name)).toEqual(["Hypercar", "LMGT3"]);
    expect(
      wec.sanctioningBodies.map((id) => {
        const { name, type } = catalogue.get("ecosystem", id);
        return { name, type };
      })
    ).toEqual([
      {
        name: "FIA (Fédération Internationale de l'Automobile)",
        type: "sanctioning-body",
      },
      { name: "ACO (Automobile Club de l'Ouest)", type: "sanctioning-body" },
    ]);
  });

  it("give the WEC Overview its weekend, points, pit stop, multi-class, Balance of Performance and driver line-up sections, in order", () => {
    const sections = realCatalogue().overview("wec").sections;

    expect(sections.map((s) => s.title)).toEqual([
      "The race weekend",
      "Points and the titles",
      "Pit stops",
      "Multi-class racing",
      "Balance of Performance",
      "Driver line-ups and ratings",
    ]);
  });

  it("start the WEC Journey at the cockpit, meeting the Driver of the Drivers Department", () => {
    const catalogue = realCatalogue();
    const [first] = catalogue.list("location", "wec");
    const driver = catalogue.get("role", "wec/driver");

    expect(first?.id).toBe("wec/cockpit");
    expect(catalogue.rolesAt("wec/cockpit").map((r) => r.name)).toContain(
      "Driver"
    );
    expect(catalogue.get("department", driver.department).name).toBe("Drivers");
  });

  it("take the WEC Journey from the cockpit to the garage, meeting the Mechanic of Race Operations there", () => {
    const catalogue = realCatalogue();
    const [first, second] = catalogue.list("location", "wec");
    const mechanic = catalogue.get("role", "wec/mechanic");

    expect([first?.id, second?.id]).toEqual(["wec/cockpit", "wec/garage"]);
    expect(catalogue.rolesAt("wec/garage").map((r) => r.name)).toContain(
      "Mechanic"
    );
    expect(catalogue.get("department", mechanic.department).name).toBe(
      "Race Operations"
    );
  });

  it("meet the Car Controller and the Refueller of Race Operations at the WEC garage, where the pit stops happen", () => {
    const catalogue = realCatalogue();
    expect(catalogue.rolesAt("wec/garage").map((r) => r.name)).toEqual(
      expect.arrayContaining(["Car Controller", "Refueller"])
    );
    expect(departmentOf("wec/car-controller")).toBe("Race Operations");
    expect(departmentOf("wec/refueller")).toBe("Race Operations");
  });

  it("meet the Car Engineer of Trackside Engineering and the Strategist at the WEC pit wall", () => {
    const catalogue = realCatalogue();
    expect(catalogue.rolesAt("wec/pit-wall").map((r) => r.name)).toEqual(
      expect.arrayContaining(["Car Engineer", "Strategist"])
    );
    expect(departmentOf("wec/car-engineer")).toBe("Trackside Engineering");
    expect(departmentOf("wec/strategist")).toBe("Strategy");
  });

  it("meet the Strategist, the Tyre Engineer and the Hybrid / Energy Engineer at the WEC engineering office", () => {
    const catalogue = realCatalogue();
    expect(
      catalogue.rolesAt("wec/engineering-office").map((r) => r.name)
    ).toEqual(
      expect.arrayContaining([
        "Strategist",
        "Tyre Engineer",
        "Hybrid / Energy Engineer",
      ])
    );
    expect(departmentOf("wec/tyre-engineer")).toBe("Trackside Engineering");
    expect(departmentOf("wec/hybrid-engineer")).toBe("Powertrain and Hybrid");
  });

  it("meet the Driver and the Physio / Performance Coach of the Drivers Department at the WEC driver room", () => {
    const catalogue = realCatalogue();
    expect(catalogue.rolesAt("wec/driver-room").map((r) => r.name)).toEqual(
      expect.arrayContaining(["Driver", "Physio / Performance Coach"])
    );
    expect(departmentOf("wec/physio")).toBe("Drivers");
  });

  it("walk the WEC Journey outward through its eight Locations, from the cockpit to the Ecosystem", () => {
    const locations = realCatalogue().list("location", "wec");

    expect(locations.map((l) => l.id)).toEqual([
      "wec/cockpit",
      "wec/garage",
      "wec/pit-wall",
      "wec/engineering-office",
      "wec/driver-room",
      "wec/remote-operations",
      "wec/factory",
      "wec/ecosystem",
    ]);
  });

  it("meet the team's leaders and the car's designers and builders at the WEC factory, and engineers following the data from remote operations", () => {
    const catalogue = realCatalogue();
    const namesAt = (location: string) =>
      catalogue.rolesAt(location).map((role) => role.name);
    const departmentsAt = (location: string) =>
      catalogue
        .rolesAt(location)
        .map((role) => catalogue.get("department", role.department).name);

    expect(namesAt("wec/factory")).toEqual(
      expect.arrayContaining([
        "Team Principal",
        "Technical Director",
        "Aerodynamicist",
        "Powertrain Engineer",
        "Build Technician",
      ])
    );
    expect(departmentsAt("wec/factory")).toEqual(
      expect.arrayContaining([
        "Team Management",
        "Aerodynamics",
        "Powertrain and Hybrid",
        "Car Build",
      ])
    );
    expect(namesAt("wec/remote-operations")).toContain("Data Engineer");
    expect(departmentsAt("wec/remote-operations")).toContain("Electronics");
  });

  it("show both Sanctioning Bodies, the Manufacturers, and the chassis, hybrid, tyre, fuel and timing Suppliers in the WEC Ecosystem", () => {
    const ecosystem = realCatalogue().list("ecosystem", "wec");
    const namesOf = (type: string) =>
      ecosystem.filter((e) => e.type === type).map((e) => e.name);

    expect(namesOf("sanctioning-body")).toHaveLength(2);
    expect(namesOf("manufacturer")).toEqual(["Manufacturers"]);
    expect(namesOf("supplier")).toEqual(
      expect.arrayContaining([
        "LMDh chassis makers",
        "LMDh hybrid suppliers",
        "Tyre suppliers",
        "Fuel supplier",
        "Timing supplier",
      ])
    );
  });

  it("teach the stint in the WEC Overview's driver line-ups and at the cockpit", () => {
    const taught = realCatalogue().whereTaught("wec/stint");

    expect(taught).toContainEqual({
      kind: "overview-section",
      id: "wec/driver-line-ups",
    });
    expect(taught).toContainEqual({ kind: "location", id: "wec/cockpit" });
  });

  it("offer the WEC data and performance engineering Deep Dive at the garage, the engineering office and the remote operations room, pointing to the data logger and the torque sensors", () => {
    const catalogue = realCatalogue();
    const dataAt = (location: string) =>
      catalogue
        .deepDivesAt(location)
        .find(
          (deepDive) => deepDive.subject === "data-performance-engineering"
        );

    for (const location of [
      "wec/garage",
      "wec/engineering-office",
      "wec/remote-operations",
    ]) {
      expect(dataAt(location)?.id).toBe("wec/data-performance-engineering");
    }
    expect(
      dataAt("wec/garage")?.sections.flatMap((section) => section.components)
    ).toEqual(
      expect.arrayContaining([
        "wec/electronics/data-logger",
        "wec/gearbox/driveshafts",
      ])
    );
  });

  it("offer the WEC strategy Deep Dive at the pit wall and the engineering office, covering Full Course Yellow, Slow Zones and the Safety Car, and pointing to both cars' tyres", () => {
    const catalogue = realCatalogue();
    const strategyAt = (location: string) =>
      catalogue
        .deepDivesAt(location)
        .find((deepDive) => deepDive.subject === "strategy");
    const strategy = strategyAt("wec/pit-wall");

    expect(strategy?.id).toBe("wec/strategy");
    expect(strategyAt("wec/engineering-office")?.id).toBe("wec/strategy");
    expect(strategy?.sections.map((section) => section.title)).toEqual(
      expect.arrayContaining([
        "Full Course Yellow and Slow Zones",
        "The Safety Car",
      ])
    );
    expect(strategy?.sections.flatMap((section) => section.components)).toEqual(
      expect.arrayContaining([
        "wec/wheels-and-tyres/tyres",
        "wec/lmgt3-wheels-and-tyres/tyres",
      ])
    );
    expect(catalogue.whereTaught("wec/stint")).toContainEqual({
      kind: "deep-dive",
      id: "wec/strategy",
    });
  });

  it("give the NASCAR Cup Series Overview its rules, weekend, stages, points, charters, cautions, pit stop, tyre and rules package sections, in order", () => {
    const sections = realCatalogue().overview("nascar-cup").sections;

    expect(sections.map((s) => s.title)).toEqual([
      "Who sets the rules",
      "The race weekend",
      "Stages and stage points",
      "Points and The Chase",
      "Charters and Open Teams",
      "Cautions and restarts",
      "Pit stops",
      "Tyres",
      "Rules packages by track type",
    ]);
  });

  it("highlight Terms in the NASCAR Cup Series Overview where they are taught", () => {
    const catalogue = realCatalogue();
    const section = (id: string) => ({ kind: "overview-section", id });

    expect(catalogue.whereTaught("nascar-cup/stage-points")).toContainEqual(
      section("nascar-cup/stages")
    );
    expect(catalogue.whereTaught("nascar-cup/free-pass")).toContainEqual(
      section("nascar-cup/cautions")
    );
  });

  it("start the NASCAR Cup Series Journey at the car and cockpit, then go to the garage and hauler", () => {
    const locations = realCatalogue().list("location", "nascar-cup");

    expect(locations.slice(0, 2).map((l) => l.id)).toEqual([
      "nascar-cup/cockpit",
      "nascar-cup/garage",
    ]);
  });

  it("meet the Driver at the NASCAR Cup Series cockpit, and the Car Chief's road crew and the Hauler Driver in the garage", () => {
    const catalogue = realCatalogue();
    const namesAt = (location: string) =>
      catalogue.rolesAt(location).map((role) => role.name);
    expect(namesAt("nascar-cup/cockpit")).toContain("Driver");
    expect(namesAt("nascar-cup/garage")).toEqual(
      expect.arrayContaining([
        "Car Chief",
        "Mechanic",
        "Tire Technician",
        "Engine Tuner",
        "Hauler Driver",
      ])
    );
    expect(departmentOf("nascar-cup/driver")).toBe("Drivers");
    expect(departmentOf("nascar-cup/car-chief")).toBe("Race Operations");
  });

  it("continue the NASCAR Cup Series Journey from the garage to the pit box, the spotter stand, the war room and the race shop", () => {
    const locations = realCatalogue().list("location", "nascar-cup");

    expect(locations.slice(1, 6).map((l) => l.id)).toEqual([
      "nascar-cup/garage",
      "nascar-cup/pit-box",
      "nascar-cup/spotter-stand",
      "nascar-cup/remote-operations",
      "nascar-cup/race-shop",
    ]);
  });

  it("end the NASCAR Cup Series Journey in the Ecosystem, after the race shop, with a Sanctioning Body, Manufacturers and Suppliers", () => {
    const catalogue = realCatalogue();
    const locations = catalogue.list("location", "nascar-cup");
    const typesOf = new Set(
      catalogue.list("ecosystem", "nascar-cup").map((entity) => entity.type)
    );

    expect(locations.map((l) => l.id).slice(-2)).toEqual([
      "nascar-cup/race-shop",
      "nascar-cup/ecosystem",
    ]);
    expect([...typesOf].sort()).toEqual([
      "manufacturer",
      "sanctioning-body",
      "supplier",
    ]);
  });

  it("meet the Crew Chief and the over-the-wall crew at the pit box, the Spotter at the spotter stand, the Strategist in the war room and the car's builders and the team's leaders at the race shop", () => {
    const catalogue = realCatalogue();
    const namesAt = (location: string) =>
      catalogue.rolesAt(location).map((role) => role.name);
    expect(namesAt("nascar-cup/pit-box")).toEqual(
      expect.arrayContaining([
        "Crew Chief",
        "Race Engineer",
        "Jackman",
        "Front Tire Changer",
        "Rear Tire Changer",
        "Tire Carrier",
        "Fueler",
      ])
    );
    expect(namesAt("nascar-cup/spotter-stand")).toEqual(["Spotter"]);
    expect(namesAt("nascar-cup/remote-operations")).toContain("Strategist");
    expect(namesAt("nascar-cup/race-shop")).toEqual(
      expect.arrayContaining([
        "Performance Engineer",
        "Simulation Engineer",
        "Simulator Driver",
        "Car Builder",
        "Quality Control Inspector",
        "Competition Director",
        "Team Owner",
      ])
    );
    expect(departmentOf("nascar-cup/crew-chief")).toBe("Trackside Engineering");
    expect(departmentOf("nascar-cup/fueler")).toBe("Pit Crew");
    expect(departmentOf("nascar-cup/team-owner")).toBe("Team Management");
  });

  it("teach the spotter, crew chief, car chief and war room Terms at the NASCAR Cup Series Locations where the Learner meets them", () => {
    const catalogue = realCatalogue();
    const location = (id: string) => ({ kind: "location", id });

    expect(catalogue.whereTaught("nascar-cup/spotter")).toContainEqual(
      location("nascar-cup/spotter-stand")
    );
    expect(catalogue.whereTaught("nascar-cup/crew-chief")).toContainEqual(
      location("nascar-cup/pit-box")
    );
    expect(catalogue.whereTaught("nascar-cup/car-chief")).toContainEqual(
      location("nascar-cup/garage")
    );
    expect(catalogue.whereTaught("nascar-cup/war-room")).toContainEqual(
      location("nascar-cup/remote-operations")
    );
  });

  it("teach every Term in a lesson, not only in another Term's definition, in every Series", () => {
    const catalogue = realCatalogue();
    const untaught = catalogue
      .allSeries()
      .flatMap((series) => catalogue.list("term", series.id))
      .filter((term) =>
        catalogue.whereTaught(term.id).every((ref) => ref.kind === "term")
      )
      .map((term) => term.id);

    expect(untaught).toEqual([]);
  });

  it("say, in a NASCAR Cup Series Term that overlaps an F1 Term or Location, how they differ, citing a source for the F1 side", () => {
    const catalogue = realCatalogue();
    const overlaps = [
      ["nascar-cup/caution", catalogue.get("term", "f1/safety-car")],
      ["nascar-cup/impound", catalogue.get("term", "f1/parc-ferme")],
      ["nascar-cup/red-flag", catalogue.get("term", "f1/red-flag")],
      ["nascar-cup/pit-road", catalogue.get("term", "f1/pit-lane")],
      ["nascar-cup/pit-road-speed", catalogue.get("term", "f1/pit-limiter")],
      ["nascar-cup/pit-box", catalogue.get("location", "f1/pit-wall")],
      [
        "nascar-cup/war-room",
        catalogue.get("location", "f1/remote-operations"),
      ],
      ["nascar-cup/pit-stop", catalogue.get("term", "f1/pit-stop")],
      ["nascar-cup/over-the-wall-crew", catalogue.get("term", "f1/pit-stop")],
      ["nascar-cup/wet-weather-tyre", catalogue.get("term", "f1/wet-tyre")],
      [
        "nascar-cup/intermediate",
        catalogue.get("term", "f1/intermediate-tyre"),
      ],
      [
        "nascar-cup/uncontrolled-tyre",
        catalogue.get("term", "f1/unsafe-release"),
      ],
      ["nascar-cup/duel", catalogue.get("term", "f1/sprint-qualifying")],
      ["nascar-cup/stage", catalogue.get("term", "f1/sprint")],
      [
        "nascar-cup/the-chase",
        catalogue.get("term", "f1/drivers-championship"),
      ],
      [
        "nascar-cup/owner-points",
        catalogue.get("term", "f1/constructors-championship"),
      ],
      [
        "nascar-cup/single-source-part",
        catalogue.get("term", "f1/standard-supply-component"),
      ],
      ["nascar-cup/sealed-engine", catalogue.get("term", "f1/power-unit")],
      ["nascar-cup/splitter", catalogue.get("assembly", "f1/front-wing")],
      ["nascar-cup/diffuser", catalogue.get("component", "f1/floor/diffuser")],
      ["nascar-cup/short-pit", catalogue.get("term", "f1/undercut")],
    ] as const;
    const silent = overlaps
      .filter(([id, f1]) => {
        const term = catalogue.get("term", id);
        const definition = JSON.stringify(term.definition).toLowerCase();
        const cited = term.sources.some((source) =>
          f1.sources.some((f1Source) => f1Source.url === source.url)
        );
        return !(
          definition.includes("formula 1") &&
          definition.includes(f1.name.toLowerCase()) &&
          cited
        );
      })
      .map(([id]) => id);

    expect(silent).toEqual([]);
  });

  it("say, in a WEC Term that shares its name with an F1 or NASCAR Cup Series Term, how they differ, citing a source for the other Series", () => {
    const catalogue = realCatalogue();
    const silent = catalogue.list("term", "wec").flatMap((term) =>
      ["f1", "nascar-cup"].flatMap((other) => {
        const twin = catalogue
          .list("term", other)
          .find(
            (candidate) =>
              candidate.name.toLowerCase() === term.name.toLowerCase()
          );
        if (twin === undefined) return [];
        const named = plainText(term.definition).includes(
          catalogue.get("series", other).name
        );
        const cited = term.sources.some((source) =>
          twin.sources.some((twinSource) => twinSource.url === source.url)
        );
        return named && cited ? [] : [`${term.id} vs ${twin.id}`];
      })
    );

    expect(silent).toEqual([]);
  });

  it("say, in a WEC Term that overlaps an F1 or NASCAR Cup Series Term under another name, how they differ, citing a source for the other Series", () => {
    const catalogue = realCatalogue();
    const overlaps = [
      ["wec/factory-team", "f1/works-team"],
      ["wec/wet-tyre", "nascar-cup/wet-weather-tyre"],
      ["wec/manufacturers-world-championship", "f1/constructors-championship"],
    ] as const;
    const silent = overlaps
      .filter(([id, otherId]) => {
        const term = catalogue.get("term", id);
        const other = catalogue.get("term", otherId);
        const named = plainText(term.definition).includes(
          catalogue.get("series", other.series).name
        );
        const cited = term.sources.some((source) =>
          other.sources.some((otherSource) => otherSource.url === source.url)
        );
        return !(named && cited);
      })
      .map(([id, otherId]) => `${id} vs ${otherId}`);

    expect(silent).toEqual([]);
  });

  it("highlight Terms in the F1 Series Overview where they are taught", () => {
    const catalogue = realCatalogue();

    expect(catalogue.whereTaught("f1/sprint-qualifying")).toContainEqual({
      kind: "overview-section",
      id: "f1/race-weekend",
    });
    expect(catalogue.whereTaught("f1/unsafe-release")).toContainEqual({
      kind: "overview-section",
      id: "f1/tyres-and-pit-stops",
    });
  });

  it("give the F1 Series Overview the rules, weekend, points and tyre sections, in order", () => {
    const sections = realCatalogue().overview("f1").sections;

    expect(sections.map((s) => s.title)).toEqual([
      "Who sets the rules",
      "The race weekend",
      "Points and the two championships",
      "Tyres and pit stops",
    ]);
  });

  it("start the F1 Journey at the car and cockpit, then go to the garage", () => {
    const locations = realCatalogue().list("location", "f1");

    expect(locations.slice(0, 2).map((l) => l.id)).toEqual([
      "f1/cockpit",
      "f1/garage",
    ]);
  });

  it("meet the Driver and Race Engineer at the cockpit, and the mechanics in the garage", () => {
    const catalogue = realCatalogue();
    const namesAt = (location: string) =>
      catalogue.rolesAt(location).map((role) => role.name);

    expect(namesAt("f1/cockpit")).toEqual(
      expect.arrayContaining(["Driver", "Race Engineer"])
    );
    expect(namesAt("f1/garage")).toEqual(
      expect.arrayContaining(["No. 1 Mechanic", "Mechanic"])
    );
  });

  it("continue the F1 Journey from the garage to the pit wall, the remote operations room and the factory", () => {
    const locations = realCatalogue().list("location", "f1");

    expect(locations.slice(1, 5).map((l) => l.id)).toEqual([
      "f1/garage",
      "f1/pit-wall",
      "f1/remote-operations",
      "f1/factory",
    ]);
  });

  it("meet the race leadership on the pit wall, strategists at remote operations, and the car's makers at the factory", () => {
    const catalogue = realCatalogue();
    const namesAt = (location: string) =>
      catalogue.rolesAt(location).map((role) => role.name);
    const departmentsAt = (location: string) =>
      catalogue.rolesAt(location).map((role) => role.department);

    expect(namesAt("f1/pit-wall")).toEqual(
      expect.arrayContaining([
        "Race Engineer",
        "Team Principal",
        "Sporting Director",
        "Head of Strategy",
      ])
    );
    expect(namesAt("f1/remote-operations")).toEqual(
      expect.arrayContaining(["Strategy Engineer"])
    );
    expect(namesAt("f1/factory")).toEqual(
      expect.arrayContaining([
        "Aerodynamicist",
        "Design Engineer",
        "Simulator Driver",
      ])
    );
    expect(departmentsAt("f1/factory")).toEqual(
      expect.arrayContaining([
        "f1/aerodynamics",
        "f1/design",
        "f1/manufacturing",
      ])
    );
  });

  it("end the F1 Journey in the Ecosystem, after the factory", () => {
    const locations = realCatalogue().list("location", "f1");

    expect(locations.map((l) => l.id).slice(-2)).toEqual([
      "f1/factory",
      "f1/ecosystem",
    ]);
  });

  it("show a Sanctioning Body, Manufacturers and Suppliers in the F1 Ecosystem, including timing, data and software suppliers", () => {
    const ecosystem = realCatalogue().list("ecosystem", "f1");
    const typesOf = new Set(ecosystem.map((entity) => entity.type));
    const suppliers = ecosystem
      .filter((entity) => entity.type === "supplier")
      .map((entity) => entity.name);

    expect([...typesOf].sort()).toEqual([
      "manufacturer",
      "sanctioning-body",
      "supplier",
    ]);
    expect(suppliers).toEqual(
      expect.arrayContaining([
        "Tyre supplier",
        "Timing supplier",
        "Data and software suppliers",
      ])
    );
  });

  it("offer the data and performance engineering Deep Dive at the pit wall and the remote operations room", () => {
    const catalogue = realCatalogue();
    const subjectsAt = (location: string) =>
      catalogue.deepDivesAt(location).map((deepDive) => deepDive.subject);

    expect(subjectsAt("f1/pit-wall")).toContain("data-performance-engineering");
    expect(subjectsAt("f1/remote-operations")).toContain(
      "data-performance-engineering"
    );
  });

  it("teach telemetry and the FIA Standard ECU in the data and performance engineering Deep Dive", () => {
    const catalogue = realCatalogue();
    const deepDive = {
      kind: "deep-dive",
      id: "f1/data-performance-engineering",
    };

    expect(catalogue.whereTaught("f1/telemetry")).toContainEqual(deepDive);
    expect(catalogue.whereTaught("f1/standard-ecu")).toContainEqual(deepDive);
  });

  it("offer the lifing Deep Dive at the garage, pointing to the lifed Components on the car", () => {
    const catalogue = realCatalogue();
    const lifing = catalogue
      .deepDivesAt("f1/garage")
      .find((deepDive) => deepDive.subject === "lifing");
    const shown = lifing?.sections.flatMap((section) => section.components);

    expect(shown).toEqual(
      expect.arrayContaining([
        "f1/power-unit/ice",
        "f1/power-unit/turbocharger",
        "f1/power-unit/mgu-k",
        "f1/power-unit/exhaust",
        "f1/floor/plank",
      ])
    );
    for (const id of shown ?? []) {
      expect(catalogue.get("component", id).lifing).not.toBeNull();
    }
  });

  it("teach lifing and grid penalties in the lifing Deep Dive", () => {
    const catalogue = realCatalogue();
    const deepDive = { kind: "deep-dive", id: "f1/lifing" };

    expect(catalogue.whereTaught("f1/lifing")).toContainEqual(deepDive);
    expect(catalogue.whereTaught("f1/grid-penalty")).toContainEqual(deepDive);
    expect(catalogue.whereTaught("f1/plank")).toContainEqual(deepDive);
  });

  it("offer the NASCAR Cup Series lifing Deep Dive at the garage and the race shop, from sealed engines to damage, pointing to the Components on the NASCAR Cup Series Reference Car", () => {
    const catalogue = realCatalogue();
    const lifingAt = (location: string) =>
      catalogue
        .deepDivesAt(location)
        .find((deepDive) => deepDive.subject === "lifing");
    const lifing = lifingAt("nascar-cup/garage");

    expect(lifingAt("nascar-cup/race-shop")).toBe(lifing);
    expect(lifing?.sections.map((section) => section.title)).toEqual([
      "What lifing means in the NASCAR Cup Series",
      "Sealed engines",
      "Single-source parts",
      "Tyres for the weekend",
      "Pit guns",
      "Damage and the Damaged Vehicle Policy",
    ]);
    expect(lifing?.sections.flatMap((section) => section.components)).toEqual(
      expect.arrayContaining([
        "nascar-cup/engine/block",
        "nascar-cup/wheels-and-tyres/tyres",
        "nascar-cup/wheels-and-tyres/lug-nut",
        "nascar-cup/body/panels",
      ])
    );
  });

  it("teach lifing and the pit gun in the NASCAR Cup Series lifing Deep Dive, saying how lifing differs from Formula 1", () => {
    const catalogue = realCatalogue();
    const deepDive = { kind: "deep-dive", id: "nascar-cup/lifing" };
    const lifing = catalogue.get("term", "nascar-cup/lifing");

    expect(catalogue.whereTaught("nascar-cup/lifing")).toContainEqual(deepDive);
    expect(catalogue.whereTaught("nascar-cup/pit-gun")).toContainEqual(
      deepDive
    );
    expect(JSON.stringify(lifing.definition)).toContain("Formula 1");
  });

  it("offer the simulation Deep Dive at the factory, teaching the simulator, vehicle models and correlation", () => {
    const catalogue = realCatalogue();
    const deepDive = { kind: "deep-dive", id: "f1/simulation" };

    expect(
      catalogue.deepDivesAt("f1/factory").map((each) => each.subject)
    ).toContain("simulation");
    for (const term of ["f1/simulator", "f1/vehicle-model", "f1/correlation"]) {
      expect(catalogue.whereTaught(term)).toContainEqual(deepDive);
    }
  });

  it("offer the NASCAR Cup Series simulation Deep Dive at the race shop and the war room, teaching its Terms and showing Components on the Reference Car", () => {
    const catalogue = realCatalogue();
    const simulationAt = (location: string) =>
      catalogue
        .deepDivesAt(location)
        .find((deepDive) => deepDive.subject === "simulation");
    const simulation = simulationAt("nascar-cup/race-shop");
    const deepDive = { kind: "deep-dive", id: "nascar-cup/simulation" };

    expect(simulation?.id).toBe("nascar-cup/simulation");
    expect(simulationAt("nascar-cup/remote-operations")?.id).toBe(
      "nascar-cup/simulation"
    );
    for (const term of [
      "nascar-cup/simulator",
      "nascar-cup/correlation",
      "nascar-cup/tyre-test",
      "nascar-cup/wind-tunnel",
    ]) {
      expect(catalogue.whereTaught(term)).toContainEqual(deepDive);
    }
    expect(
      simulation?.sections.flatMap((section) => section.components)
    ).toEqual(
      expect.arrayContaining([
        "nascar-cup/front-suspension/coil-overs",
        "nascar-cup/wheels-and-tyres/tyres",
        "nascar-cup/rear-spoiler/blade",
      ])
    );
  });

  it("offer the WEC simulation Deep Dive at the factory and the remote operations room, from limited testing to the night, showing Components on the Hypercar", () => {
    const catalogue = realCatalogue();
    const simulationAt = (location: string) =>
      catalogue
        .deepDivesAt(location)
        .find((deepDive) => deepDive.subject === "simulation");
    const simulation = simulationAt("wec/factory");

    expect(simulation?.id).toBe("wec/simulation");
    expect(simulationAt("wec/remote-operations")).toBe(simulation);
    expect(
      simulation?.sections.flatMap((section) => section.components)
    ).toEqual(
      expect.arrayContaining([
        "wec/cockpit/steering-wheel",
        "wec/lights/headlights",
        "wec/engine/block",
      ])
    );
  });

  it("offer the WEC lifing Deep Dive at the garage and the factory, pointing to the lifed Components on both WEC cars", () => {
    const catalogue = realCatalogue();
    const lifingAt = (location: string) =>
      catalogue
        .deepDivesAt(location)
        .find((deepDive) => deepDive.subject === "lifing");
    const lifing = lifingAt("wec/garage");

    expect(lifing?.id).toBe("wec/lifing");
    expect(lifingAt("wec/factory")).toBe(lifing);
    expect(lifing?.sections.flatMap((section) => section.components)).toEqual(
      expect.arrayContaining([
        "wec/survival-cell/monocoque",
        "wec/engine/block",
        "wec/gearbox/case",
        "wec/hybrid-system/battery",
        "wec/fuel-system/fuel-flow-meter",
        "wec/wheels-and-tyres/tyres",
        "wec/lmgt3-wheels-and-tyres/tyres",
        "wec/lmgt3-engine/engine-block",
      ])
    );
  });

  it("offer the strategy Deep Dive at the pit wall and the remote operations room", () => {
    const catalogue = realCatalogue();
    const subjectsAt = (location: string) =>
      catalogue.deepDivesAt(location).map((deepDive) => deepDive.subject);

    expect(subjectsAt("f1/pit-wall")).toContain("strategy");
    expect(subjectsAt("f1/remote-operations")).toContain("strategy");
  });

  it("teach the undercut, the Safety Car and the Virtual Safety Car in the strategy Deep Dive", () => {
    const catalogue = realCatalogue();
    const deepDive = { kind: "deep-dive", id: "f1/strategy" };

    for (const term of [
      "f1/undercut",
      "f1/safety-car",
      "f1/virtual-safety-car",
    ]) {
      expect(catalogue.whereTaught(term)).toContainEqual(deepDive);
    }
  });

  it("offer the NASCAR Cup Series strategy Deep Dive at the pit box, the spotter stand and the war room", () => {
    const catalogue = realCatalogue();
    const subjectsAt = (location: string) =>
      catalogue.deepDivesAt(location).map((deepDive) => deepDive.subject);

    for (const location of [
      "nascar-cup/pit-box",
      "nascar-cup/spotter-stand",
      "nascar-cup/remote-operations",
    ]) {
      expect(subjectsAt(location)).toContain("strategy");
    }
  });

  it("teach the short pit, fuel only, stickers and scuffs, dirty air, the draft and the wave around in the NASCAR Cup Series strategy Deep Dive", () => {
    const catalogue = realCatalogue();
    const deepDive = { kind: "deep-dive", id: "nascar-cup/strategy" };
    const untaught = [
      "nascar-cup/short-pit",
      "nascar-cup/fuel-only",
      "nascar-cup/stickers-and-scuffs",
      "nascar-cup/dirty-air",
      "nascar-cup/draft",
      "nascar-cup/wave-around",
    ].filter(
      (term) =>
        !catalogue
          .whereTaught(term)
          .some((ref) => ref.kind === deepDive.kind && ref.id === deepDive.id)
    );

    expect(untaught).toEqual([]);
  });

  it("give the F1 Reference Car a floor, front wing and power unit, with Aerodynamics owning the aero parts", () => {
    const catalogue = realCatalogue();
    const names = (assemblies: readonly { name: string }[]) =>
      assemblies.map((a) => a.name);

    expect(names(catalogue.list("assembly", "f1"))).toEqual(
      expect.arrayContaining(["Floor", "Front wing", "Power unit"])
    );
    expect(names(catalogue.assembliesOwnedBy("f1/aerodynamics"))).toEqual(
      expect.arrayContaining(["Floor", "Front wing"])
    );
    expect(catalogue.get("assembly", "f1/power-unit").owner).toBe(
      "f1/power-unit"
    );
  });

  it("build the F1 Reference Car from 15 to 25 Assemblies, the running gear owned by Vehicle Dynamics", () => {
    const catalogue = realCatalogue();
    const assemblies = catalogue.list("assembly", "f1");

    expect(assemblies.length).toBeGreaterThanOrEqual(15);
    expect(assemblies.length).toBeLessThanOrEqual(25);
    expect(
      catalogue.assembliesOwnedBy("f1/vehicle-dynamics").map((a) => a.name)
    ).toEqual(
      expect.arrayContaining([
        "Front suspension",
        "Rear suspension",
        "Steering",
        "Brakes",
        "Wheels and tyres",
      ])
    );
  });

  it("break every F1 Assembly into Components", () => {
    const empty = realCatalogue()
      .list("assembly", "f1")
      .filter((assembly) => assembly.components.length === 0)
      .map((assembly) => assembly.name);

    expect(empty).toEqual([]);
  });

  it("give the lifed power unit elements, plank, tyres, fuel cell and gears their Lifing, cited to the regulations", () => {
    const catalogue = realCatalogue();
    const lifed = [
      "f1/power-unit/ice",
      "f1/power-unit/turbocharger",
      "f1/power-unit/mgu-k",
      "f1/power-unit/exhaust",
      "f1/energy-store/battery",
      "f1/energy-store/control-electronics",
      "f1/floor/plank",
      "f1/wheels-and-tyres/tyres",
      "f1/fuel-system/fuel-cell",
      "f1/gearbox/gears",
    ].map((id) => catalogue.get("component", id).lifing);

    for (const lifing of lifed) {
      expect(lifing?.sources.map((s) => s.publisher)).toContain("FIA");
    }
  });

  it("say, at the NASCAR Cup Series Car Build Department, that a NASCAR Cup Series team's engineering organisation is smaller than an F1 team's because most of the car is single source", () => {
    const carBuild = realCatalogue().get("department", "nascar-cup/car-build");
    const text = JSON.stringify(carBuild.responsibility).toLowerCase();

    expect(text).toContain("85%");
    expect(text).toMatch(/smaller[^.]*formula 1/);
  });

  it("give the NASCAR Cup Series Reference Car a chassis and body owned by Car Build, and a rear spoiler owned by Vehicle Performance", () => {
    const catalogue = realCatalogue();
    const names = (assemblies: readonly { name: string }[]) =>
      assemblies.map((a) => a.name);

    expect(names(catalogue.assembliesOwnedBy("nascar-cup/car-build"))).toEqual(
      expect.arrayContaining(["Chassis", "Body"])
    );
    expect(
      names(catalogue.assembliesOwnedBy("nascar-cup/vehicle-performance"))
    ).toEqual(expect.arrayContaining(["Rear spoiler"]));
  });

  it("give the NASCAR Cup Series engine and wheels and tyres to Race Operations, and the underwing and suspension to Vehicle Performance", () => {
    const catalogue = realCatalogue();
    const names = (assemblies: readonly { name: string }[]) =>
      assemblies.map((a) => a.name).sort();

    expect(
      names(catalogue.assembliesOwnedBy("nascar-cup/race-operations"))
    ).toEqual(["Engine", "Wheels and tyres"]);
    expect(
      names(catalogue.assembliesOwnedBy("nascar-cup/vehicle-performance"))
    ).toEqual(
      expect.arrayContaining([
        "Underwing",
        "Front suspension",
        "Rear suspension",
      ])
    );
  });

  it("teach the splitter, diffuser, roof flaps, sealed engine and single-source part on the NASCAR Cup Series Reference Car", () => {
    const catalogue = realCatalogue();
    const untaught = [
      "nascar-cup/splitter",
      "nascar-cup/diffuser",
      "nascar-cup/roof-flaps",
      "nascar-cup/sealed-engine",
      "nascar-cup/single-source-part",
    ].filter(
      (term) =>
        !catalogue
          .whereTaught(term)
          .some((ref) => ref.kind === "assembly" || ref.kind === "component")
    );

    expect(untaught).toEqual([]);
  });

  it("give the NASCAR Cup Series engine and tyres their Lifing, cited to NASCAR", () => {
    const catalogue = realCatalogue();
    const lifed = [
      "nascar-cup/engine/block",
      "nascar-cup/wheels-and-tyres/tyres",
    ];

    for (const id of lifed) {
      expect(
        catalogue.get("component", id).lifing?.sources.map((s) => s.publisher)
      ).toContain("NASCAR");
    }
  });

  it("draw every Location of every Series as a prop on its Journey board", () => {
    const catalogue = realCatalogue();
    const unbuilt = catalogue
      .allSeries()
      .flatMap((series) => catalogue.list("location", series.id))
      .map((location) => location.id)
      .filter((id) => !hasLocationProp(id));

    expect(unbuilt).toEqual([]);
  });

  it("draw every Assembly and Component of each Class's Reference Car in 3D, and nothing that isn't one", () => {
    const catalogue = realCatalogue();

    expect(referenceCarsIn(catalogue)).toEqual(
      expect.arrayContaining([
        { series: "f1", class: "f1" },
        { series: "nascar-cup", class: "next-gen" },
        { series: "wec", class: "hypercar" },
        { series: "wec", class: "lmgt3" },
      ])
    );
    expect(referenceCarProblems(catalogue, registeredCarParts())).toEqual([]);
  });

  it("open the WEC Car Explorer on the Hypercar without a Class in the address, and on the Class the address names", () => {
    const catalogue = realCatalogue();
    const shown = (path: string) => {
      const route = routeFor(path, catalogue.allSeries());
      if (route.screen !== "car-explorer")
        throw new Error(`${path} isn't a Car Explorer`);
      return referenceCarFor(catalogue, route.series, route.class);
    };

    expect(shown("/car-explorer/wec")).toEqual({
      series: "wec",
      class: "hypercar",
    });
    expect(shown("/car-explorer/wec/hypercar")).toEqual({
      series: "wec",
      class: "hypercar",
    });
    expect(shown("/car-explorer/wec/lmgt3")).toEqual({
      series: "wec",
      class: "lmgt3",
    });
    expect(shown("/car-explorer/f1")).toEqual({ series: "f1", class: "f1" });
  });

  it("link an F1 or NASCAR Cup Series part to its Series' Car Explorer, with the part selected", () => {
    const catalogue = realCatalogue();
    const opened = (href: string) => {
      const url = new URL(href, "https://apex-to-aero.test");
      return {
        route: routeFor(url.pathname, catalogue.allSeries()),
        assembly: assemblyAsked(url.search),
        component: componentAsked(url.search),
      };
    };

    expect(
      opened(assemblyHref(catalogue, catalogue.get("assembly", "f1/floor")))
    ).toEqual({
      route: { screen: "car-explorer", series: "f1", class: null },
      assembly: "f1/floor",
      component: null,
    });
    expect(
      opened(
        componentHref(
          catalogue,
          catalogue.get("component", "f1/power-unit/ice")
        )
      )
    ).toEqual({
      route: { screen: "car-explorer", series: "f1", class: null },
      assembly: null,
      component: "f1/power-unit/ice",
    });
    expect(
      opened(
        assemblyHref(catalogue, catalogue.get("assembly", "nascar-cup/chassis"))
      )
    ).toEqual({
      route: { screen: "car-explorer", series: "nascar-cup", class: null },
      assembly: "nascar-cup/chassis",
      component: null,
    });
  });

  it("link a WEC part to the Car Explorer of its own Class", () => {
    const catalogue = realCatalogue();
    const url = new URL(
      componentHref(
        catalogue,
        catalogue.get("component", "wec/lmgt3-aerodynamics/rear-wing")
      ),
      "https://apex-to-aero.test"
    );

    expect(routeFor(url.pathname, catalogue.allSeries())).toEqual({
      screen: "car-explorer",
      series: "wec",
      class: "lmgt3",
    });
    expect(componentAsked(url.search)).toBe("wec/lmgt3-aerodynamics/rear-wing");
  });

  it("give every WEC Hypercar Assembly an owning WEC Department", () => {
    const catalogue = realCatalogue();
    const owners = catalogue
      .list("assembly", "wec")
      .filter((a) => a.class === "hypercar")
      .map((a) => catalogue.get("department", a.owner).series);

    expect(owners.length).toBeGreaterThanOrEqual(3);
    expect(new Set(owners)).toEqual(new Set(["wec"]));
  });

  it("build the WEC Hypercar from about 16 Assemblies, each broken into Components, the suspension and brakes owned by Vehicle Performance", () => {
    const catalogue = realCatalogue();
    const hypercar = catalogue
      .list("assembly", "wec")
      .filter((a) => a.class === "hypercar");

    expect(hypercar.length).toBeGreaterThanOrEqual(14);
    expect(hypercar.length).toBeLessThanOrEqual(18);
    expect(
      hypercar.filter((a) => a.components.length === 0).map((a) => a.name)
    ).toEqual([]);
    expect(
      catalogue.assembliesOwnedBy("wec/vehicle-performance").map((a) => a.name)
    ).toEqual(
      expect.arrayContaining(["Front suspension", "Rear suspension", "Brakes"])
    );
  });

  it("give the Hypercar's survival cell, engine, gearbox, sealed hybrid battery, fuel flow meter and tyres their Lifing, cited to the FIA and ACO regulations", () => {
    const catalogue = realCatalogue();
    const lifed = [
      "wec/survival-cell/monocoque",
      "wec/engine/block",
      "wec/gearbox/case",
      "wec/hybrid-system/battery",
      "wec/fuel-system/fuel-flow-meter",
      "wec/wheels-and-tyres/tyres",
    ];

    for (const id of lifed) {
      const publishers = catalogue
        .get("component", id)
        .lifing?.sources.map((s) => s.publisher);
      expect(publishers, id).toEqual(
        expect.arrayContaining([expect.stringMatching(/FIA|ACO/)])
      );
    }
  });

  it("build the WEC LMGT3 car from about 10 Assemblies, each broken into Components, with its driver aids owned by Electronics and its brakes and suspension by Vehicle Performance", () => {
    const catalogue = realCatalogue();
    const lmgt3 = catalogue
      .list("assembly", "wec")
      .filter((a) => a.class === "lmgt3");
    const ownerOf = (name: string) => lmgt3.find((a) => a.name === name)?.owner;

    expect(lmgt3.length).toBeGreaterThanOrEqual(9);
    expect(lmgt3.length).toBeLessThanOrEqual(11);
    expect(
      lmgt3.filter((a) => a.components.length === 0).map((a) => a.name)
    ).toEqual([]);
    expect(ownerOf("Driver aids")).toBe("wec/electronics");
    expect(ownerOf("Brakes")).toBe("wec/vehicle-performance");
    expect(ownerOf("Suspension and steering")).toBe("wec/vehicle-performance");
  });

  it("give the LMGT3 car's chassis, engine, gearbox and tyres their Lifing, cited to the FIA and ACO regulations", () => {
    const catalogue = realCatalogue();
    const lifed = [
      "wec/lmgt3-body-and-chassis/body-shell",
      "wec/lmgt3-engine/engine-block",
      "wec/lmgt3-transmission/gearbox",
      "wec/lmgt3-wheels-and-tyres/tyres",
    ];

    for (const id of lifed) {
      const publishers = catalogue
        .get("component", id)
        .lifing?.sources.map((s) => s.publisher);
      expect(publishers, id).toEqual(
        expect.arrayContaining([expect.stringMatching(/FIA|ACO/)])
      );
    }
  });
});
