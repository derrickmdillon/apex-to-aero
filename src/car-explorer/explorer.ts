/**
 * The Car Explorer's state: whether the Reference Car is exploded, and which
 * part is highlighted and selected. Parts are named by Content Catalogue IDs
 * (an Assembly such as `f1/floor`, later a Component such as
 * `f1/floor/plank`), so the 3D view and the parts tree share one selection.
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
  /** Picked in the 3D view or the parts tree. */
  | { readonly type: "part-picked"; readonly id: string }
  | { readonly type: "background-clicked" }
  | { readonly type: "panel-closed" };

/** The Car Explorer as it opens: assembled, nothing selected. */
export const initialExplorer: ExplorerState = {
  exploded: false,
  hovered: null,
  selected: null,
};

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
    case "panel-closed":
      return { ...state, selected: null };
  }
}
