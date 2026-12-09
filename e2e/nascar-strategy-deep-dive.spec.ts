import { expect, test } from "@playwright/test";
import { openJourneyAt, walkToStage } from "./journey.ts";

test("the NASCAR Cup Series strategy Deep Dive is offered at the pit box, the spotter stand and the war room, points to the NASCAR Cup Series car, and is recorded as completed", async ({
  page,
}) => {
  await openJourneyAt(page, "nascar-cup", "Pit box");
  await expect(
    page.getByRole("button", { name: "Start: Strategy" })
  ).toBeVisible();

  await walkToStage(page, "Spotter stand");
  await expect(
    page.getByRole("button", { name: "Start: Strategy" })
  ).toBeVisible();

  await walkToStage(page, "War room");
  await page.getByRole("button", { name: "Start: Strategy" }).click();
  await expect(
    page.getByRole("heading", { level: 1, name: "Strategy" })
  ).toBeVisible();
  await expect(
    page
      .getByRole("region", { name: "See it on the Reference Car" })
      .getByRole("link", { name: "Tyres" })
  ).toHaveAttribute("href", /\/car-explorer\/nascar-cup/);

  const nextSection = page.getByRole("button", { name: /^Next section/ });
  while (await nextSection.isVisible()) {
    await nextSection.click();
  }
  await page.getByRole("button", { name: /Finish Deep Dive/ }).click();

  await expect(
    page.getByRole("heading", { level: 1, name: "War room" })
  ).toBeVisible();
  await expect(
    page.getByRole("button", { name: "Read again: Strategy" })
  ).toBeVisible();
  const progress = page.getByRole("navigation", { name: "Journey progress" });
  await expect(
    progress.getByRole("listitem").filter({ hasText: /^Strategy / })
  ).toContainText("Completed");
});
