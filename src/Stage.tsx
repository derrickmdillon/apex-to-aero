import { Component, lazy, Suspense, useState, type ReactNode } from "react";
import { isWebGLAvailable } from "./webgl.ts";

const PreviewScene = lazy(() => import("./PreviewScene.tsx"));

/** The message a browser without WebGL sees in place of a 3D view. */
export function NoWebGL() {
  return (
    <div className="stage stage--message" role="alert">
      <p>
        <strong>3D isn't available in this browser.</strong> Apex to Aero draws
        its cars and locations with WebGL, which is turned off or not supported
        here. Try an up-to-date Chrome, Edge, Firefox or Safari, and check that
        hardware acceleration is switched on.
      </p>
    </div>
  );
}

/** Shows the no-WebGL message if the renderer fails after the WebGL check. */
export class RendererBoundary extends Component<
  { children: ReactNode },
  { failed: boolean }
> {
  override state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  override render() {
    return this.state.failed ? <NoWebGL /> : this.props.children;
  }
}

function Preparing() {
  return (
    <p className="stage--message stage__overlay" role="status">
      Preparing 3D…
    </p>
  );
}

/** The 3D area of a screen, with its loading state and no-WebGL fallback. */
export function Stage() {
  const [hasWebGL] = useState(isWebGLAvailable);
  const [drawn, setDrawn] = useState(false);

  if (!hasWebGL) return <NoWebGL />;

  return (
    <RendererBoundary>
      <div className="stage">
        <Suspense fallback={null}>
          <PreviewScene onFirstFrame={() => setDrawn(true)} />
        </Suspense>
        {drawn ? null : <Preparing />}
      </div>
    </RendererBoundary>
  );
}
