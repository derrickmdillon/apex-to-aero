// Studio pieces built in code (no downloaded assets).
import {
  BackSide,
  CanvasTexture,
  Color,
  DoubleSide,
  Float32BufferAttribute,
  Mesh,
  MeshBasicMaterial,
  PlaneGeometry,
  Scene,
  SphereGeometry,
  type Texture,
} from "three";

/** The near-black studio floor the car stands on. */
export const FLOOR_COLOR = "#080808";

/** Size in metres of the plane the contact shadow texture covers. */
export const SHADOW_SIZE = { length: 6.6, width: 2.8 } as const;

/**
 * A soft contact shadow painted into a canvas: a blurred footprint of the
 * body plus darker pools under each tyre. Car x maps to canvas x.
 */
export function contactShadow(): Texture {
  const ppm = 80;
  const w = Math.round(SHADOW_SIZE.length * ppm);
  const h = Math.round(SHADOW_SIZE.width * ppm);
  const canvas = document.createElement("canvas");
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext("2d");
  if (ctx) {
    const px = (x: number) => w / 2 + x * ppm;
    const pz = (z: number) => h / 2 + z * ppm;
    ctx.filter = `blur(${Math.round(0.16 * ppm)}px)`;
    ctx.fillStyle = "rgba(0,0,0,0.7)";
    ctx.beginPath();
    ctx.ellipse(px(-0.3), pz(0), 1.85 * ppm, 0.7 * ppm, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "rgba(0,0,0,0.4)";
    ctx.fillRect(px(2.2), pz(-0.95), 0.75 * ppm, 1.9 * ppm);
    ctx.filter = `blur(${Math.round(0.05 * ppm)}px)`;
    ctx.fillStyle = "rgba(0,0,0,0.95)";
    for (const [x, z, tw] of [
      [1.8, 0.85, 0.3],
      [1.8, -0.85, 0.3],
      [-1.8, 0.81, 0.38],
      [-1.8, -0.81, 0.38],
    ] as const) {
      ctx.beginPath();
      ctx.ellipse(px(x), pz(z), 0.28 * ppm, (tw / 2) * ppm, 0, 0, Math.PI * 2);
      ctx.fill();
    }
  }
  return new CanvasTexture(canvas);
}

function softbox(
  width: number,
  height: number,
  intensity: number,
  position: [number, number, number]
): Mesh {
  const panel = new Mesh(
    new PlaneGeometry(width, height),
    new MeshBasicMaterial({
      color: new Color(1, 1, 1).multiplyScalar(intensity),
      side: DoubleSide,
    })
  );
  panel.position.set(...position);
  panel.lookAt(0, 0, 0);
  return panel;
}

function gradedDome(): Mesh {
  const dome = new SphereGeometry(30, 48, 24);
  const colors: number[] = [];
  const position = dome.getAttribute("position");
  for (let i = 0; i < position.count; i++) {
    const up = position.getY(i) / 30;
    const v = up > 0 ? 0.03 + 0.06 * up : 0.01;
    colors.push(v, v, v);
  }
  dome.setAttribute("color", new Float32BufferAttribute(colors, 3));
  return new Mesh(
    dome,
    new MeshBasicMaterial({ vertexColors: true, side: BackSide })
  );
}

/**
 * A dark photo studio for reflections, built like three's RoomEnvironment:
 * a dim graded dome plus bright softboxes, rendered once through PMREM.
 * Long strips either side draw clean highlight lines along the bodywork.
 */
export function studioEnvironmentScene(): Scene {
  const scene = new Scene();
  scene.add(
    gradedDome(),
    softbox(10, 3, 6, [0.5, 12, 0]),
    softbox(14, 1.6, 9, [0, 4.5, 11]),
    softbox(14, 1.2, 6, [0, 4.5, -11]),
    softbox(3.5, 2.5, 3.5, [12, 3.5, 4]),
    softbox(6, 3, 5, [-12, 3.5, -4]),
    softbox(6, 1.2, 1.6, [-6, 2.5, 9])
  );
  return scene;
}
