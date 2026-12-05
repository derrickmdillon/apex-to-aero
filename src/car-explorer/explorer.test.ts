import { describe, expect, it } from "vitest";
import {
  explorerReducer,
  initialExplorer,
  type ExplorerEvent,
} from "./explorer.ts";

function after(...events: ExplorerEvent[]) {
  return events.reduce(explorerReducer, initialExplorer);
}

describe("the Car Explorer", () => {
  it("keeps the highlight on the new part when the pointer moves straight from one part to another", () => {
    const state = after(
      { type: "part-hovered", id: "f1/floor" },
      { type: "part-hovered", id: "f1/front-wing" },
      { type: "hover-ended", id: "f1/floor" }
    );

    expect(state.hovered).toBe("f1/front-wing");
  });

  it("drops the highlight when the pointer leaves the highlighted part", () => {
    const state = after(
      { type: "part-hovered", id: "f1/floor" },
      { type: "hover-ended", id: "f1/floor" }
    );

    expect(state.hovered).toBeNull();
  });

  it("selects the same part whether it is picked in 3D or in the parts tree, and keeps it through explode and assemble", () => {
    const state = after(
      { type: "part-picked", id: "f1/power-unit" },
      { type: "explode-toggled" },
      { type: "explode-toggled" }
    );

    expect(state.selected).toBe("f1/power-unit");
    expect(state.exploded).toBe(false);
  });

  it("clears the selection when the Learner clicks empty space or closes the panel", () => {
    const picked: ExplorerEvent = { type: "part-picked", id: "f1/floor" };

    expect(after(picked, { type: "background-clicked" }).selected).toBeNull();
    expect(after(picked, { type: "panel-closed" }).selected).toBeNull();
  });
});
