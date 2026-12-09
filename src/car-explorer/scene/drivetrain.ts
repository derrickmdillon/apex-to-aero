// The gearbox behind the power unit: its case, gears, driveshafts and the
// rear impact structure bolted to its back.
// Car axes: x forward, y up, z to the right. Units are metres.
import { CylinderGeometry, type Mesh } from "three";
import { station, stationLoft } from "./geometry.ts";
import type { CarMaterials } from "./materials.ts";
import { part, sideName, sides } from "./parts.ts";
import { f1Wheels, TYRE_RADIUS } from "./running.ts";

/** The gearbox case, tapering from the engine back to the crash structure. */
export function buildGearboxCase(m: CarMaterials): Mesh[] {
  return [
    part(
      "gearbox-case",
      stationLoft(
        [
          station(-1.1, 0.13, 0.13, 0.4, { nTop: 3, nBottom: 3 }),
          station(-1.6, 0.11, 0.14, 0.36, { nTop: 3, nBottom: 3 }),
          station(-2.02, 0.075, 0.17, 0.3, { nTop: 3, nBottom: 3 }),
        ],
        -1.1,
        -2.02,
        { steps: 24, segs: 40, capStart: true, capEnd: true }
      ),
      m.rim
    ),
  ];
}

/** The eight forward gear pairs, stacked along the shafts in the case. */
export function buildGears(m: CarMaterials): Mesh[] {
  return Array.from({ length: 8 }, (_, i) => {
    const radius = 0.075 - i * 0.004;
    const gear = new CylinderGeometry(radius, radius, 0.014, 32);
    gear.rotateZ(Math.PI / 2);
    gear.translate(-1.18 - i * 0.04, 0.26, 0);
    return part(`gear-${i + 1}`, gear, m.metal);
  });
}

/** The steel driveshafts from the gearbox out to the rear wheels. */
export function buildDriveshafts(m: CarMaterials): Mesh[] {
  const length = f1Wheels.rear.z - 0.12;
  return sides.map((side) => {
    const shaft = new CylinderGeometry(0.02, 0.02, length, 16);
    shaft.rotateX(Math.PI / 2);
    shaft.translate(
      f1Wheels.rear.x,
      TYRE_RADIUS - 0.03,
      (0.12 + length / 2) * side
    );
    return part(`driveshaft-${sideName(side)}`, shaft, m.metal);
  });
}

/** The rear impact structure behind the gearbox (Article C13.7). */
export function buildRearImpactStructure(m: CarMaterials): Mesh[] {
  return [
    part(
      "rear-impact-structure",
      stationLoft(
        [station(-2.0, 0.075, 0.19, 0.33), station(-2.5, 0.05, 0.215, 0.305)],
        -2.0,
        -2.5,
        { steps: 10, segs: 32, capStart: false, capEnd: true }
      ),
      [m.carbon, m.carbon, m.void]
    ),
  ];
}
