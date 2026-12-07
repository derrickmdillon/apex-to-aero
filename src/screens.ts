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

/** A top-level screen of the app. */
export type Screen = Route["screen"];

/** The Series a v1 `/car-explorer` link opens. */
export const V1_SERIES: SeriesId = "f1";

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

/**
 * The screen a path opens, given the Series in the catalogue. An unknown
 * path, or a Series the catalogue doesn't hold, opens the landing screen.
 */
export function screenFor(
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
 * the chosen Series, or its Journey from a screen that has no Series.
 */
export function switchSeries(route: Route, series: SeriesId): Route {
  switch (route.screen) {
    case "car-explorer":
      return { screen: "car-explorer", series };
    case "journey":
    case "landing":
    case "dictionary":
      return { screen: "journey", series };
  }
}
