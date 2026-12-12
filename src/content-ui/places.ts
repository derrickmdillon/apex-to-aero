import { catalogue, type ContentRef } from "../catalogue/index.ts";
import {
  assemblyHref,
  componentHref,
  departmentHref,
  locationHref,
} from "../deepLinks.ts";
import { pathFor } from "../screens.ts";

/** A place in the app where an entity is shown, as a Learner would name it. */
export interface Place {
  /** What kind of place it is, such as "Location" or "Component". */
  readonly kind: string;
  readonly name: string;
  /** Where to open it, or `null` while the screen that shows it doesn't exist. */
  readonly href: string | null;
}

/** Where a Term's Dictionary entry is. */
export function dictionaryHref(term: string): string {
  return `${pathFor({ screen: "dictionary" })}#${term}`;
}

/**
 * Where an entity is shown, for links such as the Dictionary's "where it's
 * taught". A screen that shows a kind of entity gives it an `href` here.
 */
export function placeOf(ref: ContentRef): Place {
  switch (ref.kind) {
    case "overview-section": {
      const section = catalogue.get(ref.kind, ref.id);
      return {
        kind: "Series Overview",
        name: section.title,
        href: `${pathFor({ screen: "journey", series: section.series })}#${section.id}`,
      };
    }
    case "term":
      return {
        kind: "Term",
        name: catalogue.get(ref.kind, ref.id).name,
        href: dictionaryHref(ref.id),
      };
    case "component": {
      const component = catalogue.get(ref.kind, ref.id);
      const assembly = catalogue.get("assembly", component.assembly);
      return {
        kind: "Component",
        name: `${assembly.name}: ${component.name}`,
        href: componentHref(
          { ...component, class: assembly.class },
          catalogue.get("series", component.series)
        ),
      };
    }
    case "location": {
      const location = catalogue.get(ref.kind, ref.id);
      return {
        kind: "Location",
        name: location.name,
        href: locationHref(location),
      };
    }
    case "department": {
      const department = catalogue.get(ref.kind, ref.id);
      return {
        kind: "Department",
        name: department.name,
        href: departmentHref(department),
      };
    }
    case "role":
      return named("Role", catalogue.get(ref.kind, ref.id).name);
    case "assembly": {
      const assembly = catalogue.get(ref.kind, ref.id);
      return {
        kind: "Assembly",
        name: assembly.name,
        href: assemblyHref(assembly, catalogue.get("series", assembly.series)),
      };
    }
    case "deep-dive":
      return named("Deep Dive", catalogue.get(ref.kind, ref.id).title);
    case "ecosystem": {
      const entity = catalogue.get(ref.kind, ref.id);
      const stage = catalogue.find("location", ecosystemStageOf(entity.series));
      return {
        kind: "Ecosystem",
        name: entity.name,
        href:
          stage === undefined ? null : `${locationHref(stage)}#${entity.id}`,
      };
    }
    case "series":
      return named("Series", catalogue.get(ref.kind, ref.id).name);
  }
}

/**
 * The ID of the Location where a Series' Journey shows its Ecosystem: by
 * convention every Series' `<series>/ecosystem`.
 */
export function ecosystemStageOf(series: string): string {
  return `${series}/ecosystem`;
}

function named(kind: string, name: string): Place {
  return { kind, name, href: null };
}
