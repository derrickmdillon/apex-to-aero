// The IndyCar Reference Car's systems under the bodywork: the leased engine,
// the hybrid system in the bellhousing, the gearbox, the cooling, the fuel
// system and the electronics, with the steering and brake controls from the
// cockpit forward. Only the fuel cell's volume is published, so the rest are
// drawn as recognisable shapes that fit inside the body (ADR-0002).
// Car axes: x forward, y up, z to the right. Units are metres.
import {
  CatmullRomCurve3,
  CylinderGeometry,
  TorusGeometry,
  TubeGeometry,
  Vector3,
  type Mesh,
} from "three";
import {
  loftSteps,
  station,
  stationLoft,
  strut,
  tube,
  type Station,
} from "./geometry.ts";
import { AXLES, RACK_END } from "./indycarRunning.ts";
import type { CarMaterials } from "./materials.ts";
import { part, sideName, sides } from "./parts.ts";
import { at, box, rod } from "./shapes.ts";

/** Where each unit behind the cockpit starts and ends, front to back. */
const ENGINE = { front: -0.24, rear: -0.78 } as const;
const BELLHOUSING = { front: -0.85, rear: -1.06 } as const;
const GEARBOX = { front: -1.07, rear: -1.84 } as const;
/** The height of the shaft that runs from the engine to the gearbox. */
const SHAFT_Y = 0.2;

// Engine ---------------------------------------------------------------------

const ENGINE_LENGTH = ENGINE.front - ENGINE.rear;
const ENGINE_X = (ENGINE.front + ENGINE.rear) / 2;
/** How far each cylinder bank leans out from upright. */
const BANK_LEAN = Math.PI / 4;

/** One cylinder bank, with the ribbed cover over its cams. */
function cylinderBank(side: 1 | -1, m: CarMaterials): Mesh[] {
  const name = sideName(side);
  const leaning = (mesh: Mesh) => {
    mesh.geometry.rotateX(BANK_LEAN * side);
    mesh.geometry.translate(ENGINE_X, SHAFT_Y, 0);
    return mesh;
  };
  return [
    leaning(
      box(
        `cylinder-bank-${name}`,
        [ENGINE_LENGTH - 0.02, 0.17, 0.12],
        [0, 0.135, 0],
        m.metal
      )
    ),
    leaning(
      box(
        `cam-cover-${name}`,
        [ENGINE_LENGTH - 0.05, 0.035, 0.13],
        [0, 0.235, 0],
        m.carbonMatte
      )
    ),
    ...[-1, 0, 1].map((place) =>
      leaning(
        box(
          `coil-cover-${name}-${place + 2}`,
          [0.07, 0.014, 0.05],
          [place * 0.16, 0.257, 0],
          m.rim
        )
      )
    ),
  ];
}

/** The V6: its crankcase, two cylinder banks, and the plenum between them. */
export function buildIndycarEngineBlock(m: CarMaterials): Mesh[] {
  return [
    box(
      "crankcase",
      [ENGINE_LENGTH, 0.15, 0.24],
      [ENGINE_X, SHAFT_Y - 0.02, 0],
      m.rim
    ),
    ...sides.flatMap((side) => cylinderBank(side, m)),
    rod(
      "plenum",
      at(ENGINE.front - 0.03, 0.43, 0),
      at(ENGINE.rear + 0.03, 0.43, 0),
      0.05,
      m.carbon
    ),
    ...sides.map((side) =>
      rod(
        `intake-pipe-${sideName(side)}`,
        at(ENGINE.rear + 0.05, 0.42, 0.02 * side),
        at(-0.83, 0.36, 0.13 * side),
        0.024,
        m.carbonMatte
      )
    ),
  ];
}

/** Where the right-hand turbocharger sits, behind its cylinder bank. */
const TURBO = { x: -0.86, y: 0.33, z: 0.215 } as const;

/** The two turbochargers: a bright compressor and a dark turbine on each. */
export function buildIndycarTurbochargers(m: CarMaterials): Mesh[] {
  return sides.flatMap((side) => {
    const z = TURBO.z * side;
    const housing = (name: string, x: number, dark: boolean) =>
      part(
        `${name}-${sideName(side)}`,
        new TorusGeometry(0.036, 0.021, 14, 36)
          .rotateY(Math.PI / 2)
          .translate(x, TURBO.y, z),
        dark ? m.rim : m.metal
      );
    return [
      housing("compressor", TURBO.x + 0.035, false),
      housing("turbine", TURBO.x - 0.035, true),
      rod(
        `turbo-shaft-${sideName(side)}`,
        at(TURBO.x + 0.06, TURBO.y, z),
        at(TURBO.x - 0.05, TURBO.y, z),
        0.02,
        m.metal
      ),
    ];
  });
}

/**
 * The exhausts: from each cylinder bank to its turbocharger, then out through
 * the sidepod, just clear of its skin as the rules require.
 */
export function buildIndycarExhausts(m: CarMaterials): Mesh[] {
  return sides.flatMap((side) => {
    const s = sideName(side);
    const pipe = (name: string, radius: number, points: Vector3[]) =>
      part(
        `${name}-${s}`,
        new TubeGeometry(new CatmullRomCurve3(points), 40, radius, 16, false),
        m.metal
      );
    const mouth = at(-1.045, 0.406, 0.31 * side);
    const before = at(-0.98, 0.37, 0.285 * side);
    const runners = [-0.35, -0.51, -0.67].map((x, i) =>
      pipe(`exhaust-runner-${i + 1}`, 0.014, [
        at(x, 0.27, 0.17 * side),
        at(x - 0.02, 0.24, 0.2 * side),
        at(x - 0.08, 0.235, 0.215 * side),
      ])
    );
    const opening = rod(
      `exhaust-opening-${s}`,
      before.clone().lerp(mouth, 0.9),
      before.clone().lerp(mouth, 1.02),
      0.022,
      m.void
    );
    return [
      ...runners,
      pipe("exhaust-collector", 0.02, [
        at(-0.38, 0.235, 0.215 * side),
        at(-0.72, 0.235, 0.22 * side),
        at(-0.88, 0.3, TURBO.z * side),
      ]),
      pipe("exhaust-pipe", 0.027, [
        at(-0.88, TURBO.y, TURBO.z * side),
        at(-0.93, 0.345, 0.25 * side),
        before,
        mouth,
      ]),
      opening,
    ];
  });
}

/** The clutch on the back of the engine. */
export function buildIndycarClutch(m: CarMaterials): Mesh[] {
  return [
    rod(
      "clutch-basket",
      at(-0.79, SHAFT_Y, 0),
      at(-0.83, SHAFT_Y, 0),
      0.062,
      m.rim
    ),
    rod(
      "clutch-plates",
      at(-0.8, SHAFT_Y, 0),
      at(-0.82, SHAFT_Y, 0),
      0.068,
      m.metal
    ),
    rod(
      "clutch-hub",
      at(-0.79, SHAFT_Y, 0),
      at(-0.845, SHAFT_Y, 0),
      0.024,
      m.metal
    ),
  ];
}

// Hybrid system --------------------------------------------------------------

/** The motor generator, round the shaft between the engine and the gearbox. */
export function buildIndycarMotorGenerator(m: CarMaterials): Mesh[] {
  return [
    rod(
      "motor-generator",
      at(-0.9, SHAFT_Y, 0),
      at(-1.0, SHAFT_Y, 0),
      0.062,
      m.metal
    ),
    ...[-0.92, -0.95, -0.98].map((x, i) =>
      rod(
        `motor-generator-fin-${i + 1}`,
        at(x + 0.004, SHAFT_Y, 0),
        at(x - 0.004, SHAFT_Y, 0),
        0.068,
        m.rim
      )
    ),
    rod(
      "motor-generator-shaft",
      at(-0.87, SHAFT_Y, 0),
      at(-1.03, SHAFT_Y, 0),
      0.018,
      m.metal
    ),
  ];
}

/** The energy store: 20 supercapacitors in two rows, above the motor. */
export function buildIndycarEnergyStore(m: CarMaterials): Mesh[] {
  const cells = Array.from({ length: 20 }, (_, i) => {
    const row = i < 10 ? 0 : 1;
    const z = ((i % 10) - 4.5) * 0.019;
    const y = 0.316 + row * 0.034;
    return rod(
      `supercapacitor-${i + 1}`,
      at(-0.905, y, z),
      at(-0.99, y, z),
      0.0088,
      m.metal
    );
  });
  return [
    box(
      "energy-store-tray",
      [0.1, 0.012, 0.21],
      [-0.947, 0.292, 0],
      m.carbonMatte
    ),
    ...cells,
  ];
}

const bellhousing: Station[] = [
  station(BELLHOUSING.front, 0.15, 0.115, 0.42, { nTop: 3, nBottom: 3 }),
  station(BELLHOUSING.rear, 0.125, 0.125, 0.4, { nTop: 3, nBottom: 3 }),
];

/** The bellhousing, the case that joins the engine to the gearbox. */
export function buildIndycarBellhousing(m: CarMaterials): Mesh[] {
  return [
    part(
      "bellhousing",
      stationLoft(bellhousing, BELLHOUSING.front, BELLHOUSING.rear, {
        steps: loftSteps(BELLHOUSING.front, BELLHOUSING.rear),
        segs: 64,
        capStart: true,
        capEnd: true,
      }),
      m.rim
    ),
  ];
}

// Gearbox --------------------------------------------------------------------

/** The gearbox case, tapering back to the rear attenuator. */
export function buildIndycarGearboxCase(m: CarMaterials): Mesh[] {
  return [
    part(
      "gearbox-case",
      stationLoft(
        [
          station(GEARBOX.front, 0.12, 0.125, 0.36, { nTop: 3.4, nBottom: 3 }),
          station(-1.45, 0.095, 0.14, 0.34, { nTop: 3.4, nBottom: 3 }),
          station(-1.6, 0.095, 0.15, 0.335, { nTop: 3.4, nBottom: 3 }),
          station(GEARBOX.rear, 0.07, 0.18, 0.315, { nTop: 3.4, nBottom: 3 }),
        ],
        GEARBOX.front,
        GEARBOX.rear,
        { steps: 40, segs: 56, capStart: true, capEnd: true }
      ),
      m.rim
    ),
  ];
}

/** The six forward gears, on the two shafts they turn. */
export function buildIndycarGears(m: CarMaterials): Mesh[] {
  const upper = 0.285;
  const pairs = Array.from({ length: 6 }, (_, i) => {
    const x = -1.15 - i * 0.045;
    const low = 0.03 + i * 0.0045;
    const gear = (name: string, y: number, radius: number) =>
      rod(
        `${name}-${i + 1}`,
        at(x + 0.008, y, 0),
        at(x - 0.008, y, 0),
        radius,
        m.metal
      );
    // Each pair meshes, so its two radii always add up to the shaft gap.
    return [
      gear("gear", SHAFT_Y, low),
      gear("driven-gear", upper, upper - SHAFT_Y - low),
    ];
  });
  const shaft = (name: string, y: number) =>
    rod(name, at(-1.1, y, 0), at(-1.43, y, 0), 0.012, m.rim);
  return [
    shaft("input-shaft", SHAFT_Y),
    shaft("output-shaft", upper),
    ...pairs.flat(),
  ];
}

/** The differential between the driveshafts, with its crown wheel. */
export function buildIndycarDifferential(m: CarMaterials): Mesh[] {
  const y = 0.255;
  return [
    rod(
      "differential",
      at(AXLES.rear, y, -0.05),
      at(AXLES.rear, y, 0.05),
      0.048,
      m.metal
    ),
    rod(
      "crown-wheel",
      at(AXLES.rear, y, 0.012),
      at(AXLES.rear, y, 0.03),
      0.068,
      m.rim
    ),
  ];
}

// Cooling --------------------------------------------------------------------

/** Where the coolers stand inside the sidepods, behind the inlet ducts. */
const COOLER = { x: 0.2, y: 0.34, z: 0.49 } as const;

/** A finned cooler core between two end tanks. */
function core(
  name: string,
  x: number,
  [height, width]: readonly [number, number],
  side: 1 | -1,
  m: CarMaterials
): Mesh[] {
  const z = COOLER.z * side;
  const fins = Math.round(height / 0.022);
  return [
    box(name, [0.036, height, width], [x, COOLER.y, z], m.duct),
    ...Array.from({ length: fins }, (_, i) =>
      box(
        `${name}-fin-${i + 1}`,
        [0.042, 0.005, width - 0.012],
        [x, COOLER.y + ((i + 0.5) / fins - 0.5) * height, z],
        // Not metal: its bright reflections would show through a faded car.
        m.marking
      )
    ),
    ...sides.map((end) =>
      box(
        `${name}-tank-${end > 0 ? "right" : "left"}`,
        [0.048, height + 0.01, 0.02],
        [x, COOLER.y, z + (width / 2) * end],
        m.rim
      )
    ),
  ];
}

/** The water radiators, one in each sidepod. */
export function buildIndycarWaterRadiators(m: CarMaterials): Mesh[] {
  return sides.flatMap((side) =>
    core(`water-radiator-${sideName(side)}`, COOLER.x, [0.26, 0.27], side, m)
  );
}

/** The one cooler for the engine's and gearbox's oil, in the right sidepod. */
export function buildIndycarOilCooler(m: CarMaterials): Mesh[] {
  return core("oil-cooler", COOLER.x - 0.14, [0.2, 0.22], 1, m);
}

/** The screens across the radiator inlets. */
export function buildIndycarRadiatorScreens(m: CarMaterials): Mesh[] {
  return sides.flatMap((side) => {
    const s = sideName(side);
    return [
      ...Array.from({ length: 9 }, (_, i) =>
        box(
          `radiator-screen-bar-${s}-${i + 1}`,
          [0.01, 0.006, 0.26],
          [0.32, 0.17 + i * 0.034, 0.43 * side],
          m.rim
        )
      ),
      ...Array.from({ length: 5 }, (_, i) =>
        box(
          `radiator-screen-upright-${s}-${i + 1}`,
          [0.006, 0.28, 0.004],
          [0.322, 0.306, (0.32 + i * 0.055) * side],
          m.rim
        )
      ),
    ];
  });
}

/** The panels that cover part of each water radiator's rear face. */
export function buildIndycarRadiatorBlanking(m: CarMaterials): Mesh[] {
  return sides.map((side) =>
    box(
      `radiator-blanking-${sideName(side)}`,
      [0.004, 0.1, 0.25],
      [COOLER.x - 0.028, COOLER.y - 0.075, COOLER.z * side],
      m.carbon
    )
  );
}

// Fuel system ----------------------------------------------------------------

/** Where the tall part of the fuel cell stands, against the rear bulkhead. */
const FUEL_CELL_X = -0.115;

/**
 * The fuel cell, holding the published 18.5 US gallons (70 litres): tall
 * behind the driver, and low where it runs forward under the seat.
 */
export function buildIndycarFuelCell(m: CarMaterials): Mesh[] {
  const section = (x: number, top: number) =>
    station(x, 0.285, 0.085, top, { nTop: 4, nBottom: 4 });
  return [
    part(
      "fuel-cell",
      stationLoft(
        [
          section(0.245, 0.285),
          section(0.03, 0.3),
          section(-0.05, 0.515),
          section(-0.19, 0.545),
        ],
        0.245,
        -0.19,
        { steps: 36, segs: 64, capStart: true, capEnd: true }
      ),
      m.duct
    ),
  ];
}

/** The collector pot at the bottom of the fuel cell. */
export function buildIndycarFuelCollector(m: CarMaterials): Mesh[] {
  return [
    rod(
      "fuel-collector",
      at(FUEL_CELL_X, 0.11, 0),
      at(FUEL_CELL_X, 0.27, 0),
      0.05,
      m.metal
    ),
    rod(
      "fuel-collector-lid",
      at(FUEL_CELL_X, 0.27, 0),
      at(FUEL_CELL_X, 0.282, 0),
      0.055,
      m.rim
    ),
  ];
}

/**
 * The filler: the round receptacle for the fuel hose in the car's left side,
 * in its fairing on the sidepod, and the neck down to the cell.
 */
export function buildIndycarFuelFiller(m: CarMaterials): Mesh[] {
  const root = at(-0.17, 0.53, -0.36);
  const outwards = at(0, 0.8, -0.6);
  const along = (distance: number) =>
    root.clone().addScaledVector(outwards, distance);
  return [
    rod("filler-fairing", along(-0.03), along(0.055), 0.056, m.paint),
    rod("filler-ring", along(0.04), along(0.061), 0.045, m.metal),
    rod("filler-valve", along(0.05), along(0.064), 0.033, m.void),
    rod(
      "filler-neck",
      at(FUEL_CELL_X, 0.48, -0.22),
      along(-0.02),
      0.035,
      m.carbonMatte
    ),
  ];
}

/** The fuel flow sensor, the last part before the engine. */
export function buildIndycarFuelFlowSensor(m: CarMaterials): Mesh[] {
  const y = 0.16;
  const z = 0.17;
  return [
    rod("fuel-flow-sensor", at(-0.215, y, z), at(-0.285, y, z), 0.022, m.metal),
    rod("fuel-line", at(-0.19, y, z), at(-0.31, y, z), 0.009, m.rim),
  ];
}

// Electronics ----------------------------------------------------------------

/** A sealed control box with its row of round connectors. */
function controlBox(
  name: string,
  [x, y]: readonly [number, number],
  size: readonly [number, number, number],
  m: CarMaterials
): Mesh[] {
  const z = -0.47;
  return [
    box(name, size, [x, y, z], m.rim),
    ...Array.from({ length: 4 }, (_, i) =>
      rod(
        `${name}-connector-${i + 1}`,
        at(x + size[0] / 2, y, z + (i - 1.5) * 0.034),
        at(x + size[0] / 2 + 0.014, y, z + (i - 1.5) * 0.034),
        0.011,
        m.metal
      )
    ),
  ];
}

/** The data logger, in the left sidepod. */
export function buildIndycarDataLogger(m: CarMaterials): Mesh[] {
  return controlBox("data-logger", [0.02, 0.37], [0.15, 0.045, 0.17], m);
}

/** The control unit that runs the engine, under the data logger. */
export function buildIndycarEcu(m: CarMaterials): Mesh[] {
  return controlBox("ecu", [0.02, 0.28], [0.17, 0.05, 0.17], m);
}

/** The car's one battery, behind the control units. */
export function buildIndycarBattery(m: CarMaterials): Mesh[] {
  return [
    box("battery", [0.12, 0.1, 0.13], [-0.2, 0.31, -0.47], m.carbonMatte),
    ...[-0.5, -0.44].map((z, i) =>
      rod(
        `battery-terminal-${i + 1}`,
        at(-0.2, 0.355, z),
        at(-0.2, 0.375, z),
        0.009,
        m.metal
      )
    ),
  ];
}

/**
 * Some of the car's sensors: an accelerometer ahead of the pedals, a wheel speed sensor at each corner, and the rear laser that reads
 * the ride height.
 */
export function buildIndycarSensors(m: CarMaterials): Mesh[] {
  const wheelSpeed = [
    { axle: "front", x: AXLES.front, z: 0.69 },
    { axle: "rear", x: AXLES.rear, z: 0.61 },
  ].flatMap(({ axle, x, z }) =>
    sides.map((side) =>
      rod(
        `wheel-speed-sensor-${axle}-${sideName(side)}`,
        at(x - 0.07, 0.34, (z - 0.03) * side),
        at(x - 0.07, 0.34, (z + 0.03) * side),
        0.01,
        m.metal
      )
    )
  );
  return [
    box("accelerometer", [0.05, 0.03, 0.05], [1.78, 0.2, 0], m.metal),
    box("rear-laser", [0.06, 0.035, 0.035], [-1.9, 0.225, 0], m.metal),
    ...wheelSpeed,
  ];
}

/** The looms: the main one along the car, with a branch to each end. */
export function buildIndycarLooms(m: CarMaterials): Mesh[] {
  const run = (name: string, points: Vector3[]) =>
    part(
      name,
      new TubeGeometry(new CatmullRomCurve3(points), 80, 0.009, 10, false),
      m.carbonMatte
    );
  return [
    run("main-loom", [
      at(0.12, 0.37, -0.42),
      at(0.3, 0.2, -0.3),
      at(0.9, 0.17, -0.2),
      at(1.76, 0.2, -0.06),
    ]),
    run("rear-loom", [
      at(-0.06, 0.33, -0.4),
      at(-0.4, 0.13, -0.17),
      at(-0.95, 0.14, -0.12),
      at(-1.86, 0.23, -0.05),
    ]),
  ];
}

/** The transponder that times the car, in the nose. */
export function buildIndycarTransponder(m: CarMaterials): Mesh[] {
  return [
    box("transponder", [0.08, 0.03, 0.06], [1.79, 0.13, 0], m.rim),
    rod(
      "transponder-antenna",
      at(1.79, 0.145, 0),
      at(1.79, 0.155, 0),
      0.018,
      m.metal
    ),
  ];
}

/** The marshalling system's light on the dash, ahead of the steering wheel. */
export function buildIndycarMarshallingLight(m: CarMaterials): Mesh[] {
  const x = 0.79;
  return [
    box("marshalling-light", [0.03, 0.022, 0.13], [x, 0.664, 0], m.carbonMatte),
    ...[-0.04, 0, 0.04].map((z, i) =>
      box(
        `marshalling-lamp-${i + 1}`,
        [0.006, 0.013, 0.03],
        [x - 0.015, 0.666, z],
        m.marking
      )
    ),
  ];
}

/** The rain light on the rear attenuator. */
export function buildIndycarRainLight(m: CarMaterials): Mesh[] {
  return [
    box("rain-light", [0.014, 0.06, 0.07], [-2.424, 0.262, 0], m.marking),
  ];
}

// Steering and brake controls ------------------------------------------------

/** The coupling behind the steering wheel that lets the driver take it off. */
export function buildIndycarQuickRelease(m: CarMaterials): Mesh[] {
  const forwards = at(0.94, -0.34, 0);
  const root = at(0.515, 0.575, 0);
  const along = (d: number) => root.clone().addScaledVector(forwards, d);
  return [
    rod("quick-release", along(0), along(0.05), 0.026, m.metal),
    rod("quick-release-collar", along(0.015), along(0.032), 0.033, m.rim),
  ];
}

/** The steering shaft, and the rack its pinion moves across the chassis. */
export function buildIndycarRackAndPinion(m: CarMaterials): Mesh[] {
  const [x, y, halfWidth] = RACK_END;
  return [
    tube("steering-shaft", at(0.565, 0.557, 0), at(x, y + 0.02, 0), m, 0.022),
    rod(
      "steering-rack",
      at(x, y, -halfWidth),
      at(x, y, halfWidth),
      0.02,
      m.rim
    ),
    rod(
      "steering-pinion",
      at(x - 0.03, y + 0.02, 0),
      at(x + 0.03, y + 0.01, 0),
      0.034,
      m.metal
    ),
  ];
}

/** The two brake master cylinders on the pedal bulkhead, and their pedal. */
export function buildIndycarMasterCylinders(m: CarMaterials): Mesh[] {
  return [
    ...sides.map((side) =>
      rod(
        `master-cylinder-${sideName(side)}`,
        at(1.68, 0.36, 0.035 * side),
        at(1.8, 0.36, 0.035 * side),
        0.018,
        m.metal
      )
    ),
    part(
      "brake-pedal",
      strut(at(1.64, 0.2, 0), at(1.62, 0.4, 0), 0.03, 0.02),
      m.rim
    ),
    box("brake-pedal-head", [0.015, 0.06, 0.08], [1.615, 0.39, 0], m.metal),
  ];
}

/** The knob in the cockpit, and the cable from it, that set the brake bias. */
export function buildIndycarBiasAdjuster(m: CarMaterials): Mesh[] {
  const z = -0.17;
  return [
    part(
      "bias-knob",
      new CylinderGeometry(0.022, 0.022, 0.025, 10)
        .rotateZ(Math.PI / 2)
        .translate(0.62, 0.52, z),
      m.metal
    ),
    part(
      "bias-cable",
      new TubeGeometry(
        new CatmullRomCurve3([
          at(0.63, 0.52, z),
          at(0.9, 0.45, z),
          at(1.4, 0.36, -0.08),
          at(1.68, 0.36, -0.02),
        ]),
        48,
        0.006,
        8,
        false
      ),
      m.carbonMatte
    ),
  ];
}
