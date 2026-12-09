import { expect, type Page } from "@playwright/test";

/**
 * Walks the Journey on screen forward, Next by Next, as a Learner would,
 * until it reaches the stage titled `stage`. Each step waits for the stage
 * it leads to.
 */
export async function walkToStage(page: Page, stage: string) {
  const next = page.getByRole("button", { name: /^Next: / });
  for (;;) {
    const label = await next.getAttribute("aria-label");
    const reached = label?.replace(/^Next: /, "");
    if (reached === undefined) {
      throw new Error(`The Journey has no Next button before "${stage}"`);
    }
    await next.click();
    await expect(
      page.getByRole("heading", { level: 1, name: reached })
    ).toBeVisible();
    if (reached === stage) return;
  }
}

/** Opens a Series' Journey and walks it to the stage titled `stage`. */
export async function openJourneyAt(page: Page, series: string, stage: string) {
  await page.goto(`/journey/${series}`);
  await walkToStage(page, stage);
}
