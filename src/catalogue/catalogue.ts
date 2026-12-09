import type {
  Assembly,
  BoardLayout,
  ContentRef,
  ContentSet,
  DeepDive,
  EntitiesByKind,
  Entity,
  EntityKind,
  Prose,
  ProseInline,
  Role,
  Series,
  SeriesId,
  SeriesOverview,
} from "./model.ts";

/** The kinds `Catalogue.list` returns for one Series. */
export type ListKind = Exclude<EntityKind, "series" | "overview-section">;

/**
 * The typed, read-only view of all domain content. The UI reads content only
 * through this interface; the content files, their format and their checks
 * stay behind it. IDs are `<series>/<name>` (see `model.ts`).
 */
export interface Catalogue {
  /** Every Series. */
  allSeries(): readonly Series[];
  /** A Series' Overview, the first stage of its Journey. */
  overview(series: SeriesId): SeriesOverview;
  /**
   * How a Series' Journey diorama lays out its Locations. Every Location
   * has a place (the build checks it); throws `UnknownContentError` for a
   * Series with no board.
   */
  board(series: SeriesId): BoardLayout;
  /**
   * Every entity of one kind in a Series. Locations come in Journey order;
   * everything else is sorted by name.
   */
  list<K extends ListKind>(
    kind: K,
    series: SeriesId
  ): readonly EntitiesByKind[K][];
  /** One entity by kind and ID; throws `UnknownContentError` if missing. */
  get<K extends EntityKind>(kind: K, id: string): EntitiesByKind[K];
  /** One entity by kind and ID, or `undefined` (for IDs from a URL). */
  find<K extends EntityKind>(
    kind: K,
    id: string
  ): EntitiesByKind[K] | undefined;
  /** The Roles that work at a Location, by name. */
  rolesAt(location: string): readonly Role[];
  /** The Roles in a Department, by name. */
  rolesIn(department: string): readonly Role[];
  /**
   * The Roles in other Series comparable to a Role, by name. A comparison
   * declared on either Role shows from both.
   */
  comparableRoles(role: string): readonly Role[];
  /** The Assemblies a Department owns, by name. */
  assembliesOwnedBy(department: string): readonly Assembly[];
  /** The Deep Dives that branch off a Location, by title. */
  deepDivesAt(location: string): readonly DeepDive[];
  /** Every place whose text names a Term, for the Dictionary's links. */
  whereTaught(term: string): readonly ContentRef[];
}

/** Asked for an ID the catalogue doesn't hold. */
export class UnknownContentError extends Error {
  constructor(kind: EntityKind, id: string) {
    super(`The catalogue has no ${kind} "${id}"`);
    this.name = "UnknownContentError";
  }
}

function label(entity: Entity): string {
  return "name" in entity ? entity.name : entity.title;
}

function byLabel<T extends Entity>(items: readonly T[]): T[] {
  return [...items].sort((a, b) => label(a).localeCompare(label(b)));
}

function inlineTerms(inlines: readonly ProseInline[]): string[] {
  return inlines.flatMap((inline) => {
    switch (inline.type) {
      case "text":
        return [];
      case "term":
        return [inline.term, ...inlineTerms(inline.children)];
      case "strong":
      case "emphasis":
      case "link":
        return inlineTerms(inline.children);
    }
  });
}

function termsIn(prose: Prose): string[] {
  return prose.flatMap((block) => {
    switch (block.type) {
      case "paragraph":
        return inlineTerms(block.children);
      case "list":
        return block.items.flatMap(inlineTerms);
    }
  });
}

/** The learner-facing text of an entity, for finding the Terms it names. */
function proseOf(entity: Entity): Prose[] {
  switch (entity.kind) {
    case "series":
      return [];
    case "overview-section":
    case "location":
      return [entity.body];
    case "deep-dive":
      return [entity.body, ...entity.sections.map((s) => s.body)];
    case "department":
      return [entity.responsibility];
    case "role":
    case "assembly":
    case "ecosystem":
      return [entity.summary];
    case "component":
      return [entity.summary, entity.lifing?.summary ?? []];
    case "term":
      return [entity.definition];
  }
}

function groupBy<T>(items: readonly T[], keys: (item: T) => readonly string[]) {
  const groups = new Map<string, T[]>();
  for (const item of items) {
    for (const key of keys(item)) {
      const group = groups.get(key) ?? [];
      group.push(item);
      groups.set(key, group);
    }
  }
  return (key: string): readonly T[] => groups.get(key) ?? [];
}

/**
 * Each Role's comparable Roles, by name. A comparison is declared on one
 * Role but holds both ways, so each declared link is filed under both of
 * its Roles: the one that declares it and the one it names.
 */
function comparablePairs(roles: readonly Role[]) {
  const byId = new Map(roles.map((role) => [role.id, role]));
  const comparable = new Map<string, Set<Role>>();
  const file = (role: string, other: Role) => {
    const found = comparable.get(role) ?? new Set();
    found.add(other);
    comparable.set(role, found);
  };
  for (const role of roles) {
    for (const id of role.comparableTo) {
      const named = byId.get(id);
      if (named === undefined) continue;
      file(role.id, named);
      file(named.id, role);
    }
  }
  return (role: string): readonly Role[] =>
    byLabel([...(comparable.get(role) ?? [])]);
}

/** Builds the query interface over checked content. */
export function createCatalogue(content: ContentSet): Catalogue {
  const lists: { [K in ListKind]: readonly EntitiesByKind[K][] } = {
    location: content.locations,
    department: byLabel(content.departments),
    role: byLabel(content.roles),
    assembly: byLabel(content.assemblies),
    component: byLabel(content.assemblies.flatMap((a) => a.components)),
    "deep-dive": byLabel(content.deepDives),
    term: byLabel(content.terms),
    ecosystem: byLabel(content.ecosystem),
  };
  const sections = content.overviews.flatMap((o) => o.sections);
  const all: readonly Entity[] = [
    ...content.series,
    ...sections,
    ...Object.values(lists).flat(),
  ];
  const byId = new Map(
    all.map((entity) => [`${entity.kind}:${entity.id}`, entity])
  );

  function find<K extends EntityKind>(
    kind: K,
    id: string
  ): EntitiesByKind[K] | undefined {
    const entity = byId.get(`${kind}:${id}`);
    return entity !== undefined && isKind(entity, kind) ? entity : undefined;
  }

  const places = groupBy(all, (entity) => [
    ...new Set(proseOf(entity).flatMap(termsIn)),
  ]);

  return {
    allSeries: () => content.series,
    overview(series) {
      const overview = content.overviews.find((o) => o.series === series);
      if (overview === undefined)
        throw new UnknownContentError("series", series);
      return overview;
    },
    board(series) {
      const board = content.boards.find((b) => b.series === series);
      if (board === undefined) throw new UnknownContentError("series", series);
      return board;
    },
    list: (kind, series) => lists[kind].filter((e) => e.series === series),
    get(kind, id) {
      const entity = find(kind, id);
      if (entity === undefined) throw new UnknownContentError(kind, id);
      return entity;
    },
    find,
    rolesAt: groupBy(lists.role, (role) => role.locations),
    rolesIn: groupBy(lists.role, (role) => [role.department]),
    comparableRoles: comparablePairs(lists.role),
    assembliesOwnedBy: groupBy(lists.assembly, (a) => [a.owner]),
    deepDivesAt: groupBy(lists["deep-dive"], (d) => d.locations),
    whereTaught: (term) =>
      places(term).map((entity) => ({ kind: entity.kind, id: entity.id })),
  };
}

function isKind<K extends EntityKind>(
  entity: Entity,
  kind: K
): entity is EntitiesByKind[K] {
  return entity.kind === kind;
}
