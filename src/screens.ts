/**
 * The app's screens and the paths that open them. The Journey and the Car
 * Explorer take a Series: `/journey/<series>` and `/car-explorer/<series>`.
 * The Car Explorer may also name a Class: `/car-explorer/<series>/<class>`
 * (ADR-0004); without one it opens the Series' first Class.
 */
import type { SeriesId } from "./catalogue/model.ts";

/** A screen of the app, with the Series it shows where it has one. */
export type Route =
  | { readonly screen: "landing" }
  | { readonly screen: "dictionary" }
  | { readonly screen: "journey"; readonly series: SeriesId }
  | {
      readonly screen: "car-explorer";
      readonly series: SeriesId;
      /**
       * The Class the address names, or `null` for none: the Series' first
       * Class. A Class with no Reference Car opens the first one too
       * (`referenceCarFor`).
       */
      readonly class: string | null;
    };

/** The Series a v1 `/car-explorer` link opens. */
const V1_SERIES: SeriesId = "f1";

const LANDING: Route = { screen: "landing" };

/** The path that opens a screen. */
export function pathFor(route: Route): string {
  switch (route.screen) {
    case "landing":
      return "/";
    case "dictionary":
      return "/dictionary";
    case "journey":
      return `/journey/${route.series}`;
    case "car-explorer":
      return route.class === null
        ? `/car-explorer/${route.series}`
        : `/car-explorer/${route.series}/${route.class}`;
  }
}

/** The Series a screen shows, or `null` for a screen with no Series. */
export function seriesOf(route: Route): SeriesId | null {
  switch (route.screen) {
    case "journey":
    case "car-explorer":
      return route.series;
    case "landing":
    case "dictionary":
      return null;
  }
}

/**
 * The screen a path opens, given the Series in the catalogue. An unknown
 * path, or a Series the catalogue doesn't hold, opens the landing screen.
 */
export function routeFor(
  pathname: string,
  knownSeries: readonly SeriesId[]
): Route {
  const [first, series, ...extra] = pathname.split("/").filter(Boolean);
  if (first === "car-explorer") {
    return carExplorerRoute(series, extra, knownSeries);
  }
  if (extra.length > 0) return LANDING;
  if (first === "dictionary" && series === undefined) {
    return { screen: "dictionary" };
  }
  if (series === undefined || !knownSeries.includes(series)) return LANDING;
  if (first === "journey") return { screen: "journey", series };
  return LANDING;
}

/** The Car Explorer a `/car-explorer/...` path opens, from the segments after it. */
function carExplorerRoute(
  series: string | undefined,
  rest: readonly string[],
  knownSeries: readonly SeriesId[]
): Route {
  const [carClass = null, ...extra] = rest;
  if (series === undefined) {
    return { screen: "car-explorer", series: V1_SERIES, class: null };
  }
  if (extra.length > 0 || !knownSeries.includes(series)) return LANDING;
  return { screen: "car-explorer", series, class: carClass };
}

/**
 * Where the series chooser takes the Learner: the same kind of screen for
 * the chosen Series, or its Journey from a screen that has no Series. The
 * Car Explorer stays open only if the chosen Series is in `withCars` (it has
 * a Reference Car); otherwise the Learner goes to that Series' Journey.
 */
export function switchSeries(
  route: Route,
  series: SeriesId,
  withCars: readonly SeriesId[]
): Route {
  switch (route.screen) {
    case "car-explorer":
      return withCars.includes(series)
        ? { screen: "car-explorer", series, class: null }
        : { screen: "journey", series };
    case "journey":
    case "landing":
    case "dictionary":
      return { screen: "journey", series };
  }
}
