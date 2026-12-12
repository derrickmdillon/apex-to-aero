import type {
  Assembly,
  BoardLayout,
  BoardPoint,
  BoardShape,
  Component,
  DeepDive,
  DeepDiveSection,
  DeepDiveSubject,
  Department,
  EcosystemEntity,
  EcosystemType,
  EntityKind,
  Location,
  OverviewSection,
  Role,
  Series,
  SeriesClass,
  SeriesOverview,
  Term,
} from "../model.ts";
import type { Fields } from "./fields.ts";

/** What a reader knows about the file it is reading. */
export interface FileContext {
  readonly series: string;
  /** The entity's ID, from its Series folder and file name. */
  readonly id: string;
  /** Resolves an ID as written in content (short within the Series). */
  resolve(ref: string): string;
  /** Records that `field` must name an existing entity of `kind`. */
  requires(kind: EntityKind, id: string, field: string): void;
}

/** A Location or Overview section, with its place in reading order. */
export interface Ordered<T> {
  readonly order: number;
  readonly entity: T;
}

const BOARD_SHAPES: readonly BoardShape[] = ["paddock", "oval"];

const DEEP_DIVE_SUBJECTS: readonly DeepDiveSubject[] = [
  "data-performance-engineering",
  "strategy",
  "simulation",
  "lifing",
];

const ECOSYSTEM_TYPES: readonly EcosystemType[] = [
  "sanctioning-body",
  "manufacturer",
  "supplier",
];

function reference(
  fields: Fields,
  context: FileContext,
  kind: EntityKind,
  field: string
): string {
  const raw = fields.string(field);
  if (raw === "") return "";
  const id = context.resolve(raw);
  context.requires(kind, id, field);
  return id;
}

function references(
  fields: Fields,
  context: FileContext,
  kind: EntityKind,
  field: string
): string[] {
  return fields.strings(field).map((raw) => {
    const id = context.resolve(raw);
    context.requires(kind, id, field);
    return id;
  });
}

function readClass(fields: Fields): SeriesClass {
  return {
    id: fields.string("id"),
    name: fields.string("name"),
    setup: fields.has("setup") ? fields.string("setup") : null,
  };
}

/** `<series>/series.yaml` */
export function readSeries(fields: Fields, context: FileContext): Series {
  return {
    kind: "series",
    id: context.series,
    name: fields.string("name"),
    shortName: fields.string("shortName"),
    regulationEra: fields.integer("regulationEra"),
    sanctioningBodies: references(
      fields,
      context,
      "ecosystem",
      "sanctioningBodies"
    ),
    classes: fields.list("classes", readClass),
    ...fields.sourced(),
  };
}

/** `<series>/board.yaml`: where the Journey diorama draws each Location. */
export function readBoard(fields: Fields, context: FileContext): BoardLayout {
  const shape = fields.oneOf("shape", BOARD_SHAPES);
  const places: Record<string, BoardPoint> = {};
  for (const [ref, point] of fields.points("locations")) {
    const id = context.resolve(ref);
    context.requires("location", id, "locations");
    places[id] = point;
  }
  return { series: context.series, shape, places };
}

/** `<series>/overview.md`; its sections are added once all are read. */
export function readOverview(
  fields: Fields,
  context: FileContext
): SeriesOverview {
  return {
    series: context.series,
    title: fields.string("title"),
    body: fields.prose("body"),
    sections: [],
    ...fields.sourced(),
  };
}

/** `<series>/overview/<name>.md` */
export function readOverviewSection(
  fields: Fields,
  context: FileContext
): Ordered<OverviewSection> {
  return {
    order: fields.integer("order"),
    entity: {
      kind: "overview-section",
      id: context.id,
      series: context.series,
      title: fields.string("title"),
      body: fields.prose("body"),
      ...fields.sourced(),
    },
  };
}

/** `<series>/locations/<name>.md` */
export function readLocation(
  fields: Fields,
  context: FileContext
): Ordered<Location> {
  return {
    order: fields.integer("order"),
    entity: {
      kind: "location",
      id: context.id,
      series: context.series,
      name: fields.string("name"),
      body: fields.prose("body"),
      ...fields.sourced(),
    },
  };
}

/** `<series>/departments/<name>.yaml` */
export function readDepartment(
  fields: Fields,
  context: FileContext
): Department {
  return {
    kind: "department",
    id: context.id,
    series: context.series,
    name: fields.string("name"),
    responsibility: fields.prose("responsibility"),
    ...fields.sourced(),
  };
}

/** `<series>/roles/<name>.yaml` */
export function readRole(fields: Fields, context: FileContext): Role {
  return {
    kind: "role",
    id: context.id,
    series: context.series,
    name: fields.string("name"),
    department: reference(fields, context, "department", "department"),
    locations: references(fields, context, "location", "locations"),
    comparableTo: references(fields, context, "role", "comparableTo"),
    summary: fields.prose("summary"),
    ...fields.sourced(),
  };
}

function readComponent(
  fields: Fields,
  assembly: string,
  series: string
): Component {
  return {
    kind: "component",
    id: `${assembly}/${fields.string("id")}`,
    series,
    assembly,
    name: fields.string("name"),
    summary: fields.prose("summary"),
    lifing: fields.optional("lifing", (lifing) => ({
      summary: lifing.prose("summary"),
      sources: lifing.sources(),
    })),
    ...fields.sourced(),
  };
}

/** `<series>/assemblies/<name>.yaml`, with its Components inline. */
export function readAssembly(fields: Fields, context: FileContext): Assembly {
  const assemblyClass = fields.has("class") ? fields.string("class") : "";
  const components = fields.list("components", (component) =>
    readComponent(component, context.id, context.series)
  );
  return {
    kind: "assembly",
    id: context.id,
    series: context.series,
    class: assemblyClass,
    name: fields.string("name"),
    owner: reference(fields, context, "department", "owner"),
    summary: fields.prose("summary"),
    components,
    ...fields.sourced(),
  };
}

function readDeepDiveSection(
  fields: Fields,
  context: FileContext
): DeepDiveSection {
  return {
    title: fields.string("title"),
    body: fields.prose("body"),
    components: fields.has("components")
      ? references(fields, context, "component", "components")
      : [],
  };
}

/** Reports an empty list that must have at least one item. */
function atLeastOne<T>(fields: Fields, name: string, items: T[]): T[] {
  if (fields.has(name) && items.length === 0) {
    fields.fail(`"${name}" must have at least one item`);
  }
  return items;
}

/**
 * `<series>/deep-dives/<name>.md`: the Markdown body is the introduction;
 * `sections` (each a `title` and Markdown `body`, and optionally the
 * `components` it discusses) are worked through in order.
 */
export function readDeepDive(fields: Fields, context: FileContext): DeepDive {
  return {
    kind: "deep-dive",
    id: context.id,
    series: context.series,
    title: fields.string("title"),
    subject: fields.oneOf("subject", DEEP_DIVE_SUBJECTS),
    locations: atLeastOne(
      fields,
      "locations",
      references(fields, context, "location", "locations")
    ),
    body: fields.prose("body"),
    sections: atLeastOne(
      fields,
      "sections",
      fields.list("sections", (section) =>
        readDeepDiveSection(section, context)
      )
    ),
    ...fields.sourced(),
  };
}

/** `<series>/terms/<name>.yaml` */
export function readTerm(fields: Fields, context: FileContext): Term {
  return {
    kind: "term",
    id: context.id,
    series: context.series,
    name: fields.string("name"),
    alternativeNames: fields.has("alternativeNames")
      ? fields.strings("alternativeNames")
      : [],
    definition: fields.prose("definition"),
    ...fields.sourced(),
  };
}

/** `<series>/ecosystem/<name>.yaml` */
export function readEcosystemEntity(
  fields: Fields,
  context: FileContext
): EcosystemEntity {
  return {
    kind: "ecosystem",
    id: context.id,
    series: context.series,
    type: fields.oneOf("type", ECOSYSTEM_TYPES),
    name: fields.string("name"),
    summary: fields.prose("summary"),
    ...fields.sourced(),
  };
}
