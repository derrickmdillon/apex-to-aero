import { Canvas, useFrame, useThree } from "@react-three/fiber";
import {
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type RefObject,
} from "react";
import { Vector3, type Mesh } from "three";
import type { BoardLayout } from "../../catalogue/index.ts";
import { scenePalette } from "../../scenePalette.ts";
import {
  boardView,
  locationView,
  markerHeightOf,
  placeOf,
  type Vec3,
} from "./board.ts";
import { Infield } from "./Infield.tsx";
import { LocationProp } from "./LocationProp.tsx";
import { Oval } from "./Oval.tsx";
import { StillBlocks } from "./StillBlocks.tsx";

/** How quickly the camera closes on its goal, per second (DESIGN.md). */
const CAMERA_DAMPING = 1.8;
/** Closer than this (in scene units), the flying camera snaps home. */
const SETTLED = 1e-3;
/**
 * The longest step one frame animates. The board draws only while something
 * moves on screen, so the first frame after a pause would otherwise jump;
 * long enough that a slow device's frames still animate at full speed.
 */
const MAX_STEP_S = 1 / 4;
/** The stage width below which the Journey is laid out for phones. */
const PHONE_BELOW = 768;
/**
 * On a phone, how far up (in pixels) the board is framed, so what the camera
 * looks at clears the zoom control over the bottom of the stage.
 */
const ZOOM_CONTROL_CLEARANCE_PX = 36;

/**
 * Whether the board's canvas is on screen. On a phone the Learner scrolls
 * the panel under the stage, and nothing needs drawing while it's away.
 */
function useOnScreen(): RefObject<boolean> {
  const element = useThree((s) => s.gl.domElement);
  const invalidate = useThree((s) => s.invalidate);
  const onScreen = useRef(true);
  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      onScreen.current = entry?.isIntersecting ?? true;
      if (onScreen.current) invalidate();
    });
    observer.observe(element);
    return () => observer.disconnect();
  }, [element, invalidate]);
  return onScreen;
}

/** On a phone, frames the board a little higher, clear of the zoom control. */
function ClearOfZoomControl() {
  const camera = useThree((s) => s.camera);
  const width = useThree((s) => s.size.width);
  const height = useThree((s) => s.size.height);
  const invalidate = useThree((s) => s.invalidate);
  useLayoutEffect(() => {
    if (width < PHONE_BELOW) {
      camera.setViewOffset(
        width,
        height,
        0,
        ZOOM_CONTROL_CLEARANCE_PX,
        width,
        height
      );
    } else {
      camera.clearViewOffset();
    }
    invalidate();
  }, [camera, width, height, invalidate]);
  return null;
}

/** Eases the camera towards a view with exponential damping: never a cut. */
function CameraFlight({
  position,
  target,
  start,
  onFirstFrame,
  onArrive,
}: {
  position: Vec3;
  target: Vec3;
  /** Where the camera looks before its first flight. */
  start: Vec3;
  onFirstFrame: () => void;
  onArrive: () => void;
}) {
  const look = useRef(new Vector3(...start));
  const drawn = useRef(false);
  const onScreen = useOnScreen();
  const invalidate = useThree((s) => s.invalidate);
  const [px, py, pz] = position;
  const [tx, ty, tz] = target;
  const flying = useRef(false);
  // A new goal starts a flight.
  useEffect(() => {
    flying.current = true;
    invalidate();
  }, [px, py, pz, tx, ty, tz, invalidate]);
  useFrame(({ camera }, delta) => {
    const goal = new Vector3(px, py, pz);
    const goalLook = new Vector3(tx, ty, tz);
    const t = 1 - Math.exp(-CAMERA_DAMPING * Math.min(delta, MAX_STEP_S));
    camera.position.lerp(goal, t);
    look.current.lerp(goalLook, t);
    const settled =
      camera.position.distanceTo(goal) < SETTLED &&
      look.current.distanceTo(goalLook) < SETTLED;
    if (settled) {
      camera.position.copy(goal);
      look.current.copy(goalLook);
      if (flying.current) {
        flying.current = false;
        onArrive();
      }
    } else if (onScreen.current) {
      invalidate();
    }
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

/** The paddock board: the slab, the track, the pit lane and the row of garages. */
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

/** The ground a Series' board is built on, with its infield on an oval. */
function Ground({ board }: { board: BoardLayout }) {
  switch (board.shape) {
    case "paddock":
      return <Paddock />;
    case "oval":
      return (
        <>
          <Oval />
          <Infield series={board.series} />
        </>
      );
  }
}

/** The spinning accent marker over the Learner's current Location. */
function YouAreHere({ place, height }: { place: Vec3; height: number }) {
  const marker = useRef<Mesh>(null);
  const onScreen = useOnScreen();
  const invalidate = useThree((s) => s.invalidate);
  useFrame((_, delta) => {
    if (marker.current) {
      marker.current.rotation.y += Math.min(delta, MAX_STEP_S) * 1.5;
    }
    if (onScreen.current) invalidate();
  });
  return (
    <mesh ref={marker} position={[place[0], place[1] + height, place[2]]}>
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
 * The Journey world: every Location on its Series' tabletop board, with the
 * camera flying in to the current Location, or out to the whole board.
 */
export default function Diorama({
  board,
  locations,
  current,
  zoomedOut,
  onFirstFrame,
  onArrive,
  onPick,
}: {
  /** The Series' board: its shape and where each Location stands. */
  board: BoardLayout;
  /** Location IDs in Journey order; each gets its prop on the board. */
  locations: readonly string[];
  /** The Location the Learner is at, or `null` before the first one. */
  current: string | null;
  /** Show the whole board instead of flying in to `current`. */
  zoomedOut: boolean;
  onFirstFrame: () => void;
  /** Called when the camera reaches the view it was sent to. */
  onArrive: () => void;
  /** Called with a Location clicked on the board, or `null` when props don't open on a click. */
  onPick: ((locationId: string) => void) | null;
}) {
  const [pointing, setPointing] = useState<string | null>(null);
  const whole = boardView(board.shape);
  const place = current === null ? null : placeOf(board, current);
  const view = place === null || zoomedOut ? whole : locationView(place);

  return (
    <Canvas
      // Draws only while something moves on screen (DESIGN.md: Performance).
      frameloop="demand"
      camera={{ position: [...whole.position], fov: 40 }}
      style={{
        cursor: onPick !== null && pointing !== null ? "pointer" : "auto",
      }}
    >
      <Lights />
      <ClearOfZoomControl />
      <CameraFlight
        position={view.position}
        target={view.target}
        start={whole.target}
        onFirstFrame={onFirstFrame}
        onArrive={onArrive}
      />
      <StillBlocks>
        <Ground board={board} />
        {locations.map((id) => (
          <group
            key={id}
            position={placeOf(board, id)}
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
      </StillBlocks>
      {place === null || current === null ? null : (
        <YouAreHere place={place} height={markerHeightOf(current)} />
      )}
    </Canvas>
  );
}
