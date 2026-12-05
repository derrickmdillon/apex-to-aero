import { pathFor, screenFor, titleOf, type Screen } from "./screens.ts";
import { Stage } from "./Stage.tsx";

function Landing() {
  return (
    <main className="landing">
      <header>
        <h1>{titleOf("landing")}</h1>
        <p>
          Learn how a racing series works, how a team is organised, and what
          goes into the car.
        </p>
      </header>
      <Stage />
      <nav className="entries" aria-label="Start">
        <a className="entry" href={pathFor("f1-journey")}>
          <strong>{titleOf("f1-journey")}</strong>
          <span>From the cockpit outwards, through the whole team.</span>
        </a>
        <a className="entry" href={pathFor("car-explorer")}>
          <strong>{titleOf("car-explorer")}</strong>
          <span>Take the Reference Car apart, Assembly by Assembly.</span>
        </a>
      </nav>
    </main>
  );
}

function ComingSoon({ screen }: { screen: Screen }) {
  return (
    <main className="coming-soon">
      <h1>{titleOf(screen)}</h1>
      <p>Coming soon.</p>
      <a href={pathFor("landing")}>Back to {titleOf("landing")}</a>
    </main>
  );
}

function ScreenView({ screen }: { screen: Screen }) {
  switch (screen) {
    case "landing":
      return <Landing />;
    case "f1-journey":
    case "car-explorer":
      return <ComingSoon screen={screen} />;
  }
}

/** The app: shows the screen the URL path opens. */
export function App({ pathname }: { pathname: string }) {
  return <ScreenView screen={screenFor(pathname)} />;
}
