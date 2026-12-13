import { expect, test } from "@playwright/test";
import { openJourneyAt, walkToStage } from "./journey.ts";

test("the WEC strategy Deep Dive opens from the pit wall, covers Full Course Yellow, Slow Zones and the Safety Car, points to the WEC cars, and returns to the pit wall", async ({
  page,
}) => {
  await openJourneyAt(page, "wec", "Pit wall");
  await page.getByRole("button", { name: "Start: Strategy" }).click();
  await expect(
    page.getByRole("heading", { level: 1, name: "Strategy" })
  ).toBeVisible();
  await expect(
    page.getByRole("complementary", { name: "Sources for Strategy" })
  ).toContainText("Unconfirmed");

  const sections = page.getByRole("navigation", { name: "Deep Dive sections" });
  for (const title of [
    "Full Course Yellow and Slow Zones",
    "The Safety Car",
    "Tyres and double stints",
  ]) {
    await sections
      .getByRole("button", { name: new RegExp(`\\d+\\. ${title}$`) })
      .click();
    await expect(
      page.getByRole("heading", { level: 2, name: title })
    ).toBeVisible();
  }
  await expect(
    page
      .getByRole("region", { name: "See it on the Reference Car" })
      .getByRole("link")
      .first()
  ).toHaveAttribute("href", /\/car-explorer\/wec/);

  const nextSection = page.getByRole("button", { name: /^Next section/ });
  while (await nextSection.isVisible()) {
    await nextSection.click();
  }
  await page.getByRole("button", { name: /Finish Deep Dive/ }).click();

  await expect(
    page.getByRole("heading", { level: 1, name: "Pit wall" })
  ).toBeVisible();
  await expect(
    page.getByRole("button", { name: "Read again: Strategy" })
  ).toBeVisible();
});

test("the WEC data and performance engineering Deep Dive opens from the engineering office, shows the data logger on the Hypercar, and returns to the engineering office", async ({
  page,
}) => {
  await openJourneyAt(page, "wec", "Garage");
  await expect(
    page.getByRole("button", {
      name: "Start: Data and performance engineering",
    })
  ).toBeVisible();

  await walkToStage(page, "Engineering office");
  await expect(
    page.getByRole("button", { name: "Start: Strategy" })
  ).toBeVisible();
  await page
    .getByRole("button", { name: "Start: Data and performance engineering" })
    .click();
  await expect(
    page.getByRole("heading", {
      level: 1,
      name: "Data and performance engineering",
    })
  ).toBeVisible();

  await page
    .getByRole("region", { name: "See it on the Reference Car" })
    .getByRole("link", { name: /Data logger/ })
    .click();
  await expect(
    page
      .getByRole("list", { name: "Electronics Components" })
      .getByRole("button", { name: "Data logger" })
  ).toHaveAttribute("aria-pressed", "true");
  await page.goBack();

  const nextSection = page.getByRole("button", { name: /^Next section/ });
  while (await nextSection.isVisible()) {
    await nextSection.click();
  }
  await page.getByRole("button", { name: /Finish Deep Dive/ }).click();
  await expect(
    page.getByRole("heading", { level: 1, name: "Engineering office" })
  ).toBeVisible();
  await expect(
    page.getByRole("button", {
      name: "Read again: Data and performance engineering",
    })
  ).toBeVisible();
});
