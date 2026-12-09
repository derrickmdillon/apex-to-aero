import { expect, type Page } from "@playwright/test";

/**
 * How long a 3D stage may show "Preparing 3D…" before its first draw.
 *
 * The e2e browsers draw with software WebGL (SwiftShader), so the first draw
 * is CPU work: loading three.js, building the scene, compiling shaders and
 * rasterising a few hundred thousand triangles. That takes about 1.5 to 2
 * seconds on an idle machine and stretches past 6 seconds when several
 * worktrees run checks at once (issue #41), so the 5 second default is too
 * short. A first draw slower than this is a real regression.
 */
const FIRST_DRAW_TIMEOUT_MS = 15_000;

/** Waits for the 3D stage's first draw: its "Preparing 3D…" status is gone. */
export async function expectStageDrawn(page: Page) {
  await expect(page.getByRole("status")).toBeHidden({
    timeout: FIRST_DRAW_TIMEOUT_MS,
  });
}
