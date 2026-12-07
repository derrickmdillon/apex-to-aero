/**
 * The app's screens and the paths that open them. The Journey and the Car
 * Explorer take a Series: `/journey/<series>` and `/car-explorer/<series>`.
 */
import type { SeriesId } from "./catalogue/model.ts";

/** A screen of the app, with the Series it shows where it has one. */
export type Route =
  | { readonly screen: "landing" }
  | { readonly screen: "dictionary" }
  | { readonly screen: "journey"; readonly series: SeriesId }
  | { readonly screen: "car-explorer"; readonly series: SeriesId };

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
      return `/car-explorer/${route.series}`;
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
  if (extra.length > 0) return LANDING;
  if (first === undefined) return LANDING;
  if (first === "dictionary" && series === undefined) {
    return { screen: "dictionary" };
  }
  if (first === "car-explorer" && series === undefined) {
    return { screen: "car-explorer", series: V1_SERIES };
  }
  if (series === undefined || !knownSeries.includes(series)) return LANDING;
  if (first === "journey") return { screen: "journey", series };
  if (first === "car-explorer") return { screen: "car-explorer", series };
  return LANDING;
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
        ? { screen: "car-explorer", series }
        : { screen: "journey", series };
    case "journey":
    case "landing":
    case "dictionary":
      return { screen: "journey", series };
  }
}
