import { describe, expect, it } from "vitest";
import {
  canOpen,
  currentLocation,
  journeyPath,
  journeyReducer,
  loadProgress,
  memoryStorage,
  saveProgress,
  SERIES_OVERVIEW,
  startProgress,
  webStorage,
  type JourneyEvent,
  type JourneyPath,
  type JourneyProgress,
} from "./index.ts";

const path = journeyPath("f1", ["f1/cockpit", "f1/garage"]);

function play(events: JourneyEvent[], from = startProgress()) {
  const step = journeyReducer(path);
  return events.reduce(step, from);
}

const next: JourneyEvent = { type: "next-pressed" };
const back: JourneyEvent = { type: "back-pressed" };

describe("following the Journey", () => {
  it("opens on the Series Overview, at no Location yet", () => {
    const progress = startProgress();
    expect(progress.current).toBe(SERIES_OVERVIEW);
    expect(currentLocation(progress)).toBeNull();
  });

  it("advances from the Series Overview to the first Location, then the next", () => {
    expect(currentLocation(play([next]))).toBe("f1/cockpit");
    expect(currentLocation(play([next, next]))).toBe("f1/garage");
  });

  it("stays at the last Location when asked to advance past it", () => {
    expect(currentLocation(play([next, next, next]))).toBe("f1/garage");
  });

  it("goes back one stage, and no further than the Series Overview", () => {
    expect(currentLocation(play([next, next, back]))).toBe("f1/cockpit");
    expect(play([next, back, back]).current).toBe(SERIES_OVERVIEW);
  });

  it("jumps to a stage already reached, but not to one ahead of the Learner", () => {
    const reachedGarage = play([next, next, back, back]);
    expect(
      currentLocation(
        play([{ type: "stage-chosen", stage: "f1/garage" }], reachedGarage)
      )
    ).toBe("f1/garage");

    expect(
      play([next, { type: "stage-chosen", stage: "f1/garage" }]).current
    ).toBe("f1/cockpit");
  });

  it("remembers the stages reached after going back", () => {
    expect(play([next, next, back, back]).reached).toEqual([
      SERIES_OVERVIEW,
      "f1/cockpit",
      "f1/garage",
    ]);
  });

  it("starts again from the Series Overview on reset", () => {
    const progress = play([next, next, { type: "reset-pressed" }]);
    expect(progress).toEqual(startProgress());
  });
});

describe("finishing the guided path", () => {
  const finish: JourneyEvent = { type: "finish-pressed" };

  it("is not finished until the Learner finishes at the last stage", () => {
    expect(play([next]).finished).toBe(false);
    expect(play([next, finish]).finished).toBe(false);
    expect(play([next, next, finish]).finished).toBe(true);
  });

  it("stays at the last stage when the Learner finishes", () => {
    expect(currentLocation(play([next, next, finish]))).toBe("f1/garage");
  });

  it("unlocks free roam: any stage of the Journey opens, even one added since", () => {
    const longer = journeyPath("f1", ["f1/cockpit", "f1/garage", "f1/factory"]);
    const finished = play([next, next, finish]);
    expect(canOpen(longer, finished, "f1/factory")).toBe(true);
    expect(
      currentLocation(
        journeyReducer(longer)(finished, {
          type: "stage-chosen",
          stage: "f1/factory",
        })
      )
    ).toBe("f1/factory");
  });

  it("keeps stages ahead closed before the Learner finishes", () => {
    expect(canOpen(path, play([next]), "f1/garage")).toBe(false);
    expect(canOpen(path, play([next]), "f1/cockpit")).toBe(true);
  });

  it("never opens a stage that isn't on the Journey", () => {
    const finished = play([next, next, finish]);
    expect(canOpen(path, finished, "f1/somewhere-else")).toBe(false);
    expect(
      play([{ type: "stage-chosen", stage: "f1/somewhere-else" }], finished)
        .current
    ).toBe("f1/garage");
  });

  it("locks free roam again when the Learner starts again", () => {
    const progress = play([next, next, finish, { type: "reset-pressed" }]);
    expect(progress.finished).toBe(false);
    expect(canOpen(path, progress, "f1/garage")).toBe(false);
  });
});

describe("saving progress", () => {
  function saveAndLoad(progress: JourneyProgress, onPath: JourneyPath = path) {
    const storage = memoryStorage();
    saveProgress(path, progress, storage);
    return loadProgress(onPath, storage);
  }

  it("brings a Learner back to where they were", () => {
    const progress = play([next, next, back]);
    expect(saveAndLoad(progress)).toEqual(progress);
  });

  it("keeps free roam unlocked for a Learner who finished", () => {
    const finished = play([next, next, { type: "finish-pressed" }, back]);
    expect(saveAndLoad(finished)).toEqual(finished);
    expect(saveAndLoad(finished).finished).toBe(true);
  });

  it("reads progress saved before finishing was recorded as not finished", () => {
    const storage = memoryStorage();
    storage.write(
      "apex-to-aero:journey:f1",
      JSON.stringify({
        version: 1,
        current: "f1/garage",
        reached: [SERIES_OVERVIEW, "f1/cockpit", "f1/garage"],
      })
    );
    expect(loadProgress(path, storage)).toEqual({
      current: "f1/garage",
      reached: [SERIES_OVERVIEW, "f1/cockpit", "f1/garage"],
      finished: false,
    });
  });

  it("starts a new Journey when nothing was saved", () => {
    expect(loadProgress(path, memoryStorage())).toEqual(startProgress());
  });

  it("keeps each Series' progress apart", () => {
    const storage = memoryStorage();
    saveProgress(path, play([next]), storage);
    const other = journeyPath("indycar", ["indycar/cockpit"]);
    expect(loadProgress(other, storage)).toEqual(startProgress());
  });

  it("starts a new Journey when the saved progress is unreadable", () => {
    const storage = memoryStorage();
    for (const saved of ["{not json", '"garage"', '{"current":3}']) {
      storage.write("apex-to-aero:journey:f1", saved);
      expect(loadProgress(path, storage)).toEqual(startProgress());
    }
  });

  it("drops stages the Journey no longer has, keeping the rest", () => {
    const shorter = journeyPath("f1", ["f1/cockpit"]);
    const loaded = saveAndLoad(play([next, next]), shorter);
    expect(loaded.reached).toEqual([SERIES_OVERVIEW, "f1/cockpit"]);
    expect(loaded.current).toBe(SERIES_OVERVIEW);
  });
});

describe("browser storage", () => {
  function workingStorage() {
    const items = new Map<string, string>();
    return {
      getItem: (key: string) => items.get(key) ?? null,
      setItem: (key: string, value: string) => void items.set(key, value),
      removeItem: (key: string) => void items.delete(key),
    };
  }

  function refusesWrites() {
    return {
      ...workingStorage(),
      setItem: () => {
        throw new Error("QuotaExceededError");
      },
    };
  }

  it("survives a reload: a new adapter over the same browser storage reads it back", () => {
    const browser = workingStorage();
    const progress = play([next, next]);
    saveProgress(
      path,
      progress,
      webStorage(() => browser)
    );
    expect(
      loadProgress(
        path,
        webStorage(() => browser)
      )
    ).toEqual(progress);
  });

  it("falls back to memory when browser storage is blocked", () => {
    const storage = webStorage(() => {
      throw new Error("SecurityError");
    });
    const progress = play([next]);
    saveProgress(path, progress, storage);
    expect(loadProgress(path, storage)).toEqual(progress);
  });

  it("falls back to memory when browser storage refuses to save", () => {
    const storage = webStorage(refusesWrites);
    const progress = play([next, next]);
    saveProgress(path, progress, storage);
    expect(loadProgress(path, storage)).toEqual(progress);
  });
});
