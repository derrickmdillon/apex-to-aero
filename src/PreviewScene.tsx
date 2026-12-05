import { Canvas, useFrame } from "@react-three/fiber";
import { useMemo, useRef } from "react";
import { createMaterials } from "./car-explorer/scene/materials.ts";
import { f1AssemblyModels } from "./car-explorer/scene/f1Car.ts";
import {
  buildReferenceCar,
  type AssemblyModel,
} from "./car-explorer/scene/referenceCar.ts";
import {
  contactShadow,
  FLOOR_COLOR,
  SHADOW_SIZE,
} from "./car-explorer/scene/studio.ts";
import { scenePalette } from "./scenePalette.ts";

/**
 * The exterior assemblies that make the landing car read as an F1 car. The
 * detailed systems remain in the Car Explorer, where a Learner can inspect
 * them, rather than spending homepage GPU and setup time on hidden geometry.
 */
const HOME_ASSEMBLY_IDS = new Set([
  "f1/survival-cell",
  "f1/halo",
  "f1/front-wing",
  "f1/floor",
  "f1/bodywork",
  "f1/mirrors",
  "f1/rear-wing",
  "f1/front-suspension",
  "f1/rear-suspension",
  "f1/steering",
  "f1/brakes",
  "f1/wheels-and-tyres",
]);

const homeModels: readonly AssemblyModel[] = f1AssemblyModels.filter((model) =>
  HOME_ASSEMBLY_IDS.has(model.id)
);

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

/** The light, static studio Reference Car used only on the landing page. */
function HomeCar() {
  const materials = useMemo(() => createMaterials(), []);
  const car = useMemo(
    () => buildReferenceCar(homeModels, materials),
    [materials]
  );

  return <primitive object={car.root} rotation-y={-0.44} />;
}

/** A soft, cheap floor contact shadow rather than a live shadow map. */
function HomeFloor() {
  const shadow = useMemo(() => contactShadow(), []);
  return (
    <group>
      <mesh rotation-x={-Math.PI / 2} position-y={0.001}>
        <circleGeometry args={[24, 64]} />
        <meshStandardMaterial color={FLOOR_COLOR} roughness={0.76} />
      </mesh>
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
 * A studio-lite landing scene: refined Reference Car materials and geometry,
 * but a static 1x render with no shadow map, reflection or post-processing.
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
      camera={{ position: [7.6, 2.5, 7.4], fov: 32, near: 0.1, far: 50 }}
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
      <group position={[0.9, 0, 0]} scale={0.94}>
        <HomeFloor />
        <HomeCar />
      </group>
      <FirstFrame onFirstFrame={onFirstFrame} />
    </Canvas>
  );
}
