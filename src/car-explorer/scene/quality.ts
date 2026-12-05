// How much of the studio the device can afford (DESIGN.md: shadows, the
// reflection and ambient occlusion are the first things to drop).

/**
 * `high` draws shadows, the floor reflection and ambient occlusion. `low`
 * drops them. `software` also drops multisampling, because a renderer with
 * no GPU pays for every sample on the CPU (about 3x the frame time).
 */
export type Quality = "high" | "low" | "software";

const SOFTWARE_RENDERER = /swiftshader|llvmpipe|software|basic render/i;

function rendererName(): string {
  const gl = document.createElement("canvas").getContext("webgl");
  if (gl === null) return "";
  const info = gl.getExtension("WEBGL_debug_renderer_info");
  const name: unknown =
    info === null ? "" : gl.getParameter(info.UNMASKED_RENDERER_WEBGL);
  gl.getExtension("WEBGL_lose_context")?.loseContext();
  return typeof name === "string" ? name : "";
}

/**
 * `software` with a software renderer; `low` on phones, small screens or
 * few CPU cores; `high` otherwise.
 */
export function detectQuality(): Quality {
  if (SOFTWARE_RENDERER.test(rendererName())) return "software";
  const small = window.matchMedia("(max-width: 768px)").matches;
  const fewCores = navigator.hardwareConcurrency <= 4;
  return small || fewCores ? "low" : "high";
}

/** Whether the Learner asked their system for less motion. */
export function prefersReducedMotion(): boolean {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}
