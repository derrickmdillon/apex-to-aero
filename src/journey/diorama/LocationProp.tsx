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

/** A desk with a screen on it, facing +z, with someone sitting at it. */
function Desk({ p, staffed = true }: { p: Vec3; staffed?: boolean }) {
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

/**
 * The covered stand between the pit lane and the track: a raised row of
 * desks and screens facing the track, under a canopy, with the race
 * leadership seated along it.
 */
function PitWall() {
  const { structure, structureLight, carbon } = scenePalette;
  return (
    <group>
      <Box p={[0, 0.15, 0]} s={[5, 0.3, 1.2]} c={structureLight} />
      <Box p={[0, 1.55, -0.1]} s={[5.2, 0.08, 1.4]} c={carbon} />
      {[-2.4, 2.4].map((x) => (
        <Box key={x} p={[x, 0.9, -0.55]} s={[0.1, 1.3, 0.1]} c={structure} />
      ))}
      <Box p={[0, 0.55, 0.4]} s={[4.8, 0.06, 0.4]} c={structure} />
      <Box p={[0, 0.42, 0.55]} s={[4.8, 0.24, 0.08]} c={structure} />
      {[-1.8, -0.6, 0.6, 1.8].map((x) => (
        <group key={x} position={[x, 0.3, 0.1]}>
          <Screen p={[0, 0.5, 0.35]} s={[0.7, 0.35, 0.04]} />
          <group position={[0, 0, -0.25]} scale={0.75}>
            <Figure p={[0, 0, 0]} />
          </group>
        </group>
      ))}
    </group>
  );
}

/**
 * The factory's mission control: tiered rows of desks facing a wall of
 * screens, in a room with its front opened up so the camera can see in.
 */
function RemoteOperations() {
  const { structure, structureLight } = scenePalette;
  return (
    <group>
      <Box p={[0, 0.05, 0]} s={[4.4, 0.1, 3.4]} c={structureLight} />
      <Box p={[0, 1.1, -1.65]} s={[4.4, 2.2, 0.1]} c={structure} />
      <Box p={[-2.15, 1.1, 0]} s={[0.1, 2.2, 3.4]} c={structure} />
      <Box p={[2.15, 1.1, 0]} s={[0.1, 2.2, 3.4]} c={structure} />
      <Screen p={[0, 1.4, -1.57]} s={[3.6, 1.1, 0.04]} />
      {[-1.2, 0, 1.2].map((x) => (
        <Desk key={x} p={[x, 0.1, -0.5]} />
      ))}
      <Box p={[0, 0.2, 1.05]} s={[4.2, 0.2, 1.1]} c={structure} />
      {[-1.2, 0, 1.2].map((x) => (
        <Desk key={x} p={[x, 0.3, 0.75]} />
      ))}
    </group>
  );
}

/**
 * The factory, cut open into its four areas: the design office, the
 * manufacturing floor, the wind tunnel and the simulator.
 */
function Factory() {
  const { structure, structureLight, carbon } = scenePalette;
  return (
    <group>
      <Box p={[0, 0.05, 0]} s={[5.4, 0.1, 4.2]} c={structureLight} />
      <Box p={[0, 1.4, -2.05]} s={[5.4, 2.8, 0.1]} c={structure} />
      <Box p={[-2.65, 1.4, 0]} s={[0.1, 2.8, 4.2]} c={structure} />
      <Box p={[0, 0.25, 0]} s={[0.06, 0.3, 4]} c={structure} />
      <Box p={[0, 0.25, 0]} s={[5.2, 0.3, 0.06]} c={structure} />

      {/* Design office (back left): desks with screens. */}
      {[-1.9, -0.7].map((x) => (
        <Desk key={x} p={[x, 0.1, -1.3]} />
      ))}

      {/* Manufacturing (front left): a machine tool and an autoclave. */}
      <Box p={[-1.8, 0.5, 1]} s={[0.9, 0.8, 0.7]} c={carbon} />
      <Box p={[-1.8, 0.75, 0.7]} s={[0.5, 0.25, 0.06]} c={structureLight} />
      <mesh position={[-0.75, 0.55, 1.1]} rotation-z={Math.PI / 2}>
        <cylinderGeometry args={[0.42, 0.42, 1.1, 10]} />
        <meshStandardMaterial color={carbon} roughness={0.6} flatShading />
      </mesh>
      <Figure p={[-1.2, 0.1, 1.6]} />

      {/* Wind tunnel (back right): a closed loop of duct. */}
      <group position={[1.35, 0.1, -1.05]}>
        <Box p={[0, 0.35, -0.5]} s={[2.2, 0.5, 0.45]} c={structureLight} />
        <Box p={[0, 0.35, 0.5]} s={[2.2, 0.5, 0.45]} c={structureLight} />
        <Box p={[-1.1, 0.35, 0]} s={[0.45, 0.5, 1.45]} c={structureLight} />
        <Box p={[1.1, 0.35, 0]} s={[0.45, 0.5, 1.45]} c={structureLight} />
        <mesh position={[1.1, 0.35, -0.5]}>
          <cylinderGeometry args={[0.3, 0.3, 0.55, 10]} />
          <meshStandardMaterial color={carbon} roughness={0.6} flatShading />
        </mesh>
        <group position={[0, 0.6, 0.5]} scale={0.45}>
          <Car />
        </group>
      </group>

      {/* Simulator (front right): a cockpit on legs before a curved screen. */}
      <group position={[1.35, 0.1, 1.05]}>
        <Box p={[0, 0.55, 0]} s={[0.9, 0.3, 0.5]} c={scenePalette.bodywork} />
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
        <group position={[0.05, 0.6, 0]} scale={0.5}>
          <Figure p={[0, 0, 0]} />
        </group>
      </group>
    </group>
  );
}

/**
 * The organisations around a team, as a small cluster of unmarked
 * buildings: the Sanctioning Body's headquarters in the middle, a power unit
 * maker's works, a tyre store, fuel tanks and a data centre with a mast.
 */
function Ecosystem() {
  const { structure, structureLight, carbon } = scenePalette;
  return (
    <group>
      <Box p={[0, 0.05, 0]} s={[5, 0.1, 4]} c={structureLight} />

      {/* Sanctioning Body: a tall, stepped headquarters. */}
      <Box p={[0, 0.9, -0.6]} s={[1.4, 1.6, 1]} c={structure} />
      <Box p={[0, 1.9, -0.6]} s={[1, 0.4, 0.7]} c={structure} />
      <Screen p={[0, 1.1, -0.08]} s={[0.9, 0.3, 0.04]} />

      {/* Power unit maker: a long works hall with roof lights. */}
      <group position={[-1.6, 0.1, -1.1]}>
        <Box p={[0, 0.45, 0]} s={[1.5, 0.9, 1.2]} c={carbon} />
        {[-0.45, 0, 0.45].map((x) => (
          <Box
            key={x}
            p={[x, 0.98, 0]}
            s={[0.3, 0.16, 1.1]}
            c={structureLight}
          />
        ))}
      </group>

      {/* Tyre supplier: stacks of tyres by a store. */}
      <group position={[-1.6, 0.1, 0.9]}>
        <Box p={[-0.2, 0.35, -0.3]} s={[1, 0.7, 0.6]} c={structure} />
        {[0.1, 0.75].map((x) => (
          <group key={x} position={[x, 0, 0.35]}>
            <Tyre p={[0, 0.15, 0]} />
            <Tyre p={[0, 0.43, 0]} />
          </group>
        ))}
      </group>

      {/* Fuel supplier: two upright tanks. */}
      {[1.3, 1.95].map((x) => (
        <mesh key={x} position={[x, 0.55, -1.1]}>
          <cylinderGeometry args={[0.3, 0.3, 0.9, 10]} />
          <meshStandardMaterial color={structure} roughness={0.6} flatShading />
        </mesh>
      ))}

      {/* Timing, data and software: a server hall and a mast. */}
      <group position={[1.5, 0.1, 0.9]}>
        <Box p={[0, 0.35, 0]} s={[1.2, 0.7, 0.9]} c={carbon} />
        {[-0.3, 0, 0.3].map((x) => (
          <Screen key={x} p={[x, 0.4, 0.46]} s={[0.18, 0.45, 0.02]} />
        ))}
        <Box p={[0.75, 1, -0.2]} s={[0.08, 2, 0.08]} c={structureLight} />
        <Box p={[0.75, 1.9, -0.2]} s={[0.5, 0.06, 0.06]} c={structureLight} />
      </group>

      <Figure p={[0.4, 0.1, 1.2]} />
      <Figure p={[-0.4, 0.1, 0.6]} />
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
  "pit-wall": PitWall,
  "remote-operations": RemoteOperations,
  factory: Factory,
  ecosystem: Ecosystem,
};

/** The diorama prop for a Location, by its catalogue ID. */
export function LocationProp({ locationId }: { locationId: string }) {
  const Prop = props[localName(locationId)] ?? Placeholder;
  return <Prop />;
}
