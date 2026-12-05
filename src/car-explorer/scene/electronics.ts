// The car's electronics: the FIA standard ECU, the telemetry unit, the
// accident data recorder and the rear lights.
// Car axes: x forward, y up, z to the right. Units are metres.
import { type Mesh } from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import type { CarMaterials } from "./materials.ts";
import { part, sideName, sides } from "./parts.ts";

function box(
  name: string,
  size: readonly [number, number, number],
  at: readonly [number, number, number],
  material: CarMaterials[keyof CarMaterials]
): Mesh {
  const geometry = new RoundedBoxGeometry(...size, 2, 0.006);
  geometry.translate(...at);
  return part(name, geometry, material);
}

/** The FIA standard ECU, in the left sidepod. */
export function buildStandardEcu(m: CarMaterials): Mesh[] {
  return [box("standard-ecu", [0.2, 0.06, 0.15], [0.05, 0.24, -0.5], m.rim)];
}

/** The car-to-team telemetry unit, in the right sidepod. */
export function buildTelemetryUnit(m: CarMaterials): Mesh[] {
  return [
    box("telemetry-unit", [0.14, 0.05, 0.11], [-0.35, 0.22, 0.42], m.rim),
  ];
}

/** The FIA accident data recorder, low in the cockpit on the centre line. */
export function buildAccidentDataRecorder(m: CarMaterials): Mesh[] {
  return [
    box("accident-data-recorder", [0.1, 0.05, 0.07], [0.36, 0.13, 0], m.metal),
  ];
}

/** The rear light on the crash structure and one in each wing endplate. */
export function buildRearLights(m: CarMaterials): Mesh[] {
  const centre = box(
    "rear-light-centre",
    [0.014, 0.05, 0.08],
    [-2.507, 0.26, 0],
    m.marking
  );
  const endplates = sides.map((side) =>
    box(
      `rear-light-${sideName(side)}`,
      [0.014, 0.13, 0.016],
      [-2.785, 0.8, 0.505 * side],
      m.marking
    )
  );
  return [centre, ...endplates];
}
