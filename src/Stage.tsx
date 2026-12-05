import { lazy, Suspense, useState } from "react";
import { isWebGLAvailable } from "./webgl.ts";

const PreviewScene = lazy(() => import("./PreviewScene.tsx"));

/** The 3D area of a screen, with its loading state and no-WebGL fallback. */
export function Stage() {
  const [webGL] = useState(isWebGLAvailable);

  if (!webGL) {
    return (
      <div className="stage stage--message" role="alert">
        <p>
          <strong>3D isn't available in this browser.</strong> Apex to Aero
          draws its cars and locations with WebGL, which is turned off or not
          supported here. Try an up-to-date Chrome, Edge, Firefox or Safari, and
          check that hardware acceleration is switched on.
        </p>
      </div>
    );
  }

  return (
    <div className="stage">
      <Suspense
        fallback={
          <p className="stage--message" role="status">
            Preparing 3D…
          </p>
        }
      >
        <PreviewScene />
      </Suspense>
    </div>
  );
}
