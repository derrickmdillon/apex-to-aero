import { expect, test } from "@playwright/test";

test("the NASCAR Cup Series strategy Deep Dive is offered at the pit box, the spotter stand and the war room, points to the NASCAR car, and is recorded as completed", async ({
  page,
}) => {
  await page.goto("/journey/nascar-cup");
  for (const stage of ["Car and cockpit", "Garage and hauler", "Pit box"]) {
    await page.getByRole("button", { name: `Next: ${stage}` }).click();
  }
  await expect(
    page.getByRole("button", { name: "Start: Strategy" })
  ).toBeVisible();

  await page.getByRole("button", { name: "Next: Spotter stand" }).click();
  await expect(
    page.getByRole("button", { name: "Start: Strategy" })
  ).toBeVisible();

  await page.getByRole("button", { name: "Next: War room" }).click();
  await page.getByRole("button", { name: "Start: Strategy" }).click();
  await expect(
    page.getByRole("heading", { level: 1, name: "Strategy" })
  ).toBeVisible();
  await expect(
    page
      .getByRole("region", { name: "See it on the Reference Car" })
      .getByRole("link", { name: "Tyres" })
  ).toHaveAttribute("href", /\/car-explorer\/nascar-cup/);

  while (
    await page.getByRole("button", { name: /^Next section/ }).isVisible()
  ) {
    await page.getByRole("button", { name: /^Next section/ }).click();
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
