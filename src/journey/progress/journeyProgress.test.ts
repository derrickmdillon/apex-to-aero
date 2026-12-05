import { describe, expect, it } from "vitest";
import {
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
