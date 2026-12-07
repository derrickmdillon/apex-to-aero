import type { ReactNode } from "react";
import { catalogue, type Series } from "./catalogue/index.ts";
import {
  assemblyAsked,
  componentAsked,
  departmentAsked,
  locationAsked,
} from "./deepLinks.ts";
import {
  pathFor,
  routeFor,
  seriesOf,
  switchSeries,
  type Route,
} from "./screens.ts";
import { CarExplorer } from "./car-explorer/CarExplorer.tsx";
import { DictionaryScreen } from "./dictionary/DictionaryScreen.tsx";
import { JourneyScreen } from "./journey/JourneyScreen.tsx";
import { Stage } from "./Stage.tsx";

const APP_NAME = "Apex to Aero";

/**
 * Whether a Series has a Reference Car to explore. The content check keeps
 * a Series' Assemblies and its registered Reference Car in step, so this
 * reads the catalogue rather than loading the 3D models.
 */
function hasReferenceCar(series: Series): boolean {
  return catalogue.list("assembly", series.id).length > 0;
}

/** The Series whose Car Explorer the Learner can open. */
const seriesWithCars = catalogue
  .allSeries()
  .filter(hasReferenceCar)
  .map((series) => series.id);

/**
 * Lists every Series; choosing one keeps the Learner on the same kind of
 * screen (the Journey or the Car Explorer) for that Series, where it has one.
 */
function SeriesChooser({ route }: { route: Route }) {
  const current = seriesOf(route);
  return (
    <nav className="top-nav__series" aria-label="Series">
      <ul>
        {catalogue.allSeries().map((series) => (
          <li key={series.id}>
            <a
              className="label text-link"
              href={pathFor(switchSeries(route, series.id, seriesWithCars))}
              aria-current={series.id === current ? "true" : undefined}
              title={series.name}
            >
              {series.shortName}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}

function TopNav({ route }: { route: Route }) {
  return (
    <header className="top-nav">
      <div className="top-nav__inner">
        <a className="wordmark label" href={pathFor({ screen: "landing" })}>
          {APP_NAME}
          <span className="accent-rule" aria-hidden="true" />
        </a>
        <div className="top-nav__end">
          <SeriesChooser route={route} />
          <nav className="top-nav__links" aria-label="Main">
            <a
              className="label text-link"
              href={pathFor({ screen: "dictionary" })}
            >
              Dictionary
            </a>
          </nav>
        </div>
      </div>
    </header>
  );
}

function EntryCard({
  route,
  tag,
  title,
  children,
}: {
  route: Route;
  tag: string;
  title: string;
  children: ReactNode;
}) {
  return (
    <a className="entry" href={pathFor(route)}>
      <span className="entry__tag label">{tag}</span>
      <strong className="entry__title">{title}</strong>
      <span className="entry__body">{children}</span>
      <span className="label text-link" aria-hidden="true">
        Start
      </span>
    </a>
  );
}

/** A Series' entry cards: its Journey, and its Car Explorer once it has a Reference Car. */
function SeriesEntries({ series }: { series: Series }) {
  return (
    <>
      <EntryCard
        route={{ screen: "journey", series: series.id }}
        tag={`${series.name} · Guided journey`}
        title={`${series.shortName} Journey`}
      >
        From the cockpit outwards, through the whole team.
      </EntryCard>
      {hasReferenceCar(series) ? (
        <EntryCard
          route={{ screen: "car-explorer", series: series.id }}
          tag={`${series.name} · Explore`}
          title={`${series.shortName} Car Explorer`}
        >
          Take the Reference Car apart, Assembly by Assembly.
        </EntryCard>
      ) : null}
    </>
  );
}

function Landing() {
  return (
    <main>
      <section className="hero">
        <Stage />
        <div className="hero__copy">
          <h1 className="display-xl">{APP_NAME}</h1>
          <p className="lead">
            Learn how a racing series works, how a team is organised, and what
            goes into the car.
          </p>
        </div>
      </section>
      <div className="page">
        <nav className="entries" aria-label="Start">
          {catalogue.allSeries().map((series) => (
            <SeriesEntries key={series.id} series={series} />
          ))}
        </nav>
      </div>
    </main>
  );
}

function ScreenView({ route, search }: { route: Route; search: string }) {
  switch (route.screen) {
    case "landing":
      return <Landing />;
    case "journey":
      return (
        <JourneyScreen
          key={route.series}
          series={route.series}
          department={departmentAsked(search)}
          location={locationAsked(search)}
        />
      );
    case "car-explorer":
      return (
        <CarExplorer
          key={route.series}
          series={route.series}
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
  const route = routeFor(
    pathname,
    catalogue.allSeries().map((series) => series.id)
  );
  return (
    <>
      <TopNav route={route} />
      <ScreenView route={route} search={search} />
    </>
  );
}
