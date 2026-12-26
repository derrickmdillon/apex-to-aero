import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { useLayoutEffect, useMemo, useRef } from "react";
import { Vector3 } from "three";
import {
  createMaterials,
  type CarMaterials,
} from "./car-explorer/scene/materials.ts";
import { buildReferenceCar } from "./car-explorer/scene/referenceCar.ts";
import {
  landingModelsOf,
  shadowOf,
} from "./car-explorer/scene/referenceCars.ts";
import { referenceCarsIn, type CarKey } from "./car-explorer/seriesWithCars.ts";
import { catalogue } from "./catalogue/index.ts";
import {
  contactShadow,
  FLOOR_COLOR,
  SHADOW_SIZE,
} from "./car-explorer/scene/studio.ts";
import { scenePalette } from "./scenePalette.ts";

/** Calls `onFirstFrame` once, when the demand-rendered landing view is drawn. */
function FirstFrame({ onFirstFrame }: { onFirstFrame: () => void }) {
  const drawn = useRef(false);
  useFrame(() => {
    if (drawn.current) return;
    drawn.current = true;
    onFirstFrame();
  });
  return null;
}

/**
 * The Car Explorer's materials, with the clear screen drawn in one pass. It
 * looks the same from where the hero stands, and saves compiling a shader,
 * which would hold up the first draw.
 */
function createHomeMaterials(): CarMaterials {
  const materials = createMaterials();
  materials.clear.forceSinglePass = true;
  return materials;
}

/** One Reference Car: its exterior Assemblies and contact shadow. */
function HomeCar({ car }: { car: CarKey }) {
  const materials = useMemo(() => createHomeMaterials(), []);
  const model = useMemo(
    () => buildReferenceCar(landingModelsOf(car), materials),
    [car, materials]
  );
  const shadow = useMemo(() => contactShadow(shadowOf(car)), [car]);

  return (
    <group>
      <primitive object={model.root} />
      <mesh rotation-x={-Math.PI / 2} position-y={0.004}>
        <planeGeometry args={[SHADOW_SIZE.length, SHADOW_SIZE.width]} />
        <meshBasicMaterial
          map={shadow}
          transparent
          depthWrite={false}
          toneMapped={false}
        />
      </mesh>
    </group>
  );
}

/**
 * The Reference Cars the landing hero shows, in catalogue order: every one
 * with exterior Assemblies chosen for the hero.
 */
const homeCars = referenceCarsIn(catalogue).filter(
  (car) => landingModelsOf(car).length > 0
);

/** Every hero car, at its place for the stage's shape. */
function HomeCars() {
  const { placeOf } = useThree((state) => viewFor(state.size));
  return (
    <group rotation-y={-0.44}>
      {homeCars.map((car, i) => {
        const { x, z } = placeOf(i, homeCars.length);
        return (
          <group key={`${car.series}/${car.class}`} position={[x, 0, z]}>
            <HomeCar car={car} />
          </group>
        );
      })}
    </group>
  );
}

/** The studio floor: a near-black disc the cars' shadows sit on. */
function HomeFloor() {
  return (
    <mesh rotation-x={-Math.PI / 2} position-y={0.001}>
      <circleGeometry args={[24, 64]} />
      <meshStandardMaterial color={FLOOR_COLOR} roughness={0.76} />
    </mesh>
  );
}

/** Where a car stands on the floor, in metres: `x` forwards, `z` across. */
interface Place {
  readonly x: number;
  readonly z: number;
}

/**
 * One line across the stage, centred on the origin: the first car nearest
 * the camera and the rest staggered back, like a grid.
 */
function inOneLine(index: number, count: number): Place {
  const fromMiddle = (count - 1) / 2 - index;
  return { x: fromMiddle * 1.4, z: fromMiddle * 3.1 };
}

/** Rows of two, one behind the other, centred on the origin. */
function inPairs(index: number, count: number): Place {
  const row = Math.floor(index / 2);
  const lastRow = Math.ceil(count / 2) - 1;
  const across = index % 2 === 0 ? 1 : -1;
  return {
    x: (lastRow / 2 - row) * 7 + across * 0.7,
    z: across * 2,
  };
}

/**
 * How a stage shows the cars: where each stands, where the camera looks from
 * and at, the narrowest stage shape that fits without pulling back, and how
 * far right of centre (`shift`, a share of the stage's width) and how far up
 * (`lift`, a share of its height) the cars are moved to clear the hero copy.
 */
interface View {
  readonly placeOf: (index: number, count: number) => Place;
  readonly position: Vector3;
  readonly target: Vector3;
  readonly aspect: number;
  readonly shift: number;
  readonly lift: number;
}

/** With the hero copy over the stage: one line, right of centre. */
const BESIDE_COPY: View = {
  placeOf: inOneLine,
  position: new Vector3(10.2, 4.0, 11.0),
  target: new Vector3(0, 0.6, 0),
  aspect: 3.1,
  shift: 0.26,
  lift: 0,
};

/**
 * With the hero copy under an upright phone's stage: in pairs, because that
 * stage is about as tall as it is wide. Four in one line are tiny there.
 */
const ABOVE_COPY: View = {
  placeOf: inPairs,
  position: new Vector3(13.2, 9.2, 11.5),
  target: new Vector3(0, 0, 0),
  aspect: 0.99,
  shift: -0.05,
  lift: 0,
};

/** With the hero copy under a wide, low stage (a phone on its side). */
const ABOVE_COPY_WIDE: View = { ...BESIDE_COPY, shift: 0 };

/**
 * With the hero copy over an upright tablet's stage: in pairs too, moved up
 * to clear the copy. A line would need the camera so far back that the cars
 * were tiny.
 */
const ABOVE_OVERLAID_COPY: View = {
  ...ABOVE_COPY,
  position: new Vector3(17.4, 12.1, 15.2),
  aspect: 0.95,
  shift: 0,
  lift: 0.15,
};

/** The stage width below which the hero copy moves under the stage. */
const COPY_UNDER_STAGE_BELOW = 768;

/** The view for a stage of this size, in pixels. */
function viewFor({ width, height }: { width: number; height: number }): View {
  if (width >= COPY_UNDER_STAGE_BELOW) {
    return width > 1.2 * height ? BESIDE_COPY : ABOVE_OVERLAID_COPY;
  }
  return width > 2 * height ? ABOVE_COPY_WIDE : ABOVE_COPY;
}

/**
 * Frames the cars for the stage's shape: right of centre where the hero copy
 * overlays the stage, centred where it sits underneath, and pulled back on a
 * stage narrower than the view was set for, so every car always fits.
 */
function Framing() {
  const camera = useThree((state) => state.camera);
  const width = useThree((state) => state.size.width);
  const height = useThree((state) => state.size.height);
  const invalidate = useThree((state) => state.invalidate);

  useLayoutEffect(() => {
    const view = viewFor({ width, height });
    const pullBack = Math.max(1, view.aspect / (width / height));
    camera.position
      .copy(view.position)
      .sub(view.target)
      .multiplyScalar(pullBack)
      .add(view.target);
    camera.lookAt(view.target);
    // Moving the view window left and down moves the cars right and up.
    camera.setViewOffset(
      width,
      height,
      -view.shift * width,
      view.lift * height,
      width,
      height
    );
    camera.updateProjectionMatrix();
    invalidate();
  }, [width, height, camera, invalidate]);

  return null;
}

/**
 * A studio-lite landing scene: the F1, IndyCar, NASCAR Cup Series and WEC
 * Hypercar Reference Cars together, with refined materials and geometry but a
 * static 1x render with no shadow map, reflection or post-processing.
 */
export default function PreviewScene({
  onFirstFrame,
}: {
  onFirstFrame: () => void;
}) {
  return (
    <Canvas
      dpr={1}
      frameloop="demand"
      camera={{ position: [10.2, 4.0, 11.0], fov: 32, near: 1, far: 100 }}
    >
      <color attach="background" args={[scenePalette.background]} />
      <hemisphereLight
        args={[scenePalette.keyLight, scenePalette.background, 1.15]}
      />
      <directionalLight
        position={[3, 8, 5]}
        intensity={2.1}
        color={scenePalette.keyLight}
      />
      <directionalLight
        position={[-6, 2, -5]}
        intensity={1.25}
        color={scenePalette.rimLight}
      />
      <Framing />
      <HomeFloor />
      <HomeCars />
      <FirstFrame onFirstFrame={onFirstFrame} />
    </Canvas>
  );
}
