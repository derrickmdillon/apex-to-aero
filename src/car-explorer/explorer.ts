/**
 * The Car Explorer's state: whether the Reference Car is exploded, and which
 * part is highlighted and selected. Parts are named by Content Catalogue IDs,
 * an Assembly such as `f1/floor` or a Component such as `f1/floor/plank`, so
 * the 3D view and the parts tree share one selection.
 *
 * Selecting a part opens its Assembly: the Assembly's Components separate in
 * 3D and in the parts tree, and can be picked one by one. The open Assembly
 * is derived from the selection, so seeding `selected` with any part ID (for
 * example from a link) opens the right Assembly too.
 */

/** What the Car Explorer shows. */
export interface ExplorerState {
  /** Whether the Assemblies are pulled apart. */
  readonly exploded: boolean;
  /** The ID of the part under the pointer, if any. */
  readonly hovered: string | null;
  /** The ID of the part whose info panel is open, if any. */
  readonly selected: string | null;
}

/** Something the Learner did in the Car Explorer. */
export type ExplorerEvent =
  | { readonly type: "explode-toggled" }
  | { readonly type: "part-hovered"; readonly id: string }
  | { readonly type: "hover-ended"; readonly id: string }
  /** Picked in the 3D view or the parts tree: an Assembly or a Component. */
  | { readonly type: "part-picked"; readonly id: string }
  /** Steps back out one level: from a Component to its Assembly, then out. */
  | { readonly type: "background-clicked" }
  | { readonly type: "panel-closed" };

/** The Car Explorer as it opens: assembled, nothing selected. */
export const initialExplorer: ExplorerState = {
  exploded: false,
  hovered: null,
  selected: null,
};

/**
 * The Assembly a part belongs to, or the part itself if it is an Assembly.
 * Assembly IDs are `<series>/<assembly>`; a Component's ID adds its own name
 * (`<series>/<assembly>/<component>`), as the Content Catalogue defines.
 */
export function assemblyOf(partId: string): string {
  return partId.split("/").slice(0, 2).join("/");
}

/** Whether a part ID names a Component rather than an Assembly. */
export function isComponentId(partId: string): boolean {
  return assemblyOf(partId) !== partId;
}

/** The Assembly whose Components are shown, if any. */
export function openAssembly(state: ExplorerState): string | null {
  return state.selected === null ? null : assemblyOf(state.selected);
}

/** The Car Explorer after one event. */
export function explorerReducer(
  state: ExplorerState,
  event: ExplorerEvent
): ExplorerState {
  switch (event.type) {
    case "explode-toggled":
      return { ...state, exploded: !state.exploded };
    case "part-hovered":
      return { ...state, hovered: event.id };
    case "hover-ended":
      // The pointer may enter the next part before it leaves this one.
      return state.hovered === event.id ? { ...state, hovered: null } : state;
    case "part-picked":
      return { ...state, selected: event.id };
    case "background-clicked":
      return {
        ...state,
        selected:
          state.selected !== null && isComponentId(state.selected)
            ? assemblyOf(state.selected)
            : null,
      };
    case "panel-closed":
      return { ...state, selected: null };
  }
}
