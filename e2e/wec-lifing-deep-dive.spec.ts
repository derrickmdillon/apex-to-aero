import { expect, test } from "@playwright/test";
import { openJourneyAt, walkToStage } from "./journey.ts";

test("the WEC lifing Deep Dive is offered at the garage and the factory, links to the sealed hybrid battery on the Hypercar and the body shell on the LMGT3 car, and returns to the factory", async ({
  page,
}) => {
  await openJourneyAt(page, "wec", "Garage");
  await expect(
    page.getByRole("button", { name: "Start: Lifing" })
  ).toBeVisible();

  await walkToStage(page, "Factory");
  await page.getByRole("button", { name: "Start: Lifing" }).click();
  await expect(
    page.getByRole("heading", { level: 1, name: "Lifing" })
  ).toBeVisible();
  await expect(
    page.getByRole("complementary", { name: "Sources for Lifing" })
  ).toContainText("Unconfirmed");

  const sections = page.getByRole("navigation", { name: "Deep Dive sections" });
  const onTheCar = page.getByRole("region", {
    name: "See it on the Reference Car",
  });

  await sections.getByRole("button", { name: /The sealed hybrid kit/ }).click();
  await onTheCar.getByRole("link", { name: /Battery/ }).click();
  await expect(page).toHaveURL(/\/car-explorer\/wec\/hypercar/);
  await expect(
    page
      .getByRole("region", { name: "Battery" })
      .getByRole("region", { name: "Lifing" })
  ).toContainText("sealed");
  await page.goBack();

  await sections
    .getByRole("button", { name: /Homologation over the years/ })
    .click();
  await onTheCar.getByRole("link", { name: /Body shell/ }).click();
  await expect(page).toHaveURL(/\/car-explorer\/wec\/lmgt3/);
  await expect(
    page
      .getByRole("list", { name: "Body and chassis Components" })
      .getByRole("button", { name: "Body shell" })
  ).toHaveAttribute("aria-pressed", "true");
  await page.goBack();

  await expect(
    page.getByRole("heading", { level: 2, name: "Homologation over the years" })
  ).toBeVisible();
  await page.getByRole("button", { name: /Finish Deep Dive/ }).click();
  await expect(
    page.getByRole("heading", { level: 1, name: "Factory" })
  ).toBeVisible();
  await expect(
    page.getByRole("button", { name: "Read again: Lifing" })
  ).toBeVisible();
});
