// The NASCAR Cup Series Reference Car's running gear: wheels and tyres,
// brakes, front and rear suspension and the steering.
// Car axes: x forward, y up, z to the right. Units are metres.
import { CylinderGeometry, TorusGeometry, Vector3, type Mesh } from "three";
import type { CarMaterials } from "./materials.ts";
import { part, sideName, sides } from "./parts.ts";
import { at, coil } from "./shapes.ts";
import { tube } from "./geometry.ts";
import { EIGHTEEN_INCH, type WheelLayout } from "./running.ts";
import { AXLES, DRIVER_Z } from "./stockCar.ts";

const [FRONT_AXLE, REAR_AXLE] = AXLES;

/**
 * The wheels: 18-inch wheels with 12-inch-wide tyres, pushed out just
 * proud of the body sides so they show in the wheel arches.
 */
export const stockCarWheels: WheelLayout = {
  front: { x: FRONT_AXLE, z: 0.89, width: 0.305, disc: 0.17, ...EIGHTEEN_INCH },
  rear: { x: REAR_AXLE, z: 0.89, width: 0.305, disc: 0.165, ...EIGHTEEN_INCH },
};

/** Where the hub sits inside each wheel, on the right side. */
const HUB_Z = 0.7;

/** Upper and lower control arms (double wishbones) on both sides of an axle. */
function controlArms(axleX: number, m: CarMaterials): Mesh[] {
  return sides.flatMap((side) => {
    const s = sideName(side);
    const hub = (y: number) => at(axleX, y, HUB_Z * side);
    const inboard = (dx: number, y: number, z: number) =>
      at(axleX + dx, y, z * side);
    return [
      tube(
        `lower-arm-front-leg-${s}`,
        inboard(0.24, 0.2, 0.3),
        hub(0.2),
        m,
        0.035
      ),
      tube(
        `lower-arm-rear-leg-${s}`,
        inboard(-0.24, 0.2, 0.3),
        hub(0.2),
        m,
        0.035
      ),
      tube(
        `upper-arm-front-leg-${s}`,
        inboard(0.2, 0.55, 0.38),
        hub(0.54),
        m,
        0.03
      ),
      tube(
        `upper-arm-rear-leg-${s}`,
        inboard(-0.2, 0.55, 0.38),
        hub(0.54),
        m,
        0.03
      ),
      part(
        `upright-${s}`,
        new CylinderGeometry(0.04, 0.04, 0.38, 16).translate(
          axleX,
          0.37,
          HUB_Z * side
        ),
        m.rim
      ),
    ];
  });
}

/** A coil-over damper on both sides of an axle. */
function coilOvers(axleX: number, m: CarMaterials): Mesh[] {
  return sides.flatMap((side) => {
    const s = sideName(side);
    const low = at(axleX - 0.05, 0.24, 0.6 * side);
    const high = at(axleX - 0.05, 0.66, 0.42 * side);
    return [
      tube(`damper-${s}`, low, high, m, 0.035),
      ...coil(
        `spring-${s}`,
        low.clone().lerp(high, 0.2),
        low.clone().lerp(high, 0.8),
        { radius: 0.05, wire: 0.008, turns: 7 },
        m
      ),
    ];
  });
}

/** The front control arms and uprights. */
export function buildFrontControlArms(m: CarMaterials): Mesh[] {
  return controlArms(FRONT_AXLE, m);
}

/** The front coil-over dampers. */
export function buildFrontCoilOvers(m: CarMaterials): Mesh[] {
  return coilOvers(FRONT_AXLE, m);
}

/** The rear control arms and uprights. */
export function buildRearControlArms(m: CarMaterials): Mesh[] {
  return controlArms(REAR_AXLE, m);
}

/** The rear coil-over dampers. */
export function buildRearCoilOvers(m: CarMaterials): Mesh[] {
  return coilOvers(REAR_AXLE, m);
}

/** Where the steering wheel's hub sits, in front of the driver. */
const WHEEL_HUB = at(0.3, 0.7, DRIVER_Z);

/** Where the rack sits across the front of the car, ahead of the axle. */
const RACK = { x: FRONT_AXLE + 0.17, y: 0.3, halfWidth: 0.36 } as const;

/** The steering wheel, facing the driver. */
export function buildSteeringWheel(m: CarMaterials): Mesh[] {
  const rim = new TorusGeometry(0.18, 0.018, 10, 48);
  rim.rotateY(Math.PI / 2);
  rim.rotateZ(0.35);
  rim.translate(WHEEL_HUB.x, WHEEL_HUB.y, WHEEL_HUB.z);
  const hub = new CylinderGeometry(0.05, 0.05, 0.05, 20);
  hub.rotateZ(Math.PI / 2 + 0.35);
  hub.translate(WHEEL_HUB.x + 0.02, WHEEL_HUB.y, WHEEL_HUB.z);
  return [
    part("steering-wheel-rim", rim, m.carbonMatte),
    part("steering-wheel-hub", hub, m.rim),
  ];
}

/** The steering shaft, from the wheel forward and down to the rack. */
export function buildSteeringShaft(m: CarMaterials): Mesh[] {
  return [
    tube(
      "steering-shaft",
      WHEEL_HUB.clone().add(new Vector3(0.04, -0.01, 0)),
      at(RACK.x - 0.03, RACK.y + 0.04, -0.18),
      m,
      0.03
    ),
  ];
}

/** The rack across the front, with a tie rod out to each front upright. */
export function buildSteeringRack(m: CarMaterials): Mesh[] {
  const rack = new CylinderGeometry(0.03, 0.03, RACK.halfWidth * 2, 20);
  rack.rotateX(Math.PI / 2);
  rack.translate(RACK.x, RACK.y, 0);
  const tieRods = sides.map((side) =>
    tube(
      `tie-rod-${sideName(side)}`,
      at(RACK.x, RACK.y, RACK.halfWidth * side),
      at(FRONT_AXLE + 0.12, RACK.y + 0.02, (HUB_Z - 0.03) * side),
      m,
      0.022
    )
  );
  return [part("steering-rack", rack, m.rim), ...tieRods];
}
