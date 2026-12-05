import { pathFor, screenFor, type Screen } from "./screens.ts";
import { Stage } from "./Stage.tsx";

function Landing() {
  return (
    <main className="landing">
      <header>
        <h1>Apex to Aero</h1>
        <p>
          Learn how a racing series works, how a team is organised, and what
          goes into the car.
        </p>
      </header>
      <Stage />
      <nav className="entries" aria-label="Start">
        <a className="entry" href={pathFor("f1-journey")}>
          <strong>F1 Journey</strong>
          <span>From the cockpit outwards, through the whole team.</span>
        </a>
        <a className="entry" href={pathFor("car-explorer")}>
          <strong>Car Explorer</strong>
          <span>Take the Reference Car apart, Assembly by Assembly.</span>
        </a>
      </nav>
    </main>
  );
}

function ComingSoon({ title }: { title: string }) {
  return (
    <main className="coming-soon">
      <h1>{title}</h1>
      <p>Coming soon.</p>
      <a href={pathFor("landing")}>Back to Apex to Aero</a>
    </main>
  );
}

function ScreenView({ screen }: { screen: Screen }) {
  switch (screen) {
    case "landing":
      return <Landing />;
    case "f1-journey":
      return <ComingSoon title="F1 Journey" />;
    case "car-explorer":
      return <ComingSoon title="Car Explorer" />;
  }
}

/** The app: picks the screen from the URL path. */
export function App() {
  return <ScreenView screen={screenFor(window.location.pathname)} />;
}
