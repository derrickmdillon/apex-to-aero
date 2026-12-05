import { Canvas, useFrame } from "@react-three/fiber";
import { useRef, useState } from "react";
import { Vector3, type Mesh } from "three";
import { scenePalette } from "../../scenePalette.ts";
import { boardView, locationView, placeOf, type Vec3 } from "./board.ts";
import { LocationProp } from "./LocationProp.tsx";

/** How quickly the camera closes on its goal, per second (DESIGN.md). */
const CAMERA_DAMPING = 1.8;

/** Eases the camera towards a view with exponential damping: never a cut. */
function CameraFlight({
  position,
  target,
  onFirstFrame,
}: {
  position: Vec3;
  target: Vec3;
  onFirstFrame: () => void;
}) {
  const look = useRef(new Vector3(...boardView.target));
  const drawn = useRef(false);
  useFrame(({ camera }, delta) => {
    const t = 1 - Math.exp(-CAMERA_DAMPING * delta);
    camera.position.lerp(new Vector3(...position), t);
    look.current.lerp(new Vector3(...target), t);
    camera.lookAt(look.current);
    if (!drawn.current) {
      drawn.current = true;
      onFirstFrame();
    }
  });
  return null;
}

function Lights() {
  return (
    <>
      <color attach="background" args={[scenePalette.background]} />
      <ambientLight intensity={0.25} />
      <directionalLight
        position={[6, 10, 8]}
        intensity={1.6}
        color={scenePalette.keyLight}
      />
      <directionalLight
        position={[-8, 1.5, -8]}
        intensity={0.9}
        color={scenePalette.rimLight}
      />
    </>
  );
}

/** The board slab, the track, the pit lane and the row of garages. */
function Paddock() {
  const { board, carbon, structure, structureLight } = scenePalette;
  const slab = (p: Vec3, s: Vec3, c: string) => (
    <mesh position={p}>
      <boxGeometry args={s} />
      <meshStandardMaterial color={c} roughness={0.8} flatShading />
    </mesh>
  );
  return (
    <group>
      {slab([0, -0.3, -1], [32, 0.6, 22], board)}
      {slab([0, 0.02, 7], [32, 0.04, 3], carbon)}
      {slab([0, 0.02, 3], [26, 0.04, 1.6], structure)}
      {slab([0, 0.25, 5.25], [26, 0.5, 0.12], structureLight)}
      {[-11.5, -2.5].map((x) => (
        <group key={x}>
          {slab([x, 0.02, -0.5], [4.4, 0.04, 3.2], structure)}
        </group>
      ))}
    </group>
  );
}

/** The spinning accent marker over the Learner's current Location. */
function YouAreHere({ place }: { place: Vec3 }) {
  const marker = useRef<Mesh>(null);
  useFrame((_, delta) => {
    if (marker.current) marker.current.rotation.y += delta * 1.5;
  });
  return (
    <mesh ref={marker} position={[place[0], place[1] + 3.2, place[2]]}>
      <octahedronGeometry args={[0.35, 0]} />
      <meshStandardMaterial
        color={scenePalette.accent}
        emissive={scenePalette.accent}
        emissiveIntensity={0.4}
        flatShading
      />
    </mesh>
  );
}

/**
 * The Journey world: every Location on one tabletop board, with the camera
 * flying in to the current Location, or out to the whole board.
 */
export default function Diorama({
  locations,
  current,
  zoomedOut,
  onFirstFrame,
  onPick,
}: {
  /** Location IDs in Journey order; each gets its prop on the board. */
  locations: readonly string[];
  /** The Location the Learner is at, or `null` before the first one. */
  current: string | null;
  /** Show the whole board instead of flying in to `current`. */
  zoomedOut: boolean;
  onFirstFrame: () => void;
  /** Called with a Location clicked on the board, or `null` when props don't open on a click. */
  onPick: ((locationId: string) => void) | null;
}) {
  const [pointing, setPointing] = useState<string | null>(null);
  const index = current === null ? -1 : locations.indexOf(current);
  const place = current === null ? null : placeOf(current, index);
  const view = place === null || zoomedOut ? boardView : locationView(place);

  return (
    <Canvas
      camera={{ position: [...boardView.position], fov: 40 }}
      style={{
        cursor: onPick !== null && pointing !== null ? "pointer" : "auto",
      }}
    >
      <Lights />
      <CameraFlight
        position={view.position}
        target={view.target}
        onFirstFrame={onFirstFrame}
      />
      <Paddock />
      {locations.map((id, i) => (
        <group
          key={id}
          position={placeOf(id, i)}
          onClick={(event) => {
            if (onPick === null) return;
            event.stopPropagation();
            onPick(id);
          }}
          onPointerOver={(event) => {
            event.stopPropagation();
            setPointing(id);
          }}
          onPointerOut={() => setPointing((was) => (was === id ? null : was))}
        >
          <LocationProp locationId={id} />
        </group>
      ))}
      {place === null ? null : <YouAreHere place={place} />}
    </Canvas>
  );
}
