import { expect, test } from "@playwright/test";
import { openJourneyAt, walkToStage } from "./journey.ts";

test("the IndyCar lifing Deep Dive opens from the garage, shows the leased engine's Lifing on the IndyCar, returns to the garage and is offered at the race shop", async ({
  page,
}) => {
  await openJourneyAt(page, "indycar", "Garage and transporter");
  await page.getByRole("button", { name: "Start: Lifing" }).click();
  await expect(
    page.getByRole("heading", { level: 1, name: "Lifing" })
  ).toBeVisible();
  await expect(
    page.getByRole("complementary", { name: "Sources for Lifing" })
  ).toContainText("Unconfirmed");

  await page
    .getByRole("navigation", { name: "Deep Dive sections" })
    .getByRole("button", { name: /The leased engine/ })
    .click();
  await page
    .getByRole("region", { name: "See it on the Reference Car" })
    .getByRole("link", { name: /V6 engine/ })
    .click();
  await expect(page).toHaveURL(/\/car-explorer\/indycar/);
  await expect(
    page
      .getByRole("region", { name: "V6 engine" })
      .getByRole("region", { name: "Lifing" })
  ).toContainText("10,000 miles");
  await page.goBack();
  await expect(
    page.getByRole("heading", { level: 2, name: /The leased engine/ })
  ).toBeVisible();

  const nextSection = page.getByRole("button", { name: /^Next section/ });
  while (await nextSection.isVisible()) {
    await nextSection.click();
  }
  await page.getByRole("button", { name: /Finish Deep Dive/ }).click();
  await expect(
    page.getByRole("heading", { level: 1, name: "Garage and transporter" })
  ).toBeVisible();
  await expect(
    page.getByRole("button", { name: "Read again: Lifing" })
  ).toBeVisible();

  await walkToStage(page, "Race shop");
  await expect(
    page.getByRole("button", { name: "Read again: Lifing" })
  ).toBeVisible();
  await expect(
    page.getByRole("button", { name: "Start: Simulation" })
  ).toBeVisible();
});
