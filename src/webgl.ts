/** Whether this browser can create a WebGL context for the 3D views. */
export function isWebGLAvailable(): boolean {
  const canvas = document.createElement("canvas");
  return (canvas.getContext("webgl2") ?? canvas.getContext("webgl")) !== null;
}
