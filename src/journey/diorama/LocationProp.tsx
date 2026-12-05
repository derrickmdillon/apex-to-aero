import type { ComponentType } from "react";
import { scenePalette } from "../../scenePalette.ts";
import { localName, type Vec3 } from "./board.ts";

/*
 * Low-poly block props for each Location, centred on the origin and about
 * 4 units across, in `structure` greys (DESIGN.md: Location props never use
 * the accent). To add a Location's prop, write a component and add it to
 * `props` under the Location's name within its Series.
 */

function Box({ p, s, c, r }: { p: Vec3; s: Vec3; c: string; r?: Vec3 }) {
  return (
    <mesh position={p} rotation={r}>
      <boxGeometry args={s} />
      <meshStandardMaterial color={c} roughness={0.7} flatShading />
    </mesh>
  );
}

function Screen({ p, s }: { p: Vec3; s: Vec3 }) {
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

function Tyre({ p }: { p: Vec3 }) {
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
function Figure({ p }: { p: Vec3 }) {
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

/** The stylised, unbranded car. */
function Car({ p = [0, 0, 0] }: { p?: Vec3 }) {
  return (
    <group position={p} scale={0.8}>
      <Box p={[0, 0.25, 0]} s={[3, 0.35, 1]} c={scenePalette.bodywork} />
      <Box p={[0.2, 0.5, 0]} s={[0.7, 0.25, 0.5]} c={scenePalette.carbon} />
      <Box p={[1.7, 0.2, 0]} s={[0.3, 0.08, 1.8]} c={scenePalette.carbon} />
      <Box p={[-1.5, 0.75, 0]} s={[0.3, 0.08, 1.2]} c={scenePalette.carbon} />
      {[-1.1, 1.1].flatMap((x) =>
        [-0.75, 0.75].map((z) => (
          <mesh
            key={`${x},${z}`}
            position={[x, 0.3, z]}
            rotation-x={Math.PI / 2}
          >
            <cylinderGeometry args={[0.33, 0.33, 0.3, 10]} />
            <meshStandardMaterial
              color={scenePalette.tyre}
              roughness={0.9}
              flatShading
            />
          </mesh>
        ))
      )}
    </group>
  );
}

/** The car on track, with its Driver aboard and the Race Engineer's radio. */
function Cockpit() {
  return (
    <group>
      <Car />
      <group position={[0.15, 0.3, 0]} scale={0.55}>
        <Figure p={[0, 0, 0]} />
      </group>
    </group>
  );
}

/** One car's side of a garage: the car, its crew, tyres and a screen. */
function Garage() {
  const { structure, structureLight, carbon } = scenePalette;
  return (
    <group>
      <Box p={[0, 0.02, 0]} s={[4.2, 0.04, 3]} c={structureLight} />
      <Box p={[0, 1, -1.5]} s={[4.2, 2, 0.1]} c={structure} />
      <Box p={[-2.1, 1, 0]} s={[0.1, 2, 3]} c={structure} />
      <Box p={[2.1, 1, 0]} s={[0.1, 2, 3]} c={structure} />
      <Box p={[0, 2.05, 0]} s={[4.3, 0.1, 3.1]} c={carbon} />
      <Car p={[0, 0.05, 0.2]} />
      <Figure p={[-1.6, 0.04, 0.9]} />
      <Figure p={[1.5, 0.04, 0.9]} />
      <Figure p={[0.9, 0.04, -0.7]} />
      <Box p={[-1.5, 0.5, -1.2]} s={[0.8, 1, 0.4]} c={carbon} />
      <Tyre p={[1.6, 0.15, -1.1]} />
      <Tyre p={[1.6, 0.43, -1.1]} />
      <Tyre p={[1.6, 0.71, -1.1]} />
      <Screen p={[0, 1.4, -1.43]} s={[1.4, 0.6, 0.04]} />
    </group>
  );
}

/** Stands in for a Location whose prop hasn't been built yet. */
function Placeholder() {
  return <Box p={[0, 0.5, 0]} s={[3, 1, 2]} c={scenePalette.structureLight} />;
}

const props: Readonly<Record<string, ComponentType>> = {
  cockpit: Cockpit,
  garage: Garage,
};

/** The diorama prop for a Location, by its catalogue ID. */
export function LocationProp({ locationId }: { locationId: string }) {
  const Prop = props[localName(locationId)] ?? Placeholder;
  return <Prop />;
}
