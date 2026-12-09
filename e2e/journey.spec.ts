import { expect, test } from "@playwright/test";
import { expectStageDrawn } from "./stage.ts";

test("the Journey advances from the car and cockpit to the garage, and remembers it after a reload", async ({
  page,
}) => {
  await page.goto("/journey/f1");
  await page.getByRole("button", { name: "Next: Car and cockpit" }).click();

  await expect(
    page.getByRole("heading", { level: 1, name: "Car and cockpit" })
  ).toBeVisible();
  await expect(page.getByText("Stage 2 of")).toBeVisible();
  await expect(
    page.getByRole("heading", { name: "Race Engineer" })
  ).toBeVisible();
  const driverSources = page.getByRole("complementary", {
    name: "Sources for Driver",
    exact: true,
  });
  await expect(driverSources.getByText("Unconfirmed")).toBeVisible();
  await expect(driverSources.getByRole("link").first()).toHaveAttribute(
    "href",
    /^https:\/\//
  );
  await expectStageDrawn(page);
  await expect(page.getByRole("alert")).toBeHidden();

  await page.getByRole("button", { name: "Next: Garage" }).click();
  await expect(
    page.getByRole("heading", { level: 1, name: "Garage" })
  ).toBeVisible();
  await expect(
    page.getByRole("heading", { name: "No. 1 Mechanic" })
  ).toBeVisible();
  await expect(
    page.getByRole("heading", { name: "Race Operations" })
  ).toBeVisible();

  await page.reload();
  await expect(
    page.getByRole("heading", { level: 1, name: "Garage" })
  ).toBeVisible();

  await page.getByRole("button", { name: "Back" }).click();
  await expect(
    page.getByRole("heading", { level: 1, name: "Car and cockpit" })
  ).toBeVisible();

  await page.getByRole("button", { name: "Start again" }).click();
  await expect(
    page.getByRole("heading", { level: 1, name: "How Formula 1 works" })
  ).toBeVisible();
});

test("the Journey goes on from the garage to the pit wall, the remote operations room and the factory", async ({
  page,
}) => {
  await page.goto("/journey/f1");
  for (const stage of ["Car and cockpit", "Garage"]) {
    await page.getByRole("button", { name: `Next: ${stage}` }).click();
  }

  const progress = page.getByRole("navigation", { name: "Journey progress" });
  await expect(
    progress.getByRole("button", { name: "4. Pit wall" })
  ).toBeDisabled();

  await page.getByRole("button", { name: "Next: Pit wall" }).click();
  await expect(
    page.getByRole("heading", { level: 1, name: "Pit wall" })
  ).toBeVisible();
  await expect(page.getByText("Stage 4 of")).toBeVisible();
  await expect(
    page.getByRole("heading", { name: "Head of Strategy" })
  ).toBeVisible();
  await expect(
    page.getByRole("heading", { name: "Race Engineer", exact: true })
  ).toBeVisible();
  const sources = page.getByRole("complementary", {
    name: "Sources for Sporting Director",
    exact: true,
  });
  await expect(sources.getByRole("link").first()).toHaveAttribute(
    "href",
    /^https:\/\//
  );

  await page
    .getByRole("button", { name: "Next: Remote operations room" })
    .click();
  await expect(
    page.getByRole("heading", { level: 1, name: "Remote operations room" })
  ).toBeVisible();
  await expect(
    page.getByRole("heading", { name: "Strategy Engineer" })
  ).toBeVisible();

  await page.getByRole("button", { name: "Next: Factory" }).click();
  await expect(
    page.getByRole("heading", { level: 1, name: "Factory" })
  ).toBeVisible();
  await expect(
    page.getByRole("heading", { name: "Aerodynamicist" })
  ).toBeVisible();
  await expect(
    page.getByRole("heading", { name: "Manufacturing" })
  ).toBeVisible();
  await expect(page.getByRole("alert")).toBeHidden();

  await page.getByRole("button", { name: "Back" }).click();
  await expect(
    page.getByRole("heading", { level: 1, name: "Remote operations room" })
  ).toBeVisible();
  await progress.getByRole("button", { name: "4. Pit wall" }).click();
  await expect(
    page.getByRole("heading", { level: 1, name: "Pit wall" })
  ).toBeVisible();
});
