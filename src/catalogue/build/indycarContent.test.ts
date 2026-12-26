import { describe, expect, it } from "vitest";
import { plainText, realCatalogue } from "./realContent.ts";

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
  it("starts at the car and cockpit, then goes to the garage", () => {
    const locations = realCatalogue().list("location", "indycar");

    expect(locations.slice(0, 2).map((l) => l.id)).toEqual([
      "indycar/cockpit",
      "indycar/garage",
    ]);
  });

  it("meets the Driver at the cockpit, and the Chief Mechanic and Mechanic in the garage", () => {
    const catalogue = realCatalogue();
    const namesAt = (location: string) =>
      catalogue.rolesAt(location).map((role) => role.name);

    expect(namesAt("indycar/cockpit")).toEqual(["Driver"]);
    expect(namesAt("indycar/garage")).toEqual(
      expect.arrayContaining(["Chief Mechanic", "Mechanic"])
    );
  });

  it("is set at the Indianapolis 500, and says at each trackside Location what changes on road and street courses", () => {
    const catalogue = realCatalogue();
    const silent = ["indycar/cockpit", "indycar/garage"].filter(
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
    const outward = [
      "indycar/cockpit",
      "indycar/garage",
      "indycar/timing-stand",
      "indycar/spotter-stand",
      "indycar/remote-operations",
      "indycar/race-shop",
      "indycar/ecosystem",
    ];
    const visited = realCatalogue()
      .list("location", "indycar")
      .map((l) => l.id);

    expect(visited).toEqual(outward.filter((id) => visited.includes(id)));
    expect(visited.slice(-3)).toEqual(outward.slice(-3));
  });

  it("meets the team's leaders, its Vehicle Performance engineers and the car's builders at the race shop", () => {
    const names = realCatalogue()
      .rolesAt("indycar/race-shop")
      .map((role) => role.name);

    expect(names).toEqual(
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
    expect(manufacturers).toMatch(/engineers[^.]*\.[^.]*not for them/);
  });
});
