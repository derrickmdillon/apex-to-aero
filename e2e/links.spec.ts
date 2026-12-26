import { expect, test } from "@playwright/test";
import { openJourneyAt } from "./journey.ts";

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

test("in the NASCAR Cup Series, a Learner goes from an Assembly to its owning Department and back to another Assembly it owns", async ({
  page,
}) => {
  await page.goto("/car-explorer/nascar-cup");
  await page
    .getByRole("navigation", { name: "Parts" })
    .getByRole("button", { name: "Engine" })
    .click();

  await page
    .getByRole("region", { name: "Engine" })
    .getByRole("link", { name: /^Race Operations/ })
    .click();

  await expect(
    page.getByRole("heading", { level: 1, name: "Race Operations" })
  ).toBeVisible();
  await expect(
    page.getByText("NASCAR Cup Series Journey · Department")
  ).toBeVisible();
  const owned = page.getByRole("region", { name: "Assemblies it owns" });
  await expect(owned.getByRole("link", { name: "Engine" })).toBeVisible();

  await owned.getByRole("link", { name: "Wheels and tyres" }).click();

  await expect(page).toHaveURL(/\/car-explorer\/nascar-cup\?/);
  await expect(
    page
      .getByRole("navigation", { name: "Parts" })
      .getByRole("button", { name: "Wheels and tyres" })
  ).toHaveAttribute("aria-pressed", "true");
  await expect(
    page.getByRole("region", { name: "Wheels and tyres" })
  ).toContainText("Owned by Race Operations");
});

test("in IndyCar, a Learner goes from the garage to an Assembly its crew looks after, and back to the owning Department", async ({
  page,
}) => {
  await openJourneyAt(page, "indycar", "Garage and transporter");
  await expect(
    page.getByRole("link", { name: "Open the Car Explorer" })
  ).toHaveAttribute("href", "/car-explorer/indycar");
  await page.getByRole("link", { name: "Wheels and tyres" }).first().click();

  await expect(page).toHaveURL(/\/car-explorer\/indycar\?/);
  const panel = page.getByRole("region", { name: "Wheels and tyres" });
  await expect(panel).toContainText("Owned by Race Operations");
  await panel.getByRole("link", { name: /^Race Operations/ }).click();

  await expect(
    page.getByRole("heading", { level: 1, name: "Race Operations" })
  ).toBeVisible();
  await expect(
    page.getByText("IndyCar Series Journey · Department")
  ).toBeVisible();
});

test("in IndyCar, a Learner goes from the race shop to the Assemblies its Departments own, and back to their Departments", async ({
  page,
}) => {
  await openJourneyAt(page, "indycar", "Race shop");
  await expect(
    page.getByRole("link", { name: "Rear wing", exact: true }).first()
  ).toBeVisible();
  await page
    .getByRole("link", { name: "Aeroscreen", exact: true })
    .first()
    .click();

  const aeroscreen = page.getByRole("region", { name: "Aeroscreen" });
  await expect(aeroscreen).toContainText("Owned by Car Build");
  await page
    .getByRole("navigation", { name: "Parts" })
    .getByRole("button", { name: "Rear wing" })
    .click();
  await page
    .getByRole("region", { name: "Rear wing" })
    .getByRole("link", { name: /^Vehicle Performance/ })
    .click();

  await expect(
    page.getByRole("heading", { level: 1, name: "Vehicle Performance" })
  ).toBeVisible();
  await expect(
    page
      .getByRole("region", { name: "Assemblies it owns" })
      .getByRole("link", { name: "Rear wing" })
  ).toBeVisible();
});
