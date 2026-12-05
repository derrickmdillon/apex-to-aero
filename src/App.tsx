import { lazy, Suspense, type ReactNode } from "react";
import { pathFor, screenFor, titleOf, type Screen } from "./screens.ts";
import { Stage } from "./Stage.tsx";

// PROTOTYPE: photoreal procedural Reference Car, dev server only.
const ReferenceCarPrototype = import.meta.env.DEV
  ? lazy(() => import("./prototype-reference-car/index.tsx"))
  : null;

function TopNav() {
  return (
    <header className="top-nav">
      <div className="top-nav__inner">
        <a className="wordmark label" href={pathFor("landing")}>
          {titleOf("landing")}
          <span className="accent-rule" aria-hidden="true" />
        </a>
      </div>
    </header>
  );
}

function EntryCard({
  screen,
  tag,
  children,
}: {
  screen: Screen;
  tag: string;
  children: ReactNode;
}) {
  return (
    <a className="entry" href={pathFor(screen)}>
      <span className="entry__tag label">{tag}</span>
      <strong className="entry__title">{titleOf(screen)}</strong>
      <span className="entry__body">{children}</span>
      <span className="label text-link" aria-hidden="true">
        Start
      </span>
    </a>
  );
}

function Landing() {
  return (
    <main>
      <section className="hero">
        <Stage />
        <div className="hero__copy">
          <h1 className="display-xl">{titleOf("landing")}</h1>
          <p className="lead">
            Learn how a racing series works, how a team is organised, and what
            goes into the car.
          </p>
        </div>
      </section>
      <div className="page">
        <nav className="entries" aria-label="Start">
          <EntryCard screen="f1-journey" tag="Guided journey">
            From the cockpit outwards, through the whole team.
          </EntryCard>
          <EntryCard screen="car-explorer" tag="Explore">
            Take the Reference Car apart, Assembly by Assembly.
          </EntryCard>
        </nav>
      </div>
    </main>
  );
}

function ComingSoon({ screen }: { screen: Screen }) {
  return (
    <main className="page">
      <h1 className="display-lg">{titleOf(screen)}</h1>
      <p className="lead">Coming soon.</p>
      <p>
        <a className="label text-link" href={pathFor("landing")}>
          Back to {titleOf("landing")}
        </a>
      </p>
    </main>
  );
}

function ScreenView({ screen }: { screen: Screen }) {
  switch (screen) {
    case "landing":
      return <Landing />;
    case "f1-journey":
      return <ComingSoon screen={screen} />;
    case "car-explorer":
      return ReferenceCarPrototype ? (
        <Suspense fallback={null}>
          <ReferenceCarPrototype />
        </Suspense>
      ) : (
        <ComingSoon screen={screen} />
      );
  }
}

/** The app: shows the screen the URL path opens, under the top navigation. */
export function App({ pathname }: { pathname: string }) {
  return (
    <>
      <TopNav />
      <ScreenView screen={screenFor(pathname)} />
    </>
  );
}
