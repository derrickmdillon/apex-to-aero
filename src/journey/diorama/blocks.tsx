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
 * A NASCAR team's hauler, unmarked: a tractor unit and a long trailer, facing
 * +x, about 5 units long.
 */
export function Hauler({ p = [0, 0, 0] }: { p?: Vec3 }) {
  const { structure, structureLight, carbon, tyre } = scenePalette;
  return (
    <group position={p}>
      <Box p={[-0.6, 0.85, 0]} s={[3.8, 1.4, 1]} c={structureLight} />
      <Box p={[-0.6, 0.12, 0]} s={[3.6, 0.1, 0.9]} c={carbon} />
      <Box p={[1.85, 0.6, 0]} s={[0.9, 0.9, 0.95]} c={structure} />
      <Box p={[2.15, 0.78, 0]} s={[0.32, 0.36, 0.8]} c={carbon} />
      {[-2.1, -1.6, 1.0, 2.0].flatMap((x) =>
        [-0.4, 0.4].map((z) => (
          <mesh
            key={`${x},${z}`}
            position={[x, 0.2, z]}
            rotation-x={Math.PI / 2}
          >
            <cylinderGeometry args={[0.2, 0.2, 0.16, 8]} />
            <meshStandardMaterial color={tyre} roughness={0.9} flatShading />
          </mesh>
        ))
      )}
    </group>
  );
}
