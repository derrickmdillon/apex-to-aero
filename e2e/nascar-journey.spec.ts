import { expect, test } from "@playwright/test";
import { expectStageDrawn } from "./stage.ts";

test("the NASCAR Cup Series Journey opens at the car and cockpit and advances to the garage and hauler", async ({
  page,
}) => {
  await page.goto("/journey/nascar-cup");
  await page.getByRole("button", { name: "Next: Car and cockpit" }).click();

  await expect(
    page.getByRole("heading", { level: 1, name: "Car and cockpit" })
  ).toBeVisible();
  await expect(page.getByText("Stage 2 of")).toBeVisible();
  await expect(
    page.getByRole("heading", { name: "Driver", exact: true })
  ).toBeVisible();
  const driverSources = page.getByRole("complementary", {
    name: "Sources for Driver",
    exact: true,
  });
  await expect(driverSources.getByText("Unconfirmed")).toBeVisible();
  await expectStageDrawn(page);
  await expect(page.getByRole("alert")).toBeHidden();

  await page.getByRole("button", { name: "Next: Garage and hauler" }).click();
  await expect(
    page.getByRole("heading", { level: 1, name: "Garage and hauler" })
  ).toBeVisible();
  await expect(
    page.getByRole("heading", { name: "Car Chief", exact: true })
  ).toBeVisible();
  await expect(
    page.getByRole("heading", { name: "Hauler Driver", exact: true })
  ).toBeVisible();
  await expect(
    page.getByRole("heading", { name: "Race Operations" })
  ).toBeVisible();
  await expect(page.getByRole("alert")).toBeHidden();
});

test("the NASCAR Cup Series Journey goes on from the garage to the pit box, the spotter stand, the war room and the race shop", async ({
  page,
}) => {
  await page.goto("/journey/nascar-cup");
  for (const stage of ["Car and cockpit", "Garage and hauler"]) {
    await page.getByRole("button", { name: `Next: ${stage}` }).click();
  }

  for (const stage of ["Pit box", "Spotter stand", "War room", "Race shop"]) {
    await page.getByRole("button", { name: `Next: ${stage}` }).click();
    await expect(
      page.getByRole("heading", { level: 1, name: stage })
    ).toBeVisible();
  }
  await expect(page.getByRole("alert")).toBeHidden();
});

test("a NASCAR Cup Series Role links to a comparable Formula 1 Role, which links back", async ({
  page,
}) => {
  await page.goto("/journey/nascar-cup");
  for (const stage of ["Car and cockpit", "Garage and hauler"]) {
    await page.getByRole("button", { name: `Next: ${stage}` }).click();
  }

  await page
    .getByRole("article", { name: "Car Chief", exact: true })
    .getByRole("link", { name: "No. 1 Mechanic, Formula 1" })
    .click();

  await expect(
    page.getByRole("heading", { level: 1, name: "Race Operations" })
  ).toBeVisible();
  await expect(page.getByText("Formula 1 Journey · Department")).toBeVisible();
  await expect(
    page.getByRole("link", { name: "Car Chief, NASCAR Cup Series" })
  ).toBeVisible();
});
