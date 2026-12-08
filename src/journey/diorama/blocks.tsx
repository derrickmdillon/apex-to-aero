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
      {staffed && (
        <group position={[0, 0, 0.45]} scale={0.75}>
          <Figure p={[0, 0, 0]} />
        </group>
      )}
    </group>
  );
}
