import { expect, test } from "@playwright/test";
import { openJourneyAt, walkToStage } from "./journey.ts";
import { expectStageDrawn } from "./stage.ts";

test("a Learner starts the IndyCar Journey from the landing page, at its Series Overview, and walks from the cockpit to the spotter stand", async ({
  page,
}) => {
  await page.goto("/");
  await page.getByRole("link", { name: /IndyCar Journey/ }).click();
  await expect(page).toHaveURL(/\/journey\/indycar$/);
  await expect(
    page.getByRole("heading", {
      level: 1,
      name: "How the IndyCar Series works",
    })
  ).toBeVisible();
  await expect(page.getByText("2026 Regulation Era")).toBeVisible();

  await walkToStage(page, "Car and cockpit");
  await expect(
    page.getByRole("heading", { name: "Driver", exact: true })
  ).toBeVisible();
  const sources = page.getByRole("complementary", {
    name: "Sources for Driver",
    exact: true,
  });
  await expect(sources.getByText("Unconfirmed")).toBeVisible();
  await expectStageDrawn(page);

  await walkToStage(page, "Garage and transporter");
  await expect(
    page.getByRole("heading", { name: "Chief Mechanic", exact: true })
  ).toBeVisible();
  await expect(
    page.getByRole("heading", { name: "Race Operations" })
  ).toBeVisible();
  await expectStageDrawn(page);

  await walkToStage(page, "Timing stand");
  await expect(
    page.getByRole("heading", { name: "Strategist", exact: true })
  ).toBeVisible();
  await expect(
    page.getByRole("heading", { name: "Trackside Engineering" })
  ).toBeVisible();

  await walkToStage(page, "Spotter stand");
  await expect(
    page.getByRole("heading", { name: "Spotter", exact: true })
  ).toBeVisible();
  await expectStageDrawn(page);
  await expect(page.getByRole("alert")).toBeHidden();
});

test("the series chooser switches to IndyCar and back, keeping each Series' Journey where the Learner left it", async ({
  page,
}) => {
  await openJourneyAt(page, "indycar", "Car and cockpit");
  const chooser = page.getByRole("navigation", { name: "Series" });
  await expect(chooser.getByRole("link", { name: "IndyCar" })).toHaveAttribute(
    "aria-current",
    "true"
  );

  await chooser.getByRole("link", { name: "F1" }).click();
  await expect(
    page.getByRole("heading", { level: 1, name: "How Formula 1 works" })
  ).toBeVisible();

  await chooser.getByRole("link", { name: "IndyCar" }).click();
  await expect(page).toHaveURL(/\/journey\/indycar$/);
  await expect(
    page.getByRole("heading", { level: 1, name: "Car and cockpit" })
  ).toBeVisible();
});

test("an IndyCar Role links to a comparable NASCAR Cup Series Role, which links back", async ({
  page,
}) => {
  await openJourneyAt(page, "indycar", "Spotter stand");

  await page
    .getByRole("article", { name: "Spotter", exact: true })
    .getByRole("link", { name: "Spotter, NASCAR Cup Series" })
    .click();

  await expect(
    page.getByText("NASCAR Cup Series Journey · Department")
  ).toBeVisible();
  await expect(
    page.getByRole("link", { name: "Spotter, IndyCar Series" })
  ).toBeVisible();
});
