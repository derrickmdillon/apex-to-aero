/**
 * Links that open one screen at a particular entity: the Car Explorer with an
 * Assembly or Component selected, or a Series' Journey at a Department or
 * Location. Each screen reads back what its URL asks for and checks it
 * against the Content Catalogue.
 */
import type { SeriesId } from "./catalogue/model.ts";
import { pathFor } from "./screens.ts";

const ASSEMBLY = "assembly";
const COMPONENT = "component";
const DEPARTMENT = "department";
const LOCATION = "location";

function withQuery(path: string, key: string, id: string): string {
  return `${path}?${new URLSearchParams({ [key]: id }).toString()}`;
}

function asked(search: string, key: string): string | null {
  return new URLSearchParams(search).get(key);
}

/** An entity a link points at, with the Series whose screen shows it. */
interface InSeries {
  readonly id: string;
  readonly series: SeriesId;
}

/** Where a Series' Car Explorer opens with one of its Assemblies selected. */
export function assemblyHref(assembly: InSeries): string {
  const path = pathFor({ screen: "car-explorer", series: assembly.series });
  return withQuery(path, ASSEMBLY, assembly.id);
}

/**
 * Where a Series' Car Explorer opens with one of its Components selected,
 * its Assembly opened out.
 */
export function componentHref(component: InSeries): string {
  const path = pathFor({ screen: "car-explorer", series: component.series });
  return withQuery(path, COMPONENT, component.id);
}

/** Where a Series' Journey shows one of its Departments. */
export function departmentHref(department: InSeries): string {
  const path = pathFor({ screen: "journey", series: department.series });
  return withQuery(path, DEPARTMENT, department.id);
}

/**
 * Where a Series' Journey opens at one of its Locations. The Journey opens
 * it when the Learner may go there: a stage already reached, or any stage
 * once the guided path is finished (free roam).
 */
export function locationHref(location: InSeries): string {
  const path = pathFor({ screen: "journey", series: location.series });
  return withQuery(path, LOCATION, location.id);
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
