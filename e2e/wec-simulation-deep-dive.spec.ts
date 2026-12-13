import { expect, test } from "@playwright/test";
import { openJourneyAt, walkToStage } from "./journey.ts";

test("the WEC simulation Deep Dive opens from the remote operations room, shows a Component on the Hypercar, returns to the remote operations room and is offered at the factory", async ({
  page,
}) => {
  await openJourneyAt(page, "wec", "Remote operations room");

  await page.getByRole("button", { name: "Start: Simulation" }).click();
  await expect(
    page.getByRole("heading", { level: 1, name: "Simulation" })
  ).toBeVisible();
  await expect(
    page.getByRole("complementary", { name: "Sources for Simulation" })
  ).toContainText("Unconfirmed");

  await page
    .getByRole("navigation", { name: "Deep Dive sections" })
    .getByRole("button", { name: /Simulators/ })
    .click();
  await page
    .getByRole("region", { name: "See it on the Reference Car" })
    .getByRole("link", { name: /Steering wheel/ })
    .click();
  await expect(page).toHaveURL(/\/car-explorer\/wec\/hypercar/);
  await expect(
    page
      .getByRole("list", { name: "Cockpit Components" })
      .getByRole("button", { name: "Steering wheel" })
  ).toHaveAttribute("aria-pressed", "true");

  await page.goBack();
  await expect(
    page.getByRole("heading", { level: 2, name: "Simulators" })
  ).toBeVisible();
  // From section 2 (Simulators) to the last of the five sections.
  for (const section of [3, 4, 5]) {
    await page.getByRole("button", { name: /^Next section/ }).click();
    await expect(page.getByText(`Section ${section} of 5`)).toBeVisible();
  }
  await page.getByRole("button", { name: /Finish Deep Dive/ }).click();

  await expect(
    page.getByRole("heading", { level: 1, name: "Remote operations room" })
  ).toBeVisible();
  await expect(
    page.getByRole("button", { name: "Read again: Simulation" })
  ).toBeVisible();

  await walkToStage(page, "Factory");
  await expect(
    page.getByRole("button", { name: "Read again: Simulation" })
  ).toBeVisible();
});
