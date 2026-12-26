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

test("a Learner opens the WEC Car Explorer on the Hypercar and selects an Assembly", async ({
  page,
}) => {
  await page.goto("/");
  await page.getByRole("link", { name: /WEC Car Explorer/ }).click();

  await expect(page).toHaveURL(/\/car-explorer\/wec$/);
  await expect(
    page.getByText(
      "FIA World Endurance Championship · Hypercar · Reference Car"
    )
  ).toBeVisible();
  await expectStageDrawn(page);
  await expect(page.getByRole("alert")).toBeHidden();

  const parts = page.getByRole("navigation", { name: "Parts" });
  const hybrid = parts.getByRole("button", { name: "Hybrid system" });
  await hybrid.click();
  await expect(hybrid).toHaveAttribute("aria-pressed", "true");

  const panel = page.getByRole("region", { name: "Hybrid system" });
  await expect(panel).toContainText("Owned by Powertrain and Hybrid");
  await expect(panel).toContainText("sealed kit");
});

test("a Learner follows a WEC Assembly link to the Hypercar with that Assembly selected", async ({
  page,
}) => {
  await page.goto("/car-explorer/wec/hypercar?assembly=wec/bodywork");

  await expect(
    page.getByText(
      "FIA World Endurance Championship · Hypercar · Reference Car"
    )
  ).toBeVisible();
  const bodywork = page
    .getByRole("navigation", { name: "Parts" })
    .getByRole("button", { name: "Bodywork" });
  await expect(bodywork).toHaveAttribute("aria-pressed", "true");
  await expect(page.getByRole("region", { name: "Bodywork" })).toContainText(
    "Owned by Aerodynamics"
  );
});

test("a Learner switches the WEC Car Explorer from the Hypercar to the LMGT3 car and selects an Assembly", async ({
  page,
}) => {
  await page.goto("/car-explorer/wec");
  const classes = page.getByRole("navigation", { name: "Classes" });
  await expect(classes.getByRole("link", { name: "Hypercar" })).toHaveAttribute(
    "aria-current",
    "page"
  );

  await classes.getByRole("link", { name: "LMGT3" }).click();

  await expect(page).toHaveURL(/\/car-explorer\/wec\/lmgt3$/);
  await expect(
    page.getByText("FIA World Endurance Championship · LMGT3 · Reference Car")
  ).toBeVisible();
  await expect(classes.getByRole("link", { name: "LMGT3" })).toHaveAttribute(
    "aria-current",
    "page"
  );
  await expectStageDrawn(page);
  await expect(page.getByRole("alert")).toBeHidden();

  const parts = page.getByRole("navigation", { name: "Parts" });
  await expect(
    parts.getByRole("button", { name: "Hybrid system" })
  ).toBeHidden();
  const engine = parts.getByRole("button", { name: "Engine", exact: true });
  await engine.click();
  await expect(engine).toHaveAttribute("aria-pressed", "true");
  const panel = page.getByRole("region", { name: "Engine" });
  await expect(panel).toContainText("Owned by Powertrain and Hybrid");
  await expect(panel).toContainText("power step");
});

test("a Learner follows a WEC LMGT3 Assembly link to the LMGT3 car with that Assembly selected", async ({
  page,
}) => {
  await page.goto(
    "/car-explorer/wec/lmgt3?assembly=wec/lmgt3-wheels-and-tyres"
  );

  await expect(
    page.getByText("FIA World Endurance Championship · LMGT3 · Reference Car")
  ).toBeVisible();
  const wheels = page
    .getByRole("navigation", { name: "Parts" })
    .getByRole("button", { name: "Wheels and tyres" });
  await expect(wheels).toHaveAttribute("aria-pressed", "true");
  await expect(
    page.getByRole("region", { name: "Wheels and tyres" })
  ).toContainText("Owned by Trackside Engineering");
});

test("a Learner sees no class switcher in a Series with one Class", async ({
  page,
}) => {
  for (const path of [
    "/car-explorer/f1",
    "/car-explorer/indycar",
    "/car-explorer/nascar-cup",
  ]) {
    await page.goto(path);
    await expect(
      page.getByRole("heading", { level: 1, name: "Car Explorer" })
    ).toBeVisible();
    await expect(page.getByRole("navigation", { name: "Classes" })).toHaveCount(
      0
    );
  }
});

test("a Learner opens the IndyCar Car Explorer, told its superspeedway setup, and selects the aeroscreen", async ({
  page,
}) => {
  await page.goto("/");
  await page.getByRole("link", { name: /IndyCar Car Explorer/ }).click();

  await expect(page).toHaveURL(/\/car-explorer\/indycar$/);
  await expect(page.getByText("IndyCar Series · Reference Car")).toBeVisible();
  await expect(page.getByText(/parts of an IndyCar Series car/)).toBeVisible();
  await expect(
    page.getByText(/^Shown in its superspeedway setup/)
  ).toBeVisible();
  await expectStageDrawn(page);
  await expect(page.getByRole("alert")).toBeHidden();

  const parts = page.getByRole("navigation", { name: "Parts" });
  const aeroscreen = parts.getByRole("button", { name: "Aeroscreen" });
  await aeroscreen.click();
  await expect(aeroscreen).toHaveAttribute("aria-pressed", "true");
  await expect(page.getByRole("region", { name: "Aeroscreen" })).toContainText(
    "Owned by Car Build"
  );
});
