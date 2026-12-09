import { expect, test } from "@playwright/test";
import { expectStageDrawn } from "./stage.ts";

test("a Learner opens the Car Explorer, explodes the car and opens an Assembly's panel", async ({
  page,
}) => {
  await page.goto("/");
  await page.getByRole("link", { name: /F1 Car Explorer/ }).click();

  await expect(
    page.getByRole("heading", { level: 1, name: "Car Explorer" })
  ).toBeVisible();
  await expect(page.getByText(/stylised, unbranded/i)).toBeVisible();
  await expectStageDrawn(page);
  await expect(page.getByRole("alert")).toBeHidden();

  const explode = page.getByRole("button", { name: "Explode" });
  await explode.click();
  await expect(explode).toHaveAttribute("aria-pressed", "true");

  const parts = page.getByRole("navigation", { name: "Parts" });
  const floor = parts.getByRole("button", { name: "Floor", exact: true });
  await floor.click();
  await expect(floor).toHaveAttribute("aria-pressed", "true");

  const panel = page.getByRole("region", { name: "Floor" });
  await expect(panel).toContainText("Owned by Aerodynamics");
  const sources = panel.getByRole("complementary", {
    name: "Sources for Floor",
  });
  await expect(sources.getByText("Unconfirmed")).toBeVisible();
  await expect(sources.getByRole("link").first()).toHaveAttribute(
    "href",
    /^https:\/\//
  );

  await panel.getByRole("button", { name: "Close" }).click();
  await expect(panel).toBeHidden();
  await expect(floor).toHaveAttribute("aria-pressed", "false");
});

test("a Learner opens the NASCAR Cup Series Car Explorer and selects an Assembly, told its setup and sourcing", async ({
  page,
}) => {
  await page.goto("/");
  await page
    .getByRole("link", { name: /NASCAR Cup Series Car Explorer/ })
    .click();

  await expect(
    page.getByRole("heading", { level: 1, name: "Car Explorer" })
  ).toBeVisible();
  await expect(
    page.getByText("NASCAR Cup Series · Reference Car")
  ).toBeVisible();
  await expect(
    page.getByText(/^Shown in its short track and road course setup/)
  ).toBeVisible();
  await expectStageDrawn(page);
  await expect(page.getByRole("alert")).toBeHidden();

  const parts = page.getByRole("navigation", { name: "Parts" });
  const spoiler = parts.getByRole("button", { name: "Rear spoiler" });
  await spoiler.click();
  await expect(spoiler).toHaveAttribute("aria-pressed", "true");

  const panel = page.getByRole("region", { name: "Rear spoiler" });
  await expect(panel).toContainText("Owned by Vehicle Performance");
  await expect(panel).toContainText("short track and road course setup");
  await expect(panel).toContainText("Single source");
});

test("a Learner opens an Assembly into its Components and reads a Component's Lifing", async ({
  page,
}) => {
  await page.goto("/car-explorer");
  await expectStageDrawn(page);

  const parts = page.getByRole("navigation", { name: "Parts" });
  await expect(
    parts.getByRole("list", { name: "Power unit Components" })
  ).toBeHidden();
  await parts.getByRole("button", { name: "Power unit" }).click();

  const components = parts.getByRole("list", {
    name: "Power unit Components",
  });
  const turbo = components.getByRole("button", { name: "Turbocharger" });
  await turbo.click();
  await expect(turbo).toHaveAttribute("aria-pressed", "true");

  const panel = page.getByRole("region", { name: "Turbocharger" });
  await expect(panel).toContainText("Component · Power unit");
  const lifing = panel.getByRole("region", { name: "Lifing" });
  await expect(lifing).toContainText("grid penalt");
  await expect(
    lifing
      .getByRole("complementary", { name: "Sources for Turbocharger Lifing" })
      .getByRole("link", { name: /Section B: Sporting/ })
  ).toHaveAttribute("href", /^https:\/\/www\.fia\.com\//);
  await expect(
    panel
      .getByRole("complementary", {
        name: "Sources for Turbocharger",
        exact: true,
      })
      .getByText("Unconfirmed")
  ).toBeVisible();

  await panel.getByRole("button", { name: "Back to Power unit" }).click();
  await expect(page.getByRole("region", { name: "Power unit" })).toBeVisible();
  await expect(components).toBeVisible();

  await parts.getByRole("button", { name: "Front wing" }).click();
  await expect(components).toBeHidden();
  const wing = parts.getByRole("list", { name: "Front wing Components" });
  await wing.getByRole("button", { name: "Flaps" }).click();
  await expect(
    page.getByRole("region", { name: "Flaps" }).getByRole("region", {
      name: "Lifing",
    })
  ).toBeHidden();
});
