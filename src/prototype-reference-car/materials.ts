// PROTOTYPE: physically based materials for the Reference Car.
import {
  CanvasTexture,
  Color,
  MeshPhysicalMaterial,
  MeshStandardMaterial,
  RepeatWrapping,
  SRGBColorSpace,
  type Texture,
} from "three";
import { scenePalette } from "../scenePalette.ts";

/** Neutral paint finishes the swatches offer. */
export const paints = {
  silver: {
    label: "Silver",
    color: "#c4c8cd",
    metalness: 0.55,
    roughness: 0.28,
  },
  pearl: {
    label: "Off-white",
    color: "#e8e6e1",
    metalness: 0.0,
    roughness: 0.32,
  },
  graphite: {
    label: "Graphite",
    color: "#55595f",
    metalness: 0.5,
    roughness: 0.36,
  },
} as const;

/** A paint key. */
export type PaintKey = keyof typeof paints;

/** The paint keys in swatch order. */
export const paintKeys: PaintKey[] = ["silver", "pearl", "graphite"];

/** Every material the car uses, shared across meshes. */
export interface CarMaterials {
  paint: MeshPhysicalMaterial;
  /** Paint that darkens where the geometry's vertex colours say so. */
  paintShaded: MeshPhysicalMaterial;
  carbon: MeshPhysicalMaterial;
  carbonMatte: MeshStandardMaterial;
  tyre: MeshPhysicalMaterial;
  rim: MeshStandardMaterial;
  metal: MeshStandardMaterial;
  mirror: MeshStandardMaterial;
  void: MeshStandardMaterial;
  marking: MeshStandardMaterial;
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
        g.addColorStop(0, "#232427");
        g.addColorStop(0.5, warp ? "#46494e" : "#35373a");
        g.addColorStop(1, "#232427");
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

/** Creates the car's materials. */
export function createMaterials(): CarMaterials {
  const paint = new MeshPhysicalMaterial({
    clearcoat: 1,
    clearcoatRoughness: 0.04,
  });
  const paintShaded = paint.clone();
  paintShaded.vertexColors = true;
  const weave = carbonWeave();
  const materials: CarMaterials = {
    paint,
    paintShaded,
    carbon: new MeshPhysicalMaterial({
      color: "#ffffff",
      map: weave,
      metalness: 0.2,
      roughness: 0.42,
      clearcoat: 0.8,
      clearcoatRoughness: 0.12,
    }),
    carbonMatte: new MeshStandardMaterial({
      color: "#17181a",
      metalness: 0.1,
      roughness: 0.6,
    }),
    tyre: new MeshPhysicalMaterial({
      color: "#121212",
      metalness: 0,
      roughness: 0.62,
      sheen: 0.3,
      sheenRoughness: 0.8,
      sheenColor: new Color("#3a3a3a"),
    }),
    rim: new MeshStandardMaterial({
      color: "#2a2b2e",
      metalness: 1,
      roughness: 0.32,
    }),
    metal: new MeshStandardMaterial({
      color: "#b8bbbf",
      metalness: 1,
      roughness: 0.22,
    }),
    mirror: new MeshStandardMaterial({
      color: "#ffffff",
      metalness: 1,
      roughness: 0.02,
    }),
    void: new MeshStandardMaterial({
      color: "#050505",
      metalness: 0,
      roughness: 0.9,
    }),
    marking: new MeshStandardMaterial({
      color: "#8e8e8e",
      metalness: 0,
      roughness: 0.7,
    }),
    accent: new MeshStandardMaterial({
      color: scenePalette.accent,
      metalness: 0,
      roughness: 0.45,
    }),
  };
  applyPaint(materials, "pearl");
  return materials;
}

/** Switches the bodywork to one of the neutral paints. */
export function applyPaint(materials: CarMaterials, key: PaintKey) {
  const p = paints[key];
  for (const m of [materials.paint, materials.paintShaded]) {
    m.color.set(p.color);
    m.metalness = p.metalness;
    m.roughness = p.roughness;
  }
}
