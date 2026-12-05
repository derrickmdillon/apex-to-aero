import type { ReactNode } from "react";
import {
  assemblyAsked,
  componentAsked,
  departmentAsked,
  locationAsked,
} from "./deepLinks.ts";
import { pathFor, screenFor, titleOf, type Screen } from "./screens.ts";
import { CarExplorer } from "./car-explorer/CarExplorer.tsx";
import { DictionaryScreen } from "./dictionary/DictionaryScreen.tsx";
import { JourneyScreen } from "./journey/JourneyScreen.tsx";
import { Stage } from "./Stage.tsx";

function TopNav() {
  return (
    <header className="top-nav">
      <div className="top-nav__inner">
        <a className="wordmark label" href={pathFor("landing")}>
          {titleOf("landing")}
          <span className="accent-rule" aria-hidden="true" />
        </a>
        <nav className="top-nav__links" aria-label="Main">
          <a className="label text-link" href={pathFor("dictionary")}>
            {titleOf("dictionary")}
          </a>
        </nav>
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

function ScreenView({ screen, search }: { screen: Screen; search: string }) {
  switch (screen) {
    case "landing":
      return <Landing />;
    case "f1-journey":
      return (
        <JourneyScreen
          series="f1"
          department={departmentAsked(search)}
          location={locationAsked(search)}
        />
      );
    case "car-explorer":
      return (
        <CarExplorer
          series="f1"
          part={componentAsked(search) ?? assemblyAsked(search)}
        />
      );
    case "dictionary":
      return <DictionaryScreen />;
  }
}

/**
 * The app: shows the screen the URL path opens, under the top navigation.
 * The URL's query (`search`) can ask that screen to open at an entity.
 */
export function App({
  pathname,
  search,
}: {
  pathname: string;
  search: string;
}) {
  return (
    <>
      <TopNav />
      <ScreenView screen={screenFor(pathname)} search={search} />
    </>
  );
}
