import { expect, test } from "@playwright/test";

test("a Learner opens the Car Explorer from the car and cockpit Location", async ({
  page,
}) => {
  await page.goto("/journey/f1");
  await page.getByRole("button", { name: "Next: Car and cockpit" }).click();
  await expect(
    page.getByRole("heading", { level: 1, name: "Car and cockpit" })
  ).toBeVisible();

  await page.getByRole("link", { name: "Open the Car Explorer" }).click();

  await expect(
    page.getByRole("heading", { level: 1, name: "Car Explorer" })
  ).toBeVisible();
});

test("a Learner goes from an Assembly to its owning Department and back to another Assembly it owns", async ({
  page,
}) => {
  await page.goto("/car-explorer");
  await page
    .getByRole("navigation", { name: "Parts" })
    .getByRole("button", { name: "Floor" })
    .click();

  await page
    .getByRole("region", { name: "Floor" })
    .getByRole("link", { name: /^Aerodynamics/ })
    .click();

  await expect(
    page.getByRole("heading", { level: 1, name: "Aerodynamics" })
  ).toBeVisible();
  const owned = page.getByRole("region", { name: "Assemblies it owns" });
  await expect(owned.getByRole("link", { name: "Floor" })).toBeVisible();
  await expect(
    page.getByRole("complementary", { name: "Sources for Aerodynamics" })
  ).toContainText("Unconfirmed");

  await owned.getByRole("link", { name: "Front wing" }).click();

  await expect(
    page.getByRole("heading", { level: 1, name: "Car Explorer" })
  ).toBeVisible();
  await expect(
    page
      .getByRole("navigation", { name: "Parts" })
      .getByRole("button", { name: "Front wing" })
  ).toHaveAttribute("aria-pressed", "true");
  await expect(page.getByRole("region", { name: "Front wing" })).toContainText(
    "Owned by Aerodynamics"
  );
});

test("a Department link leaves the Learner's place in the Journey unchanged", async ({
  page,
}) => {
  await page.goto("/journey/f1");
  await page.getByRole("button", { name: "Next: Car and cockpit" }).click();
  await expect(
    page.getByRole("heading", { level: 1, name: "Car and cockpit" })
  ).toBeVisible();

  await page.goto("/journey/f1?department=f1%2Fpower-unit");
  await expect(
    page.getByRole("heading", { level: 1, name: "Power Unit" })
  ).toBeVisible();
  await page.getByRole("link", { name: "Continue the Journey" }).click();

  await expect(
    page.getByRole("heading", { level: 1, name: "Car and cockpit" })
  ).toBeVisible();
});

test("a link to a Component opens the Car Explorer with it selected and its Assembly opened out", async ({
  page,
}) => {
  await page.goto("/car-explorer?component=f1%2Ffloor%2Fplank");

  await expect(
    page
      .getByRole("list", { name: "Floor Components" })
      .getByRole("button", { name: "Plank" })
  ).toHaveAttribute("aria-pressed", "true");
  const panel = page.getByRole("region", { name: "Plank" });
  await expect(panel).toContainText("Component · Floor");
  await expect(panel.getByRole("region", { name: "Lifing" })).toContainText(
    "8 mm"
  );
});
