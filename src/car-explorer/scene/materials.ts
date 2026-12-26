// Physically based materials for the Reference Car (DESIGN.md, studio style).
import {
  CanvasTexture,
  Color,
  DoubleSide,
  MeshPhysicalMaterial,
  MeshStandardMaterial,
  RepeatWrapping,
  SRGBColorSpace,
  type Texture,
} from "three";
import { scenePalette } from "../../scenePalette.ts";

/** Studio finishes, tuned by eye under the code-built softbox studio. */
const finish = {
  /** Neutral off-white paint: never a team colour. */
  paint: "#e8e6e1",
  weaveDark: "#232427",
  weaveWarp: "#46494e",
  weaveWeft: "#35373a",
  carbonMatte: "#17181a",
  tyre: "#121212",
  tyreSheen: "#3a3a3a",
  rim: "#2a2b2e",
  metal: "#b8bbbf",
  mirror: "#ffffff",
  glass: "#262d36",
  clear: "#a9c4dc",
  void: "#050505",
  duct: "#1c1d1f",
  marking: "#8e8e8e",
  seam: "#0b0b0c",
} as const;

/**
 * The name of the material for openings (an inlet, a wheel arch): a hole,
 * not a surface, so it stays dark when its part is highlighted.
 */
export const HOLE_MATERIAL = "hole";

/**
 * The name of the see-through material of a clear screen, and how opaque it
 * is on an assembled car. Fading the car fades it from there.
 */
export const CLEAR_MATERIAL = "clear";
export const CLEAR_OPACITY = 0.2;

/** Every material the car uses, shared across meshes. */
export interface CarMaterials {
  paint: MeshPhysicalMaterial;
  /** Paint that darkens where the geometry's vertex colours say so. */
  paintShaded: MeshPhysicalMaterial;
  /** Paint for thin panels seen from both sides. */
  paintDoubleSided: MeshPhysicalMaterial;
  carbon: MeshPhysicalMaterial;
  carbonMatte: MeshStandardMaterial;
  tyre: MeshPhysicalMaterial;
  rim: MeshStandardMaterial;
  metal: MeshStandardMaterial;
  mirror: MeshStandardMaterial;
  /** Dark, glossy window glass. */
  glass: MeshStandardMaterial;
  /** A clear, faintly blue screen that shows what is behind it. */
  clear: MeshStandardMaterial;
  void: MeshStandardMaterial;
  /** The dark inside of an inlet or duct: lighter than void, so it has depth. */
  duct: MeshStandardMaterial;
  marking: MeshStandardMaterial;
  /** Panel lines and shut lines. */
  seam: MeshStandardMaterial;
  accent: MeshStandardMaterial;
}

/** A dark 2x2 twill weave, tiled at about 2 cm per repeat in metre UVs. */
function carbonWeave(): Texture {
  const size = 64;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d");
  if (ctx) {
    const tow = size / 4;
    for (let i = 0; i < 4; i++) {
      for (let j = 0; j < 4; j++) {
        const warp = (i + j) % 4 < 2;
        const g = warp
          ? ctx.createLinearGradient(i * tow, 0, (i + 1) * tow, 0)
          : ctx.createLinearGradient(0, j * tow, 0, (j + 1) * tow);
        g.addColorStop(0, finish.weaveDark);
        g.addColorStop(0.5, warp ? finish.weaveWarp : finish.weaveWeft);
        g.addColorStop(1, finish.weaveDark);
        ctx.fillStyle = g;
        ctx.fillRect(i * tow, j * tow, tow, tow);
      }
    }
  }
  const texture = new CanvasTexture(canvas);
  texture.wrapS = RepeatWrapping;
  texture.wrapT = RepeatWrapping;
  texture.repeat.set(1 / 0.02, 1 / 0.02);
  texture.colorSpace = SRGBColorSpace;
  texture.anisotropy = 8;
  return texture;
}

function standard(color: string, metalness: number, roughness: number) {
  return new MeshStandardMaterial({ color, metalness, roughness });
}

/** Creates the car's materials. */
export function createMaterials(): CarMaterials {
  const paint = new MeshPhysicalMaterial({
    color: finish.paint,
    metalness: 0,
    roughness: 0.32,
    clearcoat: 1,
    clearcoatRoughness: 0.04,
  });
  const hole = standard(finish.void, 0, 0.9);
  hole.name = HOLE_MATERIAL;
  const clear = standard(finish.clear, 0.1, 0.04);
  clear.name = CLEAR_MATERIAL;
  clear.side = DoubleSide;
  clear.transparent = true;
  clear.opacity = CLEAR_OPACITY;
  clear.depthWrite = false;
  const paintShaded = paint.clone();
  paintShaded.vertexColors = true;
  const paintDoubleSided = paint.clone();
  paintDoubleSided.side = DoubleSide;
  return {
    paint,
    paintShaded,
    paintDoubleSided,
    carbon: new MeshPhysicalMaterial({
      color: "#ffffff",
      map: carbonWeave(),
      metalness: 0.2,
      roughness: 0.42,
      clearcoat: 0.8,
      clearcoatRoughness: 0.12,
    }),
    carbonMatte: standard(finish.carbonMatte, 0.1, 0.6),
    tyre: new MeshPhysicalMaterial({
      color: finish.tyre,
      metalness: 0,
      roughness: 0.62,
      sheen: 0.3,
      sheenRoughness: 0.8,
      sheenColor: new Color(finish.tyreSheen),
    }),
    rim: standard(finish.rim, 1, 0.32),
    metal: standard(finish.metal, 1, 0.22),
    mirror: standard(finish.mirror, 1, 0.02),
    glass: standard(finish.glass, 0.1, 0.06),
    clear,
    void: hole,
    duct: standard(finish.duct, 0.2, 0.55),
    marking: standard(finish.marking, 0, 0.7),
    seam: standard(finish.seam, 0, 0.8),
    accent: standard(scenePalette.accent, 0, 0.45),
  };
}
