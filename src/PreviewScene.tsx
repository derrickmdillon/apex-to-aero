import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { useLayoutEffect, useMemo, useRef } from "react";
import { Vector3 } from "three";
import { createMaterials } from "./car-explorer/scene/materials.ts";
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

/** Metres between neighbouring cars' centre lines on the grid. */
const LANE = 3.4;
/** How far each car sits behind the one before it, like a staggered grid. */
const STAGGER = 1.4;

/** One Reference Car: its exterior Assemblies and contact shadow. */
function HomeCar({ car: key }: { car: CarKey }) {
  const materials = useMemo(() => createMaterials(), []);
  const car = useMemo(
    () => buildReferenceCar(landingModelsOf(key), materials),
    [key, materials]
  );
  const shadow = useMemo(() => contactShadow(shadowOf(key)), [key]);

  return (
    <group>
      <primitive object={car.root} />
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

/**
 * Every registered Reference Car side by side, the first nearest the camera
 * and the rest staggered back across the floor, centred on the origin.
 */
function HomeCars() {
  const middle = (homeCars.length - 1) / 2;
  return (
    <group rotation-y={-0.44}>
      {homeCars.map((car, i) => (
        <group
          key={`${car.series}/${car.class}`}
          position={[(middle - i) * STAGGER, 0, (i - middle) * -LANE]}
        >
          <HomeCar car={car} />
        </group>
      ))}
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

/**
 * A camera view: where it looks from and at, the narrowest stage shape it
 * fits without pulling back, and how far right of centre (as a share of the
 * stage width) the cars are moved to clear the hero copy.
 */
interface View {
  readonly position: Vector3;
  readonly target: Vector3;
  readonly aspect: number;
  readonly shift: number;
}

/** With the hero copy over the stage: the cars sit right of centre. */
const BESIDE_COPY: View = {
  position: new Vector3(10.2, 4.0, 11.0),
  target: new Vector3(0, 0.6, 0),
  aspect: 3.0,
  shift: 0.25,
};

/** With the hero copy under the stage (phones): the cars are centred. */
const ABOVE_COPY: View = {
  position: new Vector3(8.4, 3.8, 8.2),
  target: new Vector3(0, 0.8, 0),
  aspect: 1.4,
  shift: 0,
};

/** The stage width below which the hero copy moves under the stage. */
const COPY_UNDER_STAGE_BELOW = 768;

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
    const view = width < COPY_UNDER_STAGE_BELOW ? ABOVE_COPY : BESIDE_COPY;
    const pullBack = Math.max(1, view.aspect / (width / height));
    camera.position
      .copy(view.position)
      .sub(view.target)
      .multiplyScalar(pullBack)
      .add(view.target);
    camera.lookAt(view.target);
    // Moving the view window left moves the picture, and the cars, right.
    camera.setViewOffset(width, height, -view.shift * width, 0, width, height);
    camera.updateProjectionMatrix();
    invalidate();
  }, [width, height, camera, invalidate]);

  return null;
}

/**
 * A studio-lite landing scene: the F1, NASCAR Cup Series and WEC Hypercar
 * Reference Cars side by side, with refined materials and geometry but a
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
      camera={{ position: [10.2, 4.0, 11.0], fov: 32, near: 0.1, far: 50 }}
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
