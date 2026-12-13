/**
 * The Content Catalogue's content model: every entity the app teaches, as the
 * UI reads it. Types only; the content files are parsed and checked at build
 * time (see `build/`), and the UI queries them through `Catalogue`.
 *
 * IDs are global strings of the form `<series>/<name>`, such as
 * `f1/race-engineer`. A Component's ID adds its Assembly: `f1/floor/plank`.
 */

/** A Series' ID, such as `f1`. */
export type SeriesId = string;

/** A Class's ID within its Series, such as `hypercar`. */
export type ClassId = string;

/** A public source an item's claims can be checked against. */
export interface Citation {
  readonly title: string;
  readonly publisher: string;
  readonly url: string;
}

/** Every entity cites at least one source and says whether a person has checked it. */
export interface Sourced {
  readonly sources: readonly Citation[];
  /** Verified by a person; when false the item is shown as unconfirmed. */
  readonly verified: boolean;
}

/** Learner-facing text, parsed from Markdown at build time. */
export type Prose = readonly ProseBlock[];

/** A block of prose. */
export type ProseBlock =
  | { readonly type: "paragraph"; readonly children: readonly ProseInline[] }
  | {
      readonly type: "list";
      readonly ordered: boolean;
      readonly items: readonly (readonly ProseInline[])[];
    };

/** A run of text within a block. */
export type ProseInline =
  | { readonly type: "text"; readonly value: string }
  | { readonly type: "strong"; readonly children: readonly ProseInline[] }
  | { readonly type: "emphasis"; readonly children: readonly ProseInline[] }
  | {
      readonly type: "link";
      readonly href: string;
      readonly children: readonly ProseInline[];
    }
  | {
      readonly type: "term";
      /** The ID of the Term this text names. */
      readonly term: string;
      readonly children: readonly ProseInline[];
    };

/** A category of car racing within a Series under its own technical rules. */
export interface SeriesClass {
  readonly id: ClassId;
  readonly name: string;
  /**
   * The setup the Class's Reference Car is shown in, as a sentence for the
   * Car Explorer, for a Class whose car races in more than one setup; `null`
   * when it has just one.
   */
  readonly setup: string | null;
}

/** An organised racing competition, described as of one Regulation Era. */
export interface Series extends Sourced {
  readonly kind: "series";
  readonly id: SeriesId;
  /** The full name the UI shows, such as "Formula 1". */
  readonly name: string;
  /**
   * The name the UI uses where space is short, such as "F1". A Series with no
   * accepted short form repeats its full name ("NASCAR Cup Series", never
   * "NASCAR", which is the Sanctioning Body).
   */
  readonly shortName: string;
  /** The year of the Regulation Era the content describes, such as 2026. */
  readonly regulationEra: number;
  /**
   * The IDs of the Ecosystem entities that are this Series' Sanctioning
   * Bodies, at least one (ADR-0004): the FIA and the ACO both write WEC's
   * rules.
   */
  readonly sanctioningBodies: readonly string[];
  readonly classes: readonly SeriesClass[];
}

/** One section of a Series Overview, such as the race weekend format. */
export interface OverviewSection extends Sourced {
  readonly kind: "overview-section";
  readonly id: string;
  readonly series: SeriesId;
  readonly title: string;
  readonly body: Prose;
}

/** The short introduction that opens a Series' Journey. */
export interface SeriesOverview extends Sourced {
  readonly series: SeriesId;
  readonly title: string;
  readonly body: Prose;
  /** In reading order. */
  readonly sections: readonly OverviewSection[];
}

/** A place where a team's work happens, such as the garage or pit wall. */
export interface Location extends Sourced {
  readonly kind: "location";
  readonly id: string;
  readonly series: SeriesId;
  readonly name: string;
  readonly body: Prose;
}

/**
 * The ground and track a Journey diorama board is built on. Each shape is
 * drawn in code; a Series names the one its board uses.
 */
export type BoardShape = "paddock" | "oval";

/** A point on a diorama board, in scene units: x right, y up, z towards the viewer. */
export type BoardPoint = readonly [number, number, number];

/**
 * How a Series' Journey diorama lays out its Locations (ADR-0003): the
 * board's shape, and where each of the Series' Locations stands on it.
 */
export interface BoardLayout {
  readonly series: SeriesId;
  readonly shape: BoardShape;
  /** Every Location of the Series, by Location ID. */
  readonly places: Readonly<Record<string, BoardPoint>>;
}

/** A group of Roles sharing one engineering or operational responsibility. */
export interface Department extends Sourced {
  readonly kind: "department";
  readonly id: string;
  readonly series: SeriesId;
  readonly name: string;
  readonly responsibility: Prose;
}

/** A person's job within a team of one Series. */
export interface Role extends Sourced {
  readonly kind: "role";
  readonly id: string;
  readonly series: SeriesId;
  readonly name: string;
  /** The ID of the one Department this Role belongs to. */
  readonly department: string;
  /** IDs of the Locations this Role works at. */
  readonly locations: readonly string[];
  /** IDs of comparable Roles in other Series. */
  readonly comparableTo: readonly string[];
  readonly summary: Prose;
}

/**
 * How much use a Component may see, and any per-season cap. It cites the
 * regulations that set it, which may differ from the Component's own sources.
 */
export interface Lifing {
  readonly summary: Prose;
  readonly sources: readonly Citation[];
}

/** A part within an Assembly. */
export interface Component extends Sourced {
  readonly kind: "component";
  readonly id: string;
  readonly series: SeriesId;
  /** The ID of the Assembly this Component belongs to. */
  readonly assembly: string;
  readonly name: string;
  readonly summary: Prose;
  /** Present only where the Component is lifed. */
  readonly lifing: Lifing | null;
}

/** A major, top-level part of a Reference Car. */
export interface Assembly extends Sourced {
  readonly kind: "assembly";
  readonly id: string;
  readonly series: SeriesId;
  /** The ID of the Class whose Reference Car this Assembly belongs to. */
  readonly class: ClassId;
  readonly name: string;
  /** The ID of the one Department that owns this Assembly. */
  readonly owner: string;
  readonly summary: Prose;
  readonly components: readonly Component[];
}

/** The subjects Deep Dives cover. */
export type DeepDiveSubject =
  "data-performance-engineering" | "strategy" | "simulation" | "lifing";

/** One section of a Deep Dive, which the Learner works through in order. */
export interface DeepDiveSection {
  readonly title: string;
  readonly body: Prose;
  /** IDs of the Components the section discusses, to see on the Reference Car (may be empty). */
  readonly components: readonly string[];
}

/**
 * An optional, in-depth branch off the Journey at the Locations where its
 * subject happens.
 */
export interface DeepDive extends Sourced {
  readonly kind: "deep-dive";
  readonly id: string;
  readonly series: SeriesId;
  readonly title: string;
  readonly subject: DeepDiveSubject;
  /** IDs of the Locations the Deep Dive branches off (at least one). */
  readonly locations: readonly string[];
  /** A short introduction, shown where the Deep Dive is offered and at its start. */
  readonly body: Prose;
  /** In reading order (at least one). */
  readonly sections: readonly DeepDiveSection[];
}

/** A single item of jargon, collected in the Dictionary. */
export interface Term extends Sourced {
  readonly kind: "term";
  readonly id: string;
  readonly series: SeriesId;
  readonly name: string;
  /** Other names people use for the same thing. */
  readonly alternativeNames: readonly string[];
  readonly definition: Prose;
}

/** The kinds of organisation in a Series' Ecosystem. */
export type EcosystemType = "sanctioning-body" | "manufacturer" | "supplier";

/** An organisation outside the team that shapes how it competes. */
export interface EcosystemEntity extends Sourced {
  readonly kind: "ecosystem";
  readonly id: string;
  readonly series: SeriesId;
  readonly type: EcosystemType;
  readonly name: string;
  readonly summary: Prose;
}

/** Every entity the catalogue can look up by ID, keyed by its kind. */
export interface EntitiesByKind {
  series: Series;
  "overview-section": OverviewSection;
  location: Location;
  department: Department;
  role: Role;
  assembly: Assembly;
  component: Component;
  "deep-dive": DeepDive;
  term: Term;
  ecosystem: EcosystemEntity;
}

/** The kind of an entity, such as `role` or `assembly`. */
export type EntityKind = keyof EntitiesByKind;

/** Any entity in the catalogue. */
export type Entity = EntitiesByKind[EntityKind];

/** A pointer to one entity, such as a place a Term is taught. */
export interface ContentRef {
  readonly kind: EntityKind;
  readonly id: string;
}

/**
 * All checked content, as the build hands it to the app. Plain data, so it
 * can be serialised into the bundle. Only the catalogue reads it.
 */
export interface ContentSet {
  readonly series: readonly Series[];
  readonly overviews: readonly SeriesOverview[];
  readonly locations: readonly Location[];
  readonly boards: readonly BoardLayout[];
  readonly departments: readonly Department[];
  readonly roles: readonly Role[];
  readonly assemblies: readonly Assembly[];
  readonly deepDives: readonly DeepDive[];
  readonly terms: readonly Term[];
  readonly ecosystem: readonly EcosystemEntity[];
}
