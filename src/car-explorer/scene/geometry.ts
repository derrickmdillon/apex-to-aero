// Procedural geometry helpers for the Reference Car.
// Car axes: x forward, y up, z to the right. Units are metres.
import {
  BufferGeometry,
  CylinderGeometry,
  ExtrudeGeometry,
  Float32BufferAttribute,
  Matrix4,
  Shape,
  Vector2,
  Vector3,
  type Mesh,
} from "three";
import type { CarMaterials } from "./materials.ts";
import { part } from "./parts.ts";

/** A point in car space: x, y, z in metres. */
export type Point = readonly [number, number, number];

/** A closed cross-section loop, with an optional brightness per point. */
export interface Ring {
  points: Vector3[];
  shade?: number[];
}

/** Material group order in lofted geometry: skin, start cap, end cap. */
export const LOFT_GROUPS = { skin: 0, startCap: 1, endCap: 2 } as const;

interface VertexData {
  positions: number[];
  uvs: number[];
  colors: number[];
}

function centroid(points: Vector3[]): Vector3 {
  const c = new Vector3();
  for (const p of points) c.add(p);
  return c.divideScalar(Math.max(points.length, 1));
}

function pushRingVertices(ring: Ring, along: number, out: VertexData) {
  let around = 0;
  ring.points.forEach((p, j) => {
    const q = ring.points[j - 1];
    if (q) around += p.distanceTo(q);
    out.positions.push(p.x, p.y, p.z);
    out.uvs.push(around, along);
    const s = ring.shade?.[j] ?? 1;
    out.colors.push(s, s, s);
  });
}

function capTriangles(ring: Ring, out: VertexData): number[] {
  const base = out.positions.length / 3;
  const c = centroid(ring.points);
  out.positions.push(c.x, c.y, c.z);
  out.uvs.push(0, 0);
  out.colors.push(1, 1, 1);
  for (const p of ring.points) {
    out.positions.push(p.x, p.y, p.z);
    out.uvs.push(p.z - c.z, p.y - c.y);
    out.colors.push(1, 1, 1);
  }
  const n = ring.points.length;
  const tris: number[] = [];
  for (let k = 0; k < n; k++) {
    tris.push(base, base + 1 + k, base + 1 + ((k + 1) % n));
  }
  return tris;
}

function signedVolume(positions: number[], tris: number[]): number {
  const v = (i: number) =>
    new Vector3(
      positions[i * 3] ?? 0,
      positions[i * 3 + 1] ?? 0,
      positions[i * 3 + 2] ?? 0
    );
  let volume = 0;
  for (let t = 0; t + 2 < tris.length; t += 3) {
    const a = v(tris[t] ?? 0);
    const b = v(tris[t + 1] ?? 0);
    const c = v(tris[t + 2] ?? 0);
    volume += a.dot(b.cross(c)) / 6;
  }
  return volume;
}

function flipped(tris: number[]): number[] {
  const out = [...tris];
  for (let t = 0; t + 2 < out.length; t += 3) {
    const b = out[t + 1] ?? 0;
    out[t + 1] = out[t + 2] ?? 0;
    out[t + 2] = b;
  }
  return out;
}

/**
 * Skins a smooth surface through closed rings of equal length, with optional
 * flat caps. Winding is fixed automatically so normals face outwards.
 * UVs are in metres (around, along). Groups follow LOFT_GROUPS.
 */
export function loftRings(
  rings: Ring[],
  caps: { start: boolean; end: boolean }
): BufferGeometry {
  const n = rings[0]?.points.length ?? 0;
  const out: VertexData = { positions: [], uvs: [], colors: [] };
  let along = 0;
  rings.forEach((ring, i) => {
    const prev = rings[i - 1];
    if (prev) along += centroid(ring.points).distanceTo(centroid(prev.points));
    pushRingVertices(ring, along, out);
  });
  let skin: number[] = [];
  for (let i = 0; i < rings.length - 1; i++) {
    for (let j = 0; j < n; j++) {
      const a = i * n + j;
      const b = i * n + ((j + 1) % n);
      const c = (i + 1) * n + ((j + 1) % n);
      const d = (i + 1) * n + j;
      skin.push(a, b, c, a, c, d);
    }
  }
  const first = rings[0];
  const last = rings[rings.length - 1];
  let start = first ? flipped(capTriangles(first, out)) : [];
  let end = last ? capTriangles(last, out) : [];
  if (signedVolume(out.positions, [...skin, ...start, ...end]) < 0) {
    skin = flipped(skin);
    start = flipped(start);
    end = flipped(end);
  }
  return assemble(out, skin, caps.start ? start : [], caps.end ? end : []);
}

function assemble(
  out: VertexData,
  skin: number[],
  start: number[],
  end: number[]
): BufferGeometry {
  const geometry = new BufferGeometry();
  geometry.setAttribute(
    "position",
    new Float32BufferAttribute(out.positions, 3)
  );
  geometry.setAttribute("uv", new Float32BufferAttribute(out.uvs, 2));
  geometry.setAttribute("color", new Float32BufferAttribute(out.colors, 3));
  geometry.setIndex([...skin, ...start, ...end]);
  geometry.addGroup(0, skin.length, LOFT_GROUPS.skin);
  geometry.addGroup(skin.length, start.length, LOFT_GROUPS.startCap);
  geometry.addGroup(skin.length + start.length, end.length, LOFT_GROUPS.endCap);
  geometry.computeVertexNormals();
  return geometry;
}

// ---------------------------------------------------------------------------
// Interpolation

/** Monotone cubic (Fritsch–Carlson) interpolation: smooth, no overshoot. */
export function monotone(xs: number[], ys: number[]): (x: number) => number {
  const n = xs.length;
  const at = (a: number[], i: number) => a[i] ?? 0;
  const slopes: number[] = [];
  for (let i = 0; i < n - 1; i++) {
    slopes.push((at(ys, i + 1) - at(ys, i)) / (at(xs, i + 1) - at(xs, i)));
  }
  const tangents: number[] = [at(slopes, 0)];
  for (let i = 1; i < n - 1; i++) {
    const s0 = at(slopes, i - 1);
    const s1 = at(slopes, i);
    tangents.push(s0 * s1 <= 0 ? 0 : (2 * s0 * s1) / (s0 + s1));
  }
  tangents.push(at(slopes, n - 2));
  return (x: number) => {
    if (x <= at(xs, 0)) return at(ys, 0);
    if (x >= at(xs, n - 1)) return at(ys, n - 1);
    let i = 0;
    while (i < n - 2 && x > at(xs, i + 1)) i++;
    const h = at(xs, i + 1) - at(xs, i);
    const t = (x - at(xs, i)) / h;
    const t2 = t * t;
    const t3 = t2 * t;
    return (
      (2 * t3 - 3 * t2 + 1) * at(ys, i) +
      (t3 - 2 * t2 + t) * h * at(tangents, i) +
      (-2 * t3 + 3 * t2) * at(ys, i + 1) +
      (t3 - t2) * h * at(tangents, i + 1)
    );
  };
}

/** Hermite smoothstep between edge0 and edge1. */
export function smoothstep(edge0: number, edge1: number, x: number): number {
  const t = Math.min(Math.max((x - edge0) / (edge1 - edge0), 0), 1);
  return t * t * (3 - 2 * t);
}

// ---------------------------------------------------------------------------
// Superellipse body sections

/** A body cross-section: a superellipse with a flat-ish base and a dip. */
export interface Section {
  /** Half width. */
  hw: number;
  bottom: number;
  top: number;
  /** Height of the widest point. */
  mid: number;
  /** Lateral centre. */
  cz: number;
  nTop: number;
  nBottom: number;
  /** Depth of a cockpit-style opening pressed into the top. */
  dip: number;
  /** Half width of that opening. */
  dipW: number;
}

/** A section at a station along the car's length (x). */
export type Station = Section & { x: number };

/** Builds a station, defaulting the shape details. */
export function station(
  x: number,
  hw: number,
  bottom: number,
  top: number,
  extra: Partial<Section> = {}
): Station {
  return {
    x,
    hw,
    bottom,
    top,
    mid: bottom + 0.42 * (top - bottom),
    cz: 0,
    nTop: 2.6,
    nBottom: 4,
    dip: 0,
    dipW: 0.2,
    ...extra,
  };
}

const sectionKeys = [
  "hw",
  "bottom",
  "top",
  "mid",
  "cz",
  "nTop",
  "nBottom",
  "dip",
  "dipW",
] as const;

/** Smoothly interpolates every section field along x. */
export function sectionAlong(stations: Station[]): (x: number) => Section {
  const sorted = [...stations].sort((a, b) => a.x - b.x);
  const xs = sorted.map((s) => s.x);
  const fns = sectionKeys.map(
    (k) =>
      [
        k,
        monotone(
          xs,
          sorted.map((s) => s[k])
        ),
      ] as const
  );
  return (x: number) => {
    const out = station(x, 0, 0, 0);
    for (const [k, fn] of fns) out[k] = fn(x);
    return out;
  };
}

function signedPow(v: number, e: number): number {
  return Math.sign(v) * Math.pow(Math.abs(v), e);
}

/** How many points an outline is traced with for each point it keeps. */
const TRACE = 8;

/** A traced outline: the points' heights, sideways places and shades. */
interface Trace {
  readonly y: Float64Array;
  readonly z: Float64Array;
  readonly shade: Float64Array;
  /** The length of the outline up to each point. */
  readonly length: Float64Array;
  /** The cosine and sine of each point's angle, the same for every section. */
  readonly cos: Float64Array;
  readonly sin: Float64Array;
}

/**
 * The traces used so far, by point count. A car traces hundreds of thousands
 * of points as it is built, so they are written over rather than made anew.
 */
const traces = new Map<number, Trace>();

function traceOf(points: number): Trace {
  const made = traces.get(points);
  if (made !== undefined) return made;
  const angles = Float64Array.from(
    { length: points },
    (_, k) => -Math.PI / 2 + (2 * Math.PI * k) / (points - 1)
  );
  const trace: Trace = {
    y: new Float64Array(points),
    z: new Float64Array(points),
    shade: new Float64Array(points),
    length: new Float64Array(points),
    cos: angles.map(Math.cos),
    sin: angles.map(Math.sin),
  };
  traces.set(points, trace);
  return trace;
}

/** Traces a section's outline into `trace`. */
function traceSection(s: Section, trace: Trace): void {
  const { y: ys, z: zs, shade: shades, length, cos, sin } = trace;
  for (let k = 0; k < cos.length; k++) {
    const c = cos[k] ?? 0;
    const sn = sin[k] ?? 0;
    const upper = sn >= 0;
    const n = upper ? s.nTop : s.nBottom;
    const z = s.cz + s.hw * signedPow(c, 2 / n);
    const half = upper ? s.top - s.mid : s.mid - s.bottom;
    let y = s.mid + half * signedPow(sn, 2 / n);
    let shade = 1;
    if (upper && s.dip > 0.001) {
      const u = Math.abs(z - s.cz) / Math.max(s.dipW, 1e-3);
      const depth = s.dip * (1 - smoothstep(0.62, 1, u));
      y -= depth;
      shade = 1 - 0.95 * smoothstep(0.004, 0.05, depth);
    }
    ys[k] = y;
    zs[k] = z;
    shades[k] = shade;
    length[k] =
      k === 0
        ? 0
        : (length[k - 1] ?? 0) +
          Math.hypot(y - (ys[k - 1] ?? 0), z - (zs[k - 1] ?? 0));
  }
}

/** A section's outline at x, resampled evenly by arc length into segs points. */
export function sectionRing(s: Section, x: number, segs: number): Ring {
  const trace = traceOf(segs * TRACE + 1);
  traceSection(s, trace);
  const last = trace.length.length - 1;
  const total = trace.length[last] ?? 1;
  const points: Vector3[] = [];
  const shade: number[] = [];
  let k = 1;
  for (let j = 0; j < segs; j++) {
    const target = (total * j) / segs;
    while (k < last && (trace.length[k] ?? 0) < target) k++;
    const l0 = trace.length[k - 1] ?? 0;
    const l1 = trace.length[k] ?? 1;
    const f = l1 > l0 ? (target - l0) / (l1 - l0) : 0;
    const between = (values: Float64Array) => {
      const from = values[k - 1] ?? 0;
      return from + ((values[k] ?? 0) - from) * f;
    };
    points.push(new Vector3(x, between(trace.y), between(trace.z)));
    shade.push(between(trace.shade));
  }
  return { points, shade };
}

/** How many rings a body loft from `from` to `to` uses: 64 per metre. */
export function loftSteps(from: number, to: number): number {
  return Math.ceil(Math.abs(to - from) * 64);
}

/** Lofts a body between two stations along x, through a section table. */
export function stationLoft(
  stations: Station[],
  from: number,
  to: number,
  options: { steps: number; segs: number; capStart: boolean; capEnd: boolean }
): BufferGeometry {
  const at = sectionAlong(stations);
  const rings: Ring[] = [];
  for (let i = 0; i <= options.steps; i++) {
    const x = from + ((to - from) * i) / options.steps;
    rings.push(sectionRing(at(x), x, options.segs));
  }
  return loftRings(rings, { start: options.capStart, end: options.capEnd });
}

// ---------------------------------------------------------------------------
// Wings

/**
 * A cambered aerofoil outline (NACA 4-digit style), chord 0..1 along u,
 * inverted so it makes downforce. Ordered TE → upper → LE → lower.
 */
export function airfoil(
  n: number,
  thickness: number,
  camber: number
): Vector2[] {
  const half = Math.floor(n / 2);
  const p = 0.4;
  const pointAt = (u: number, upper: boolean) => {
    const yt =
      5 *
      thickness *
      (0.2969 * Math.sqrt(u) -
        0.126 * u -
        0.3516 * u * u +
        0.2843 * u ** 3 -
        0.1036 * u ** 4);
    const yc =
      u < p
        ? (camber / (p * p)) * (2 * p * u - u * u)
        : (camber / (1 - p) ** 2) * (1 - 2 * p + 2 * p * u - u * u);
    return new Vector2(u, -yc + (upper ? yt : -yt));
  };
  const pts: Vector2[] = [];
  for (let i = 0; i <= half; i++) {
    const u = 0.5 * (1 + Math.cos((Math.PI * i) / half));
    pts.push(pointAt(u, true));
  }
  for (let i = half - 1; i > 0; i--) {
    const u = 0.5 * (1 + Math.cos((Math.PI * i) / half));
    pts.push(pointAt(u, false));
  }
  return pts;
}

/** Where a wing element sits at one spanwise station. */
export interface WingStation {
  /** Leading edge position (x forward, y up). */
  x: number;
  y: number;
  chord: number;
  /** Degrees; positive lifts the trailing edge. */
  angle: number;
}

/** Lofts a wing element along z from z0 to z1. */
export function wingLoft(
  profile: Vector2[],
  z0: number,
  z1: number,
  steps: number,
  at: (z: number) => WingStation
): BufferGeometry {
  const rings: Ring[] = [];
  for (let i = 0; i <= steps; i++) {
    const z = z0 + ((z1 - z0) * i) / steps;
    const w = at(z);
    const a = (w.angle * Math.PI) / 180;
    const dx = -Math.cos(a);
    const dy = Math.sin(a);
    rings.push({
      points: profile.map(
        (p) =>
          new Vector3(
            w.x + w.chord * (p.x * dx + p.y * dy),
            w.y + w.chord * (p.x * dy + p.y * -dx),
            z
          )
      ),
    });
  }
  return loftRings(rings, { start: true, end: true });
}

/** A sheet through the points `at(u, v)`, with u and v running from 0 to 1. */
export function surfaceSheet(
  columns: number,
  rows: number,
  at: (u: number, v: number) => Vector3
): BufferGeometry {
  const positions: number[] = [];
  const uvs: number[] = [];
  const index: number[] = [];
  for (let j = 0; j <= rows; j++) {
    for (let i = 0; i <= columns; i++) {
      const p = at(i / columns, j / rows);
      positions.push(p.x, p.y, p.z);
      uvs.push(i / columns, j / rows);
      if (i === columns || j === rows) continue;
      const a = j * (columns + 1) + i;
      const c = a + columns + 1;
      index.push(a, c, a + 1, a + 1, c, c + 1);
    }
  }
  const geometry = new BufferGeometry();
  geometry.setAttribute("position", new Float32BufferAttribute(positions, 3));
  geometry.setAttribute("uv", new Float32BufferAttribute(uvs, 2));
  geometry.setIndex(index);
  geometry.computeVertexNormals();
  return geometry;
}

// ---------------------------------------------------------------------------
// Plates and struts

/**
 * Extrudes a 2D outline (x, y) into a thin bevelled plate, centred on z = 0.
 */
export function plate(
  shape: Shape,
  thickness: number,
  bevel: number
): BufferGeometry {
  const geometry = new ExtrudeGeometry(shape, {
    depth: Math.max(thickness - 2 * bevel, 0.001),
    bevelEnabled: bevel > 0,
    bevelThickness: bevel,
    bevelSize: bevel,
    bevelSegments: 3,
    curveSegments: 24,
  });
  geometry.translate(0, 0, -thickness / 2 + bevel);
  return geometry;
}

/** Builds a rounded-corner outline from corner points and radii. */
export function roundedOutline(corners: [number, number, number][]): Shape {
  const shape = new Shape();
  const n = corners.length;
  const get = (i: number) => corners[((i % n) + n) % n] ?? [0, 0, 0];
  for (let i = 0; i < n; i++) {
    const [px, py] = get(i - 1);
    const [cx, cy, r] = get(i);
    const [nx, ny] = get(i + 1);
    const inLen = Math.hypot(cx - px, cy - py);
    const outLen = Math.hypot(nx - cx, ny - cy);
    const ri = Math.min(r, inLen / 2, outLen / 2);
    const ax = cx + ((px - cx) / inLen) * ri;
    const ay = cy + ((py - cy) / inLen) * ri;
    const bx = cx + ((nx - cx) / outLen) * ri;
    const by = cy + ((ny - cy) / outLen) * ri;
    if (i === 0) shape.moveTo(ax, ay);
    else shape.lineTo(ax, ay);
    shape.quadraticCurveTo(cx, cy, bx, by);
  }
  shape.closePath();
  return shape;
}

/**
 * A faired strut from a to b with an elliptic section: wide along the
 * airflow, thin across it. Built in world space.
 */
export function strut(
  a: Vector3,
  b: Vector3,
  width: number,
  thickness: number
): BufferGeometry {
  const dir = new Vector3().subVectors(b, a);
  const length = dir.length();
  dir.normalize();
  const xAxis = new Vector3().crossVectors(dir, new Vector3(0, 1, 0));
  if (xAxis.lengthSq() < 1e-6) xAxis.set(1, 0, 0);
  xAxis.normalize();
  const zAxis = new Vector3().crossVectors(xAxis, dir).normalize();
  const geometry = new CylinderGeometry(0.5, 0.5, 1, 14, 1, false);
  geometry.scale(width, length, thickness);
  const m = new Matrix4().makeBasis(xAxis, dir, zAxis);
  m.setPosition(new Vector3().addVectors(a, b).multiplyScalar(0.5));
  geometry.applyMatrix4(m);
  return geometry;
}

/** A length of metal tubing from a to b, `size` across. */
export function tube(
  name: string,
  a: Vector3,
  b: Vector3,
  m: CarMaterials,
  size: number
): Mesh {
  return part(name, strut(a, b, size, size), m.metal);
}
