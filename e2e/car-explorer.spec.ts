import { expect, test } from "@playwright/test";

test("a Learner opens the Car Explorer, explodes the car and opens an Assembly's panel", async ({
  page,
}) => {
  await page.goto("/");
  await page.getByRole("link", { name: /Car Explorer/ }).click();

  await expect(
    page.getByRole("heading", { level: 1, name: "Car Explorer" })
  ).toBeVisible();
  await expect(page.getByText(/stylised, unbranded/i)).toBeVisible();
  await expect(page.getByRole("status")).toBeHidden();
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

test("a Learner opens an Assembly into its Components and reads a Component's Lifing", async ({
  page,
}) => {
  await page.goto("/car-explorer");
  await expect(page.getByRole("status")).toBeHidden();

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
