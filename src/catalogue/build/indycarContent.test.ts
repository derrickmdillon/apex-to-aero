import { describe, expect, it } from "vitest";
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

  it("explains on the rear wing what changes on road courses and on short ovals", () => {
    const summary = plainText(
      realCatalogue().get("assembly", "indycar/rear-wing").summary
    );

    expect(summary).toMatch(/road/i);
    expect(summary).toMatch(/short oval/i);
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

  it("gives the tyres, the wheels and their restraints a cited Lifing", () => {
    const catalogue = realCatalogue();
    const uncited = ["tyres", "wheels", "wheel-restraints"].filter((id) => {
      const component = `indycar/wheels-and-tyres/${id}`;
      const { lifing } = catalogue.get("component", component);
      return lifing === null || lifing.sources.length === 0;
    });

    expect(uncited).toEqual([]);
  });
});
