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

test("a WEC Role links to a comparable Formula 1 Role, which links back", async ({
  page,
}) => {
  await openJourneyAt(page, "wec", "Pit wall");

  await page
    .getByRole("article", { name: "Car Engineer", exact: true })
    .getByRole("link", { name: "Race Engineer, Formula 1" })
    .click();

  await expect(
    page.getByRole("heading", { level: 1, name: "Trackside Engineering" })
  ).toBeVisible();
  await expect(page.getByText("Formula 1 Journey · Department")).toBeVisible();
  await expect(
    page.getByRole("link", {
      name: "Car Engineer, FIA World Endurance Championship",
    })
  ).toBeVisible();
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

test("the WEC Journey ends in its Ecosystem, with both Sanctioning Bodies, and then unlocks free roam of every Location", async ({
  page,
}) => {
  await openJourneyAt(page, "wec", "Factory");
  await expect(
    page.getByRole("heading", { name: "Technical Director", exact: true })
  ).toBeVisible();
  await walkToStage(page, "Ecosystem");
  for (const heading of ["Sanctioning Bodies", "Manufacturers", "Suppliers"]) {
    await expect(
      page.getByRole("heading", { level: 2, name: heading })
    ).toBeVisible();
  }
  await expect(
    page.getByRole("heading", { name: "LMDh chassis makers" })
  ).toBeVisible();
  await expectStageDrawn(page);

  await page.getByRole("button", { name: /Finish the Journey/ }).click();
  await expect(page.getByText(/Free roam/)).toBeVisible();
  const progress = page.getByRole("navigation", { name: "Journey progress" });
  for (const stage of await progress.getByRole("button").all()) {
    await expect(stage).toBeEnabled();
  }
  await progress
    .getByRole("button", { name: /^\d+\. Remote operations room$/ })
    .click();
  await expect(
    page.getByRole("heading", { level: 1, name: "Remote operations room" })
  ).toBeVisible();

  await page.goto("/journey/wec?location=wec%2Ffactory");
  await expect(
    page.getByRole("heading", { level: 1, name: "Factory" })
  ).toBeVisible();
  await expect(page.getByRole("alert")).toBeHidden();
});
