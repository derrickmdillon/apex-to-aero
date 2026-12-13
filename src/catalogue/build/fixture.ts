/**
 * A small, valid content set for tests, as content-file paths to file text.
 * Tests copy it and break one thing to prove the validator catches it.
 */
export const validFixture: Readonly<Record<string, string>> = {
  "f1/series.yaml": `
name: Formula 1
shortName: F1
regulationEra: 2026
sanctioningBodies: [fia]
classes:
  - id: f1
    name: Formula 1
sources:
  - title: Sporting Regulations
    publisher: FIA
    url: https://www.fia.com/regulation/category/110
verified: false
`,
  "f1/overview.md": `---
title: How Formula 1 works
sources:
  - title: Sporting Regulations
    publisher: FIA
    url: https://www.fia.com/regulation/category/110
verified: false
---
A short introduction.
`,
  "f1/overview/points.md": `---
title: Points
order: 2
sources:
  - title: Sporting Regulations
    publisher: FIA
    url: https://www.fia.com/regulation/category/110
verified: true
---
The top ten score points.
`,
  "f1/overview/race-weekend.md": `---
title: The race weekend
order: 1
sources:
  - title: Sporting Regulations
    publisher: FIA
    url: https://www.fia.com/regulation/category/110
verified: false
---
Practice, then qualifying, then the race. The car runs a [plank](term:plank).
`,
  "f1/ecosystem/fia.yaml": `
name: FIA
type: sanctioning-body
summary: Writes and enforces the rules.
sources:
  - title: About the FIA
    publisher: FIA
    url: https://www.fia.com/
verified: false
`,
  "f1/board.yaml": `
shape: paddock
locations:
  cockpit: [-7, 0.35, 7]
  garage: [-7, 0.3, -0.5]
`,
  "f1/locations/garage.md": `---
name: Garage
order: 2
sources:
  - title: Team guide
    publisher: Formula 1
    url: https://www.formula1.com/
verified: false
---
Where the car is prepared.
`,
  "f1/locations/cockpit.md": `---
name: Cockpit
order: 1
sources:
  - title: Team guide
    publisher: Formula 1
    url: https://www.formula1.com/
verified: false
---
Where the Driver sits.
`,
  "f1/departments/aerodynamics.yaml": `
name: Aerodynamics
responsibility: Shapes the airflow over the car.
sources:
  - title: Team guide
    publisher: Formula 1
    url: https://www.formula1.com/
verified: false
`,
  "f1/departments/race-operations.yaml": `
name: Race Operations
responsibility: Runs the car at the track.
sources:
  - title: Team guide
    publisher: Formula 1
    url: https://www.formula1.com/
verified: false
`,
  "f1/roles/race-engineer.yaml": `
name: Race Engineer
department: race-operations
locations: [garage]
comparableTo: []
summary: The Driver's main contact.
sources:
  - title: Team guide
    publisher: Formula 1
    url: https://www.formula1.com/
verified: false
`,
  "f1/roles/aerodynamicist.yaml": `
name: Aerodynamicist
department: aerodynamics
locations: [garage, cockpit]
comparableTo: []
summary: Works on the airflow.
sources:
  - title: Team guide
    publisher: Formula 1
    url: https://www.formula1.com/
verified: false
`,
  "f1/assemblies/floor.yaml": `
name: Floor
owner: aerodynamics
summary: Makes most of the downforce.
sources:
  - title: Technical Regulations
    publisher: FIA
    url: https://www.fia.com/regulation/category/110
verified: false
components:
  - id: plank
    name: Plank
    summary: A wooden strip under the floor.
    lifing:
      summary: Checked for wear after every session.
      sources:
        - title: Technical Regulations
          publisher: FIA
          url: https://www.fia.com/regulation/category/110
    sources:
      - title: Technical Regulations
        publisher: FIA
        url: https://www.fia.com/regulation/category/110
    verified: false
`,
  "f1/deep-dives/lifing.md": `---
title: Lifing
subject: lifing
locations: [garage, cockpit]
sections:
  - title: Lifed parts
    body: Some parts may only be used for a set distance.
  - title: Penalties
    body: Using more parts than allowed costs grid places, even for a plank.
    components: [floor/plank]
sources:
  - title: Sporting Regulations
    publisher: FIA
    url: https://www.fia.com/regulation/category/110
verified: false
---
How teams track the life of each part.
`,
  "f1/terms/plank.yaml": `
name: Plank
alternativeNames: [skid block]
definition: A strip under the car that limits how low it runs.
sources:
  - title: Technical Regulations
    publisher: FIA
    url: https://www.fia.com/regulation/category/110
verified: false
`,
};

/** The fixture with some files replaced or added; `null` removes a file. */
export function fixtureWith(
  changes: Readonly<Record<string, string | null>>
): Record<string, string> {
  const files: Record<string, string> = { ...validFixture };
  for (const [path, text] of Object.entries(changes)) {
    if (text === null) delete files[path];
    else files[path] = text;
  }
  return files;
}
