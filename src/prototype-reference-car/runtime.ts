// PROTOTYPE: imperative three.js set-up the scene components call into.
import {
  ACESFilmicToneMapping,
  BufferGeometry,
  CircleGeometry,
  Fog,
  GridHelper,
  HalfFloatType,
  Mesh,
  PMREMGenerator,
  SRGBColorSpace,
  Vector2,
  WebGLRenderTarget,
  type Camera,
  type Object3D,
  type Scene,
  type WebGLRenderer,
} from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";
import { Reflector } from "three/examples/jsm/objects/Reflector.js";
import { EffectComposer } from "three/examples/jsm/postprocessing/EffectComposer.js";
import { GTAOPass } from "three/examples/jsm/postprocessing/GTAOPass.js";
import { OutputPass } from "three/examples/jsm/postprocessing/OutputPass.js";
import { RenderPass } from "three/examples/jsm/postprocessing/RenderPass.js";
import type { ReferenceCar } from "./car.ts";
import { TYRE_RADIUS } from "./running.ts";
import { studioEnvironmentScene } from "./studio.ts";
import { views, type ViewKey } from "./views.ts";

/** Wheel speed in rad/s: slow, like the three.js car example. */
export const WHEEL_SPEED = 1.6;
const GRID_CELL = 0.5;

/** ACES Filmic tone mapping and sRGB output. */
export function configureRenderer(gl: WebGLRenderer) {
  gl.toneMapping = ACESFilmicToneMapping;
  gl.toneMappingExposure = 0.95;
  gl.outputColorSpace = SRGBColorSpace;
}

/** Softbox studio reflections, and black fog over the floor. */
export function installEnvironment(gl: WebGLRenderer, scene: Scene) {
  const pmrem = new PMREMGenerator(gl);
  const studio = studioEnvironmentScene();
  const env = pmrem.fromScene(studio, 0.02).texture;
  disposeTree(studio);
  scene.environment = env;
  scene.environmentIntensity = 1;
  scene.fog = new Fog("#000000", 9, 24);
  return () => {
    scene.environment = null;
    scene.fog = null;
    env.dispose();
    pmrem.dispose();
  };
}

/** Orbit controls with damping, a floor limit and auto-rotate until touched. */
export function createControls(
  camera: Camera,
  element: HTMLElement,
  view: ViewKey | null
): OrbitControls {
  const { position, target } = views[view ?? "orbit"];
  camera.position.set(...position);
  const controls = new OrbitControls(camera, element);
  controls.target.set(...target);
  controls.enableDamping = true;
  controls.dampingFactor = 0.06;
  controls.enablePan = false;
  controls.minDistance = 2.2;
  controls.maxDistance = 13;
  controls.maxPolarAngle = (84 * Math.PI) / 180;
  controls.autoRotate = view === null;
  controls.autoRotateSpeed = 0.6;
  controls.addEventListener("start", () => {
    controls.autoRotate = false;
  });
  controls.update();
  return controls;
}

/** Turns the wheels for one frame. */
export function spinWheels(car: ReferenceCar, delta: number) {
  for (const s of car.spinners) s.rotation.z -= delta * WHEEL_SPEED;
}

/** A faint floor grid. */
export function createGrid(): GridHelper {
  const g = new GridHelper(40, 40 / GRID_CELL, "#262626", "#1a1a1a");
  g.material.transparent = true;
  g.material.opacity = 0.35;
  g.material.depthWrite = false;
  g.position.y = 0.002;
  return g;
}

/** Scrolls the grid backwards at the speed the wheels roll. */
export function scrollGrid(grid: GridHelper, elapsed: number) {
  const travelled = elapsed * WHEEL_SPEED * TYRE_RADIUS;
  grid.position.x = -(travelled % GRID_CELL);
}

/**
 * Render pipeline: scene into a multisampled HDR target, ground-truth
 * ambient occlusion (GTAO), then tone mapping and sRGB in the output pass.
 */
export function createComposer(
  gl: WebGLRenderer,
  scene: Scene,
  camera: Camera
): EffectComposer {
  const size = gl.getDrawingBufferSize(new Vector2());
  const target = new WebGLRenderTarget(size.x, size.y, {
    type: HalfFloatType,
    samples: 4,
  });
  const composer = new EffectComposer(gl, target);
  composer.addPass(new RenderPass(scene, camera));
  const ao = new GTAOPass(scene, camera, size.x, size.y);
  ao.updateGtaoMaterial({
    radius: 0.3,
    distanceExponent: 1.5,
    thickness: 1,
    scale: 1,
    samples: 16,
  });
  ao.blendIntensity = 0.85;
  composer.addPass(ao);
  composer.addPass(new OutputPass());
  return composer;
}

/** Keeps the composer matched to the canvas. */
export function resizeComposer(
  composer: EffectComposer,
  gl: WebGLRenderer,
  width: number,
  height: number
) {
  composer.setPixelRatio(gl.getPixelRatio());
  composer.setSize(width, height);
}

/** A faint planar reflection, seen through the semi-transparent floor. */
export function createMirror(): Reflector {
  const mirror = new Reflector(new CircleGeometry(24, 96), {
    textureWidth: 1024,
    textureHeight: 1024,
    color: 0x9a9a9a,
  });
  mirror.rotateX(-Math.PI / 2);
  return mirror;
}

/** Frees the geometry under a scene-graph node. */
export function disposeTree(root: Object3D) {
  root.traverse((o) => {
    if (!(o instanceof Mesh)) return;
    const geometry: unknown = o.geometry;
    if (geometry instanceof BufferGeometry) geometry.dispose();
  });
}
