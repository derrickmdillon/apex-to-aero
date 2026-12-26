import { scenePalette } from "../../scenePalette.ts";
import type { Vec3 } from "./board.ts";
import { Box, FuelTank, Screen, SmallFigure, Tyre, Wheel } from "./blocks.tsx";
import { INDYCAR_AXLE, IndycarCar } from "./IndycarCar.tsx";

/*
 * The IndyCar Series' two stands beside the track (ADR-0003, DESIGN.md
 * "Journey world"): the timing stand behind the pit wall, with its pit box in
 * front of it, and the spotter stand on the grandstand's roof.
 * `locationProps.ts` registers them.
 */

/** Where the middle of pit road runs, in front of the timing stand. */
const PIT_ROAD_Z = 1.3;
/** The scale of the car in its pit box, to fit the width of pit road. */
const PIT_CAR_SCALE = 0.5;
/** How far the car stops from the middle of pit road, so its crew fit by the wall. */
const PIT_CAR_Z = 0.28;
/** The scale of the pit crew, to match their car. */
const CREW_SCALE = 0.55;
/** How far the car's axles are from its middle, along pit road. */
const PIT_AXLE = INDYCAR_AXLE * PIT_CAR_SCALE;
/** Where the crew on the pit wall side stand, between the wall and the car. */
const WALL_SIDE_Z = -0.4;

/**
 * The stand itself: a raised, open deck with a long desk of screens, the
 * people running the car in a row at it, and a tilted canopy.
 */
function StandDeck() {
  const { structure, structureLight, carbon } = scenePalette;
  return (
    <group>
      <Box p={[0, 0.62, -0.25]} s={[2.9, 0.08, 1]} c={structureLight} />
      {[-1.35, 1.35].map((x) => (
        <group key={x} position={[x, 0, 0]}>
          <Box p={[0, 0.3, -0.65]} s={[0.08, 0.6, 0.08]} c={carbon} />
          <Box p={[0, 0.3, 0.15]} s={[0.08, 0.6, 0.08]} c={carbon} />
          <Box p={[0, 1.4, -0.68]} s={[0.06, 1.5, 0.06]} c={structure} />
        </group>
      ))}
      <Box p={[0, 0.92, 0.14]} s={[2.7, 0.06, 0.34]} c={carbon} />
      <Box p={[0, 0.78, 0.28]} s={[2.7, 0.3, 0.05]} c={structure} />
      {[-0.96, -0.32, 0.32, 0.96].map((x) => (
        <group key={x} position={[x, 0, 0]}>
          <Screen p={[0, 1.08, 0.24]} s={[0.44, 0.24, 0.04]} />
          <SmallFigure p={[0, 0.66, -0.28]} scale={0.7} />
        </group>
      ))}
      <Box
        p={[0, 2.08, -0.35]}
        s={[3, 0.05, 1.15]}
        c={structureLight}
        r={[-0.16, 0, 0]}
      />
      <Box p={[-1.35, 2.35, -0.68]} s={[0.04, 0.5, 0.04]} c={carbon} />
    </group>
  );
}

/** A Tire Changer standing at a wheel, with the new wheel beside them. */
function Changer({ p, wheelAt }: { p: Vec3; wheelAt: number }) {
  return (
    <group position={p}>
      <SmallFigure p={[0, 0, 0]} scale={CREW_SCALE} />
      <Wheel p={[wheelAt, 0.2, 0]} radius={0.19} width={0.16} />
    </group>
  );
}

/**
 * A pit stop: the car in its marked box with a Tire Changer at each wheel,
 * the Air Jack Operator behind it, and the Fueler and the aeroscreen
 * attendant on the side by the pit wall, the Fueler's hose reaching back to
 * the tank behind the wall.
 */
function PitStop() {
  const { structureLight, carbon } = scenePalette;
  return (
    <group position={[0, 0.02, PIT_ROAD_Z]}>
      {[-1.75, 1.75].map((x) => (
        <Box
          key={x}
          p={[x, 0.02, 0]}
          s={[0.06, 0.01, 0.9]}
          c={structureLight}
        />
      ))}
      <IndycarCar p={[0, 0.03, PIT_CAR_Z]} scale={PIT_CAR_SCALE} />
      {[-PIT_AXLE, PIT_AXLE].map((x) => (
        <group key={x}>
          <Changer p={[x, 0, 0.95]} wheelAt={0.3} />
          <Changer p={[x, 0, WALL_SIDE_Z]} wheelAt={x > 0 ? 0.3 : -0.3} />
        </group>
      ))}
      <SmallFigure p={[-1.15, 0, PIT_CAR_Z]} scale={CREW_SCALE} />
      <SmallFigure p={[0.2, 0, WALL_SIDE_Z]} scale={CREW_SCALE} />
      <SmallFigure p={[-0.2, 0, WALL_SIDE_Z]} scale={CREW_SCALE} />
      <Box
        p={[-0.98, 0.45, -0.76]}
        s={[1.7, 0.06, 0.06]}
        c={carbon}
        r={[0, -0.44, 0]}
      />
    </group>
  );
}

/**
 * The timing stand behind the pit wall, with a fuel tank and spare tyres
 * beside it, and the car's pit box on pit road in front.
 */
export function IndycarTimingStand() {
  return (
    <group>
      <StandDeck />
      <FuelTank p={[-1.85, 0, 0.05]} />
      <Tyre p={[1.85, 0.15, 0.05]} />
      <Tyre p={[1.85, 0.43, 0.05]} />
      <PitStop />
    </group>
  );
}

/** One spotter's platform: a low deck, railed towards the track. */
function SpotterPlatform({ x }: { x: number }) {
  const { structure, structureLight, carbon } = scenePalette;
  return (
    <group position={[x, 0, 0]}>
      <Box p={[0, 0.05, 0]} s={[0.95, 0.1, 0.72]} c={structure} />
      <Box p={[0, 0.36, -0.34]} s={[0.95, 0.05, 0.04]} c={structureLight} />
      {[-0.45, 0.45].map((post) => (
        <Box
          key={post}
          p={[post, 0.22, -0.34]}
          s={[0.04, 0.28, 0.04]}
          c={structureLight}
        />
      ))}
      <SmallFigure p={[0, 0.1, -0.06]} scale={0.75} />
      {/* The headset: a band over the head and a cup on each ear. */}
      <Box p={[0, 0.86, -0.06]} s={[0.24, 0.04, 0.06]} c={carbon} />
      {[-0.12, 0.12].map((ear) => (
        <Box
          key={ear}
          p={[ear, 0.75, -0.06]}
          s={[0.05, 0.12, 0.1]}
          c={carbon}
        />
      ))}
    </group>
  );
}

/**
 * The spotter stand on the grandstand's roof: a platform for each of the two
 * spotters a car needs at the Indianapolis 500, with a radio mast beside
 * them.
 */
export function IndycarSpotterStand() {
  const { carbon } = scenePalette;
  return (
    <group>
      {[-0.75, 0.75].map((x) => (
        <SpotterPlatform key={x} x={x} />
      ))}
      <Box p={[1.4, 0.6, 0.2]} s={[0.05, 1.2, 0.05]} c={carbon} />
      <Box p={[1.4, 1.15, 0.2]} s={[0.4, 0.04, 0.04]} c={carbon} />
    </group>
  );
}
