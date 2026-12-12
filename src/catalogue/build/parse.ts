import type {
  Assembly,
  BoardLayout,
  ContentSet,
  DeepDive,
  Department,
  EcosystemEntity,
  Entity,
  EntityKind,
  Location,
  OverviewSection,
  Role,
  Series,
  SeriesOverview,
  Term,
} from "../model.ts";
import { DocumentError, readDocument } from "./documents.ts";
import { Fields } from "./fields.ts";
import {
  readAssembly,
  readBoard,
  readDeepDive,
  readDepartment,
  readEcosystemEntity,
  readLocation,
  readOverview,
  readOverviewSection,
  readRole,
  readSeries,
  readTerm,
  type FileContext,
  type Ordered,
} from "./readers.ts";
import { highlightTerms, namesOf, normaliseName } from "./terms.ts";

/** One thing wrong with the content, and the file it is in. */
export interface ContentProblem {
  /** The content file's path, relative to the content folder. */
  readonly file: string;
  readonly message: string;
}

/** Checked content, or every problem that stops it being used. */
export type ParseResult =
  | { readonly ok: true; readonly content: ContentSet }
  | { readonly ok: false; readonly problems: readonly ContentProblem[] };

/** The folders inside a Series folder that hold one entity per file. */
const FOLDERS = {
  overview: "overview-section",
  locations: "location",
  departments: "department",
  roles: "role",
  assemblies: "assembly",
  "deep-dives": "deep-dive",
  terms: "term",
  ecosystem: "ecosystem",
} as const satisfies Record<string, EntityKind>;

type FolderKind = (typeof FOLDERS)[keyof typeof FOLDERS];

/** For a `.md` file, the field its Markdown body fills. */
const BODY_FIELD: Record<
  FolderKind | "series" | "overview" | "board",
  string | null
> = {
  series: null,
  board: null,
  overview: "body",
  "overview-section": "body",
  location: "body",
  department: "responsibility",
  role: "summary",
  assembly: "summary",
  "deep-dive": "body",
  term: "definition",
  ecosystem: "summary",
};

const KIND_NAMES: Record<EntityKind, string> = {
  series: "Series",
  "overview-section": "Series Overview section",
  location: "Location",
  department: "Department",
  role: "Role",
  assembly: "Assembly",
  component: "Component",
  "deep-dive": "Deep Dive",
  term: "Term",
  ecosystem: "Ecosystem entity",
};

/** Where a content file sits, worked out from its path. */
interface Placement {
  readonly kind: FolderKind | "series" | "overview" | "board";
  readonly series: string;
  /** The file name, which is the entity's ID within its Series. */
  readonly name: string;
}

function isFolder(folder: string): folder is keyof typeof FOLDERS {
  return folder in FOLDERS;
}

const NAME = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

function place(path: string): Placement | string {
  const match = /^([^/]+)\/(.+)\.(md|yaml)$/.exec(path);
  if (match === null) {
    return "isn't a content file: expected <series>/…/<name>.md or .yaml";
  }
  const [, series = "", rest = ""] = match;
  if (rest === "series") return { kind: "series", series, name: "" };
  if (rest === "overview") return { kind: "overview", series, name: "" };
  if (rest === "board") return { kind: "board", series, name: "" };
  const [folder = "", name = "", ...extra] = rest.split("/");
  if (!isFolder(folder) || extra.length > 0) {
    return `is in a folder the catalogue doesn't know ("${folder}"); expected one of: ${Object.keys(FOLDERS).join(", ")}`;
  }
  if (!NAME.test(name)) {
    return `has a file name that isn't a lowercase-hyphenated ID ("${name}")`;
  }
  return { kind: FOLDERS[folder], series, name };
}

/** Entities as read, before cross-file checks. */
interface Drafts {
  series: Series[];
  overviews: SeriesOverview[];
  sections: (Ordered<OverviewSection> & { file: string })[];
  locations: (Ordered<Location> & { file: string })[];
  boards: BoardLayout[];
  departments: Department[];
  roles: Role[];
  assemblies: Assembly[];
  deepDives: DeepDive[];
  terms: Term[];
  ecosystem: EcosystemEntity[];
}

/** A check that runs once every file is read. */
type Check = (index: Index) => void;

class Index {
  readonly #byKind = new Map<EntityKind, Map<string, Entity>>();
  readonly files = new Map<string, string>();

  add(entity: Entity, file: string): string | null {
    const ofKind = this.#byKind.get(entity.kind) ?? new Map<string, Entity>();
    this.#byKind.set(entity.kind, ofKind);
    const key = `${entity.kind}:${entity.id}`;
    const existing = this.files.get(key);
    if (existing !== undefined) return existing;
    ofKind.set(entity.id, entity);
    this.files.set(key, file);
    return null;
  }

  get(kind: EntityKind, id: string): Entity | undefined {
    return this.#byKind.get(kind)?.get(id);
  }
}

class Parser {
  readonly problems: ContentProblem[] = [];
  readonly drafts: Drafts = {
    series: [],
    overviews: [],
    sections: [],
    locations: [],
    boards: [],
    departments: [],
    roles: [],
    assemblies: [],
    deepDives: [],
    terms: [],
    ecosystem: [],
  };
  readonly checks: Check[] = [];
  readonly fileOf = new Map<Entity, string>();
  readonly #seriesFolders: ReadonlySet<string>;

  constructor(seriesFolders: ReadonlySet<string>) {
    this.#seriesFolders = seriesFolders;
  }

  report(file: string, message: string) {
    this.problems.push({ file, message });
  }

  /** Resolves `name` or `<series>/name` to a full ID. */
  resolve(ref: string, series: string): string {
    const [first] = ref.split("/");
    return first !== undefined &&
      first !== ref &&
      this.#seriesFolders.has(first)
      ? ref
      : `${series}/${ref}`;
  }

  context(file: string, series: string, id: string): FileContext {
    return {
      series,
      id,
      resolve: (ref) => this.resolve(ref, series),
      requires: (kind, target, field) =>
        this.checks.push((index) => {
          if (index.get(kind, target) === undefined) {
            this.report(
              file,
              `"${field}" names the ${KIND_NAMES[kind]} ${target}, which doesn't exist`
            );
          }
        }),
    };
  }

  fields(data: unknown, file: string, series: string): Fields {
    return new Fields(
      data,
      "",
      (message) => this.report(file, message),
      (ref) => {
        const id = this.resolve(ref, series);
        this.checks.push((index) => {
          if (index.get("term", id) === undefined) {
            this.report(
              file,
              `names the Term ${id} in its text, which isn't in the Dictionary`
            );
          }
        });
        return id;
      }
    );
  }

  file(path: string, text: string) {
    const placement = place(path);
    if (typeof placement === "string") {
      this.report(path, placement);
      return;
    }
    let data: unknown;
    try {
      const document = readDocument(path, text);
      data = withBody(document.data, document.body, BODY_FIELD[placement.kind]);
    } catch (error) {
      if (!(error instanceof DocumentError)) throw error;
      this.report(path, error.message);
      return;
    }
    const fields = this.fields(data, path, placement.series);
    this.read(placement, fields, path);
    fields.finish();
  }

  /** Remembers which file an entity came from, for later problems. */
  #from<T extends Entity>(entity: T, file: string): T {
    this.fileOf.set(entity, file);
    return entity;
  }

  #ordered<T extends Entity>(item: Ordered<T>, file: string) {
    return { ...item, entity: this.#from(item.entity, file), file };
  }

  read(placement: Placement, fields: Fields, file: string) {
    const series = placement.series;
    const context = this.context(file, series, `${series}/${placement.name}`);
    const d = this.drafts;
    switch (placement.kind) {
      case "series":
        d.series.push(
          this.#from(
            readSeries(fields, this.context(file, series, series)),
            file
          )
        );
        return;
      case "overview":
        d.overviews.push(readOverview(fields, context));
        return;
      case "board":
        d.boards.push(readBoard(fields, context));
        return;
      case "overview-section":
        d.sections.push(
          this.#ordered(readOverviewSection(fields, context), file)
        );
        return;
      case "location":
        d.locations.push(this.#ordered(readLocation(fields, context), file));
        return;
      case "department":
        d.departments.push(this.#from(readDepartment(fields, context), file));
        return;
      case "role":
        d.roles.push(this.#from(readRole(fields, context), file));
        return;
      case "assembly": {
        const assembly = this.#from(readAssembly(fields, context), file);
        for (const component of assembly.components)
          this.#from(component, file);
        d.assemblies.push(assembly);
        return;
      }
      case "deep-dive":
        d.deepDives.push(this.#from(readDeepDive(fields, context), file));
        return;
      case "term":
        d.terms.push(this.#from(readTerm(fields, context), file));
        return;
      case "ecosystem":
        d.ecosystem.push(
          this.#from(readEcosystemEntity(fields, context), file)
        );
        return;
    }
  }
}

function withBody(data: unknown, body: string | null, field: string | null) {
  if (body === null || body === "" || field === null) return data;
  if (typeof data !== "object" || data === null || Array.isArray(data)) {
    return data;
  }
  return { ...data, [field]: body };
}

function byOrder<T>(items: readonly (Ordered<T> & { file: string })[]) {
  return [...items].sort((a, b) => a.order - b.order);
}

/** Reports the second item at an already-used order, per Series. */
function checkOrder(
  parser: Parser,
  items: readonly (Ordered<{ series: string; id: string }> & {
    file: string;
  })[],
  what: string
) {
  const seen = new Map<string, string>();
  for (const item of items) {
    const key = `${item.entity.series}:${item.order}`;
    const first = seen.get(key);
    if (first === undefined) seen.set(key, item.entity.id);
    else {
      parser.report(
        item.file,
        `${what} order ${item.order} is also used by ${first}`
      );
    }
  }
}

function index(parser: Parser, file: (entity: Entity) => string): Index {
  const result = new Index();
  const d = parser.drafts;
  const all: Entity[] = [
    ...d.series,
    ...d.sections.map((s) => s.entity),
    ...d.locations.map((l) => l.entity),
    ...d.departments,
    ...d.roles,
    ...d.assemblies,
    ...d.assemblies.flatMap((a) => a.components),
    ...d.deepDives,
    ...d.terms,
    ...d.ecosystem,
  ];
  for (const entity of all) {
    const existing = result.add(entity, file(entity));
    if (existing !== null) {
      parser.report(
        file(entity),
        `repeats the ID ${entity.id}, already used in ${existing}`
      );
    }
  }
  return result;
}

/** Checks that a Series names at least one Sanctioning Body, and only those. */
function checkSanctioningBodies(parser: Parser, idx: Index, series: Series) {
  const file = `${series.id}/series.yaml`;
  if (series.sanctioningBodies.length === 0) {
    parser.report(file, `"sanctioningBodies" must name at least one`);
  }
  for (const id of series.sanctioningBodies) {
    const body = idx.get("ecosystem", id);
    if (body?.kind === "ecosystem" && body.type !== "sanctioning-body") {
      parser.report(
        file,
        `"sanctioningBodies" names ${body.id}, which is a ${body.type}, not a sanctioning-body`
      );
    }
  }
}

/** Checks that need the Series: Sanctioning Bodies, Classes, Overview. */
function checkSeries(parser: Parser, idx: Index) {
  const d = parser.drafts;
  for (const series of d.series) {
    checkSanctioningBodies(parser, idx, series);
    if (!d.overviews.some((o) => o.series === series.id)) {
      parser.report(`${series.id}/series.yaml`, `has no overview.md`);
    }
  }
  const named = new Set(d.series.map((s) => s.id));
  const folders = new Set(
    [...idx.files.values()].map((file) => file.split("/")[0] ?? "")
  );
  for (const folder of [...folders, ...d.overviews.map((o) => o.series)]) {
    if (!named.has(folder)) {
      parser.report(`${folder}/series.yaml`, `is missing`);
      named.add(folder);
    }
  }
}

/** Checks that a Series with Locations has a Journey board with a place for each. */
function checkBoards(parser: Parser) {
  const d = parser.drafts;
  const missing = new Set<string>();
  for (const { entity: location } of d.locations) {
    const board = d.boards.find((b) => b.series === location.series);
    if (board === undefined) missing.add(location.series);
    else if (board.places[location.id] === undefined) {
      parser.report(
        `${location.series}/board.yaml`,
        `has no place for the Location ${location.id}, so the Journey diorama couldn't draw it`
      );
    }
  }
  for (const series of missing) {
    parser.report(
      `${series}/board.yaml`,
      "is missing: the Journey diorama needs a board with a place for each Location"
    );
  }
}

function checkRoles(parser: Parser, idx: Index, file: (e: Entity) => string) {
  for (const role of parser.drafts.roles) {
    for (const other of role.comparableTo) {
      const target = idx.get("role", other);
      if (target?.kind === "role" && target.series === role.series) {
        parser.report(
          file(role),
          `"comparableTo" links to ${other} in the same Series; comparable Roles must be in other Series`
        );
      }
    }
  }
}

/** Reports a Term name (or alternative name) already used in its Series. */
function checkTermNames(parser: Parser, file: (e: Entity) => string) {
  const seen = new Map<string, string>();
  for (const term of parser.drafts.terms) {
    for (const name of namesOf(term)) {
      const key = `${term.series}:${normaliseName(name)}`;
      const first = seen.get(key);
      if (first === undefined) seen.set(key, term.id);
      else if (first !== term.id) {
        parser.report(
          file(term),
          `names itself "${name}", which the Term ${first} already uses; a name must point to one Term so it can be highlighted`
        );
      }
    }
  }
}

/** Fills in each Assembly's Class, which may be left out in a one-Class Series. */
function assemblyClasses(parser: Parser, file: (e: Entity) => string) {
  return parser.drafts.assemblies.map((assembly) => {
    const series = parser.drafts.series.find((s) => s.id === assembly.series);
    const classes = series?.classes ?? [];
    if (assembly.class === "") {
      const [only, ...more] = classes;
      if (only !== undefined && more.length === 0) {
        return { ...assembly, class: only.id };
      }
      if (series !== undefined) {
        parser.report(
          file(assembly),
          `"class" is needed because ${series.name} has ${classes.length} Classes`
        );
      }
      return assembly;
    }
    if (series !== undefined && !classes.some((c) => c.id === assembly.class)) {
      parser.report(
        file(assembly),
        `"class" names ${assembly.class}, which isn't a Class of ${series.name}`
      );
    }
    return assembly;
  });
}

function build(parser: Parser) {
  const fileOf = (entity: Entity) => parser.fileOf.get(entity) ?? entity.id;
  const d = parser.drafts;
  const idx = index(parser, fileOf);
  for (const check of parser.checks) check(idx);
  checkSeries(parser, idx);
  checkBoards(parser);
  checkRoles(parser, idx, fileOf);
  checkTermNames(parser, fileOf);
  checkOrder(parser, d.locations, "Journey");
  checkOrder(parser, d.sections, "Series Overview");
  const assemblies = assemblyClasses(parser, fileOf);
  const sections = byOrder(d.sections).map((s) => s.entity);
  const content: ContentSet = {
    series: d.series,
    overviews: d.overviews.map((overview) => ({
      ...overview,
      sections: sections.filter((s) => s.series === overview.series),
    })),
    locations: byOrder(d.locations).map((l) => l.entity),
    boards: d.boards,
    departments: d.departments,
    roles: d.roles,
    assemblies,
    deepDives: d.deepDives,
    terms: d.terms,
    ecosystem: d.ecosystem,
  };
  return highlightTerms(content);
}

/**
 * Parses and checks every content file (paths relative to the content
 * folder, mapped to their text). Returns the content only if nothing is
 * wrong; otherwise every problem found, so one run shows them all.
 */
export function parseContent(
  files: Readonly<Record<string, string>>
): ParseResult {
  const paths = Object.keys(files)
    .filter((path) => !path.split("/").some((part) => part.startsWith(".")))
    .sort();
  const seriesFolders = new Set(paths.map((path) => path.split("/")[0] ?? ""));
  const parser = new Parser(seriesFolders);
  for (const path of paths) parser.file(path, files[path] ?? "");
  const content = build(parser);
  if (parser.problems.length > 0) {
    return { ok: false, problems: sortProblems(parser.problems) };
  }
  return { ok: true, content };
}

function sortProblems(problems: readonly ContentProblem[]) {
  return [...problems].sort((a, b) =>
    a.file < b.file ? -1 : a.file > b.file ? 1 : 0
  );
}
