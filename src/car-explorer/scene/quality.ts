// How much of the studio the device can afford (DESIGN.md: shadows, the
// reflection and ambient occlusion are the first things to drop).

/** `high` draws shadows, the floor reflection and ambient occlusion. */
export type Quality = "high" | "low";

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
 * Low on phones, small screens, few CPU cores or a software renderer;
 * high otherwise.
 */
export function detectQuality(): Quality {
  const small = window.matchMedia("(max-width: 768px)").matches;
  const fewCores = navigator.hardwareConcurrency <= 4;
  const software = SOFTWARE_RENDERER.test(rendererName());
  return small || fewCores || software ? "low" : "high";
}
