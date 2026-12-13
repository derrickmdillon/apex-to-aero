/**
 * Links that open one screen at a particular entity: the Car Explorer with an
 * Assembly or Component selected, or a Series' Journey at a Department or
 * Location. Each screen reads back what its URL asks for and checks it
 * against the Content Catalogue.
 */
import type { Catalogue } from "./catalogue/catalogue.ts";
import type { Assembly, Component, SeriesId } from "./catalogue/model.ts";
import { hasSeveralReferenceCars } from "./car-explorer/seriesWithCars.ts";
import { pathFor } from "./screens.ts";

const ASSEMBLY = "assembly";
const COMPONENT = "component";
const DEPARTMENT = "department";
const LOCATION = "location";

/** `path` asking for an entity under `key`. */
function asking(path: string, key: string, id: string): string {
  return `${path}?${new URLSearchParams({ [key]: id }).toString()}`;
}

/** The path that opens a Series' Journey, asking for the entity under `key`. */
function journeyHref(key: string, entity: InSeries): string {
  return asking(
    pathFor({ screen: "journey", series: entity.series }),
    key,
    entity.id
  );
}

/**
 * The path that opens the Car Explorer on a part's Class, asking for the
 * part under `key`. The path names the Class only when the Series has
 * several Reference Cars (`hasSeveralReferenceCars`), so a single-Class
 * Series keeps its `/car-explorer/<series>`.
 */
function carExplorerHref(
  catalogue: Catalogue,
  key: string,
  part: InSeries,
  assembly: Assembly
): string {
  const path = pathFor({
    screen: "car-explorer",
    series: part.series,
    class: hasSeveralReferenceCars(catalogue, part.series)
      ? assembly.class
      : null,
  });
  return asking(path, key, part.id);
}

function asked(search: string, key: string): string | null {
  return new URLSearchParams(search).get(key);
}

/** An entity a link points at, with the Series whose screen shows it. */
interface InSeries {
  readonly id: string;
  readonly series: SeriesId;
}

/** Where the Car Explorer opens on an Assembly's Class with the Assembly selected. */
export function assemblyHref(catalogue: Catalogue, assembly: Assembly): string {
  return carExplorerHref(catalogue, ASSEMBLY, assembly, assembly);
}

/**
 * Where the Car Explorer opens on a Component's Class (its Assembly's)
 * with the Component selected, its Assembly opened out.
 */
export function componentHref(
  catalogue: Catalogue,
  component: Component
): string {
  return carExplorerHref(
    catalogue,
    COMPONENT,
    component,
    catalogue.get("assembly", component.assembly)
  );
}

/** Where a Series' Journey shows one of its Departments. */
export function departmentHref(department: InSeries): string {
  return journeyHref(DEPARTMENT, department);
}

/**
 * Where a Series' Journey opens at one of its Locations. The Journey opens
 * it when the Learner may go there: a stage already reached, or any stage
 * once the guided path is finished (free roam).
 */
export function locationHref(location: InSeries): string {
  return journeyHref(LOCATION, location);
}

/** The Location ID a Journey URL's query asks to open, if any. */
export function locationAsked(search: string): string | null {
  return asked(search, LOCATION);
}

/** The Assembly ID a Car Explorer URL's query asks to select, if any. */
export function assemblyAsked(search: string): string | null {
  return asked(search, ASSEMBLY);
}

/** The Component ID a Car Explorer URL's query asks to select, if any. */
export function componentAsked(search: string): string | null {
  return asked(search, COMPONENT);
}

/** The Department ID a Journey URL's query asks to show, if any. */
export function departmentAsked(search: string): string | null {
  return asked(search, DEPARTMENT);
}
