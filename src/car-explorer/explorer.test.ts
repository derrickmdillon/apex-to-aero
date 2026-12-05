import { describe, expect, it } from "vitest";
import {
  explorerReducer,
  initialExplorer,
  openAssembly,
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

describe("opening an Assembly into its Components", () => {
  it("opens an Assembly when the Learner picks it, and keeps it open while they pick its Components", () => {
    const assembly = after({ type: "part-picked", id: "f1/floor" });
    const component = after(
      { type: "part-picked", id: "f1/floor" },
      { type: "part-picked", id: "f1/floor/plank" }
    );

    expect(openAssembly(assembly)).toBe("f1/floor");
    expect(openAssembly(component)).toBe("f1/floor");
    expect(component.selected).toBe("f1/floor/plank");
  });

  it("opens a Component's Assembly when the Component is selected straight away", () => {
    const state = after({
      type: "part-picked",
      id: "f1/power-unit/turbocharger",
    });

    expect(openAssembly(state)).toBe("f1/power-unit");
  });

  it("has no Assembly open while nothing is selected", () => {
    expect(openAssembly(initialExplorer)).toBeNull();
  });

  it("steps back out one level each time the Learner clicks empty space", () => {
    const picked: ExplorerEvent = { type: "part-picked", id: "f1/floor/plank" };
    const clicked: ExplorerEvent = { type: "background-clicked" };

    expect(after(picked, clicked).selected).toBe("f1/floor");
    expect(after(picked, clicked, clicked).selected).toBeNull();
    expect(openAssembly(after(picked, clicked, clicked))).toBeNull();
  });

  it("closes the Assembly altogether when the Learner closes a Component's panel", () => {
    const state = after(
      { type: "part-picked", id: "f1/floor/plank" },
      { type: "panel-closed" }
    );

    expect(state.selected).toBeNull();
    expect(openAssembly(state)).toBeNull();
  });
});
