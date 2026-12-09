import { scenePalette } from "../../scenePalette.ts";
import type { Vec3 } from "./board.ts";

/*
 * The low-poly building blocks Location props and boards are made of
 * (DESIGN.md, "Journey world"): flat-shaded, matte, in the scene palette.
 */

/** A flat-shaded block at `p`, sized `s`, in colour `c`, turned by `r`. */
export function Box({ p, s, c, r }: { p: Vec3; s: Vec3; c: string; r?: Vec3 }) {
  return (
    <mesh position={p} rotation={r}>
      <boxGeometry args={s} />
      <meshStandardMaterial color={c} roughness={0.7} flatShading />
    </mesh>
  );
}

/** A glowing screen panel. */
export function Screen({ p, s }: { p: Vec3; s: Vec3 }) {
  return (
    <mesh position={p}>
      <boxGeometry args={s} />
      <meshStandardMaterial
        color={scenePalette.screen}
        emissive={scenePalette.screen}
        emissiveIntensity={0.35}
        roughness={0.4}
      />
    </mesh>
  );
}

/** A tyre lying flat, as stacked in a garage. */
export function Tyre({ p }: { p: Vec3 }) {
  return (
    <mesh position={p}>
      <cylinderGeometry args={[0.3, 0.3, 0.28, 10]} />
      <meshStandardMaterial
        color={scenePalette.tyre}
        roughness={0.9}
        flatShading
      />
    </mesh>
  );
}

/** A person, as a simple pawn, so a Location's Roles have a place to stand. */
export function Figure({ p }: { p: Vec3 }) {
  return (
    <group position={p}>
      <mesh position={[0, 0.35, 0]}>
        <cylinderGeometry args={[0.14, 0.2, 0.7, 6]} />
        <meshStandardMaterial
          color={scenePalette.structureLight}
          roughness={0.8}
          flatShading
        />
      </mesh>
      <mesh position={[0, 0.85, 0]}>
        <icosahedronGeometry args={[0.15, 0]} />
        <meshStandardMaterial
          color={scenePalette.structureLight}
          roughness={0.8}
          flatShading
        />
      </mesh>
    </group>
  );
}

/**
 * A wheel standing upright, its axle along z, so a vehicle facing +x rolls
 * on it.
 */
export function Wheel({
  p,
  radius,
  width,
  segments = 10,
}: {
  p: Vec3;
  radius: number;
  width: number;
  segments?: number;
}) {
  return (
    <mesh position={p} rotation-x={Math.PI / 2}>
      <cylinderGeometry args={[radius, radius, width, segments]} />
      <meshStandardMaterial
        color={scenePalette.tyre}
        roughness={0.9}
        flatShading
      />
    </mesh>
  );
}

/** A desk with a screen on it, facing +z, with someone sitting at it. */
export function Desk({ p, staffed = true }: { p: Vec3; staffed?: boolean }) {
  const { carbon } = scenePalette;
  return (
    <group position={p}>
      <Box p={[0, 0.4, 0]} s={[0.9, 0.06, 0.5]} c={carbon} />
      <Box p={[0, 0.2, -0.2]} s={[0.8, 0.4, 0.06]} c={carbon} />
      <Screen p={[0, 0.65, -0.15]} s={[0.6, 0.38, 0.04]} />
      {staffed && <SmallFigure p={[0, 0, 0.45]} scale={0.75} />}
    </group>
  );
}

/** A person drawn smaller, to sit in a car, at a desk or on a small prop. */
export function SmallFigure({ p, scale }: { p: Vec3; scale: number }) {
  return (
    <group position={p} scale={scale}>
      <Figure p={[0, 0, 0]} />
    </group>
  );
}

/**
 * The shell of a building cut open so the camera can see in: a floor, a back
 * wall and either both side walls or only the left one. A quartered room
 * has low dividers splitting its floor into four areas.
 */
export function Room({
  width,
  depth,
  height,
  walls,
  quartered,
}: {
  width: number;
  depth: number;
  height: number;
  walls: "back-and-sides" | "back-and-left";
  quartered: boolean;
}) {
  const { structure, structureLight } = scenePalette;
  const side = width / 2 - 0.05;
  const sides = walls === "back-and-sides" ? [-side, side] : [-side];
  return (
    <group>
      <Box p={[0, 0.05, 0]} s={[width, 0.1, depth]} c={structureLight} />
      <Box
        p={[0, height / 2, -(depth / 2 - 0.05)]}
        s={[width, height, 0.1]}
        c={structure}
      />
      {sides.map((x) => (
        <Box
          key={x}
          p={[x, height / 2, 0]}
          s={[0.1, height, depth]}
          c={structure}
        />
      ))}
      {quartered && (
        <>
          <Box p={[0, 0.25, 0]} s={[0.06, 0.3, depth - 0.2]} c={structure} />
          <Box p={[0, 0.25, 0]} s={[width - 0.2, 0.3, 0.06]} c={structure} />
        </>
      )}
    </group>
  );
}

/**
 * A driver-in-the-loop simulator: a cockpit on legs before a wraparound
 * screen, with a driver in it.
 */
export function Simulator({ p }: { p: Vec3 }) {
  const { bodywork, structureLight } = scenePalette;
  return (
    <group position={p}>
      <Box p={[0, 0.55, 0]} s={[0.9, 0.3, 0.5]} c={bodywork} />
      {[-0.35, 0.35].flatMap((x) =>
        [-0.18, 0.18].map((z) => (
          <Box
            key={`${x},${z}`}
            p={[x, 0.22, z]}
            s={[0.06, 0.45, 0.06]}
            c={structureLight}
            r={[0, 0, x > 0 ? 0.3 : -0.3]}
          />
        ))
      )}
      <Screen p={[-0.85, 0.75, 0]} s={[0.05, 0.8, 1.6]} />
      <SmallFigure p={[0.05, 0.6, 0]} scale={0.5} />
    </group>
  );
}

/** An upright fuel tank standing on the ground at `p`. */
export function FuelTank({ p }: { p: Vec3 }) {
  return (
    <mesh position={[p[0], p[1] + 0.45, p[2]]}>
      <cylinderGeometry args={[0.3, 0.3, 0.9, 10]} />
      <meshStandardMaterial
        color={scenePalette.structure}
        roughness={0.6}
        flatShading
      />
    </mesh>
  );
}

/**
 * A Sanctioning Body's headquarters: a tall, stepped block with a screen on
 * its front.
 */
export function Headquarters({ p }: { p: Vec3 }) {
  const { structure } = scenePalette;
  return (
    <group position={p}>
      <Box p={[0, 0.8, 0]} s={[1.4, 1.6, 1]} c={structure} />
      <Box p={[0, 1.8, 0]} s={[1, 0.4, 0.7]} c={structure} />
      <Screen p={[0, 1, 0.52]} s={[0.9, 0.3, 0.04]} />
    </group>
  );
}

/**
 * A data or electronics building: a low hall with a row of screens on its
 * front and a radio mast beside it.
 */
export function DataHall({ p }: { p: Vec3 }) {
  const { structureLight, carbon } = scenePalette;
  return (
    <group position={p}>
      <Box p={[0, 0.35, 0]} s={[1.2, 0.7, 0.9]} c={carbon} />
      {[-0.3, 0, 0.3].map((x) => (
        <Screen key={x} p={[x, 0.4, 0.46]} s={[0.18, 0.45, 0.02]} />
      ))}
      <Box p={[0.75, 1, -0.2]} s={[0.08, 2, 0.08]} c={structureLight} />
      <Box p={[0.75, 1.9, -0.2]} s={[0.5, 0.06, 0.06]} c={structureLight} />
    </group>
  );
}
