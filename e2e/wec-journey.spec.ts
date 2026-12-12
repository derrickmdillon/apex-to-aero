import { expect, test } from "@playwright/test";
import { openJourneyAt, walkToStage } from "./journey.ts";
import { expectStageDrawn } from "./stage.ts";

test("the WEC Journey opens at its Series Overview and walks to the cockpit and the garage", async ({
  page,
}) => {
  await page.goto("/journey/wec");
  await expect(
    page.getByRole("heading", {
      level: 1,
      name: "How WEC works",
    })
  ).toBeVisible();

  await walkToStage(page, "Car and cockpit");
  await expect(
    page.getByRole("heading", { name: "Driver", exact: true })
  ).toBeVisible();
  await expectStageDrawn(page);

  await walkToStage(page, "Garage");
  await expect(
    page.getByRole("heading", { name: "Mechanic", exact: true })
  ).toBeVisible();
  await expect(
    page.getByRole("heading", { name: "Race Operations" })
  ).toBeVisible();
  const sources = page.getByRole("complementary", {
    name: "Sources for Mechanic",
    exact: true,
  });
  await expect(sources.getByText("Unconfirmed")).toBeVisible();
  await expect(page.getByRole("alert")).toBeHidden();
});

test("the WEC Journey continues from the garage to the pit wall, the engineering office and the driver room", async ({
  page,
}) => {
  await openJourneyAt(page, "wec", "Garage");

  await walkToStage(page, "Pit wall");
  await expect(
    page.getByRole("heading", { name: "Car Engineer", exact: true })
  ).toBeVisible();
  await expectStageDrawn(page);

  await walkToStage(page, "Engineering office");
  await expect(
    page.getByRole("heading", { name: "Hybrid / Energy Engineer", exact: true })
  ).toBeVisible();
  await expectStageDrawn(page);

  await walkToStage(page, "Driver room");
  await expect(
    page.getByRole("heading", {
      name: "Physio / Performance Coach",
      exact: true,
    })
  ).toBeVisible();
  await expectStageDrawn(page);
  await expect(page.getByRole("alert")).toBeHidden();
});

test("the series chooser switches to WEC and back, keeping each Series' Journey where the Learner left it", async ({
  page,
}) => {
  await openJourneyAt(page, "wec", "Garage");
  const chooser = page.getByRole("navigation", { name: "Series" });
  await expect(chooser.getByRole("link", { name: "WEC" })).toHaveAttribute(
    "aria-current",
    "true"
  );

  await chooser.getByRole("link", { name: "F1" }).click();
  await expect(page).toHaveURL(/\/journey\/f1$/);
  await expect(
    page.getByRole("heading", { level: 1, name: "How Formula 1 works" })
  ).toBeVisible();

  await chooser.getByRole("link", { name: "WEC" }).click();
  await expect(page).toHaveURL(/\/journey\/wec$/);
  await expect(
    page.getByRole("heading", { level: 1, name: "Garage" })
  ).toBeVisible();
});
