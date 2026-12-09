import { scenePalette } from "../../scenePalette.ts";
import type { Vec3 } from "./board.ts";
import { Box } from "./blocks.tsx";
import { Hauler } from "./NascarCupProps.tsx";

/** Half the length of each straight, in scene units. */
const STRAIGHT = 7;
/** The radius of each turn, to the middle of the racing surface. */
const TURN = 6.5;
/** The width of the racing surface. */
const TRACK_WIDTH = 2.6;
/** Where the oval's centre sits on the board. */
const CENTRE_Z = -1;
/** The length of pit road, which stops short of the turns. */
const PIT_ROAD_LENGTH = 12;
/** The width of pit road's lane. */
const PIT_ROAD_WIDTH = 0.9;
/** The gap between the racing surface and pit road. */
const PIT_ROAD_GAP = 0.45;
/** The length of the grandstand along the front stretch. */
const GRANDSTAND_LENGTH = 14;
/** How far the grandstand's roof overhangs each end. */
const ROOF_OVERHANG = 0.1;

/** One turn of the oval: a flat half ring, opening towards the infield. */
function Turn({ side }: { side: 1 | -1 }) {
  return (
    <mesh
      position={[side * STRAIGHT, 0.02, CENTRE_Z]}
      rotation-x={-Math.PI / 2}
    >
      <ringGeometry
        args={[
          TURN - TRACK_WIDTH / 2,
          TURN + TRACK_WIDTH / 2,
          16,
          1,
          side === 1 ? -Math.PI / 2 : Math.PI / 2,
          Math.PI,
        ]}
      />
      <meshStandardMaterial
        color={scenePalette.carbon}
        roughness={0.8}
        flatShading
      />
    </mesh>
  );
}

/**
 * A grandstand of three stepped tiers along the front stretch, facing the
 * track, with a flat roof for the spotter stand.
 */
function Grandstand({ p }: { p: Vec3 }) {
  const { structure, structureLight } = scenePalette;
  return (
    <group position={p}>
      {[0, 1, 2].map((tier) => (
        <Box
          key={tier}
          p={[0, 0.25 + tier * 0.25, tier * 0.6]}
          s={[GRANDSTAND_LENGTH, 0.5 + tier * 0.5, 0.5]}
          c={tier % 2 === 0 ? structure : structureLight}
        />
      ))}
      <Box
        p={[0, 1.6, 1.3]}
        s={[GRANDSTAND_LENGTH + 2 * ROOF_OVERHANG, 0.08, 0.8]}
        c={structureLight}
      />
    </group>
  );
}

/**
 * The NASCAR Cup Series board (DESIGN.md, "Journey world"): an oval with its
 * front stretch towards the viewer, pit road just inside it, a grandstand
 * beyond it, and the infield where the teams' haulers park by the garage.
 * The board runs on past the back stretch for the team's home base.
 */
export function Oval() {
  const { board, carbon, structure, structureLight } = scenePalette;
  const front = CENTRE_Z + TURN;
  const back = CENTRE_Z - TURN;
  const pitRoad = front - TRACK_WIDTH / 2 - PIT_ROAD_GAP - PIT_ROAD_WIDTH / 2;
  return (
    <group>
      <Box p={[0, -0.3, -3]} s={[32, 0.6, 25]} c={board} />
      <Box
        p={[0, 0.02, front]}
        s={[STRAIGHT * 2, 0.04, TRACK_WIDTH]}
        c={carbon}
      />
      <Box
        p={[0, 0.02, back]}
        s={[STRAIGHT * 2, 0.04, TRACK_WIDTH]}
        c={carbon}
      />
      <Turn side={1} />
      <Turn side={-1} />
      <Box
        p={[0, 0.02, pitRoad]}
        s={[PIT_ROAD_LENGTH, 0.04, PIT_ROAD_WIDTH]}
        c={structure}
      />
      <Box
        p={[0, 0.12, pitRoad - PIT_ROAD_WIDTH / 2 - 0.15]}
        s={[PIT_ROAD_LENGTH, 0.24, 0.1]}
        c={structureLight}
      />
      <Grandstand p={[0, 0, front + TRACK_WIDTH / 2 + 1]} />
      {/* The teams' haulers, parked in the infield on either side of the garage. */}
      <Hauler p={[-8.5, 0, -1]} />
      <Hauler p={[3.5, 0, -1.2]} />
      <Hauler p={[3.5, 0, -3]} />
    </group>
  );
}
