import { expect, test } from "@playwright/test";

test("the NASCAR Cup Series simulation Deep Dive opens from the war room, shows a Component on the NASCAR Cup Series Reference Car, returns to the war room and is offered at the race shop", async ({
  page,
}) => {
  await page.goto("/journey/nascar-cup");
  for (const stage of [
    "Car and cockpit",
    "Garage and hauler",
    "Pit box",
    "Spotter stand",
    "War room",
  ]) {
    await page.getByRole("button", { name: `Next: ${stage}` }).click();
  }
  await expect(
    page.getByRole("heading", { level: 1, name: "War room" })
  ).toBeVisible();

  await page.getByRole("button", { name: "Start: Simulation" }).click();
  await expect(
    page.getByRole("heading", { level: 1, name: "Simulation" })
  ).toBeVisible();
  await expect(
    page.getByRole("complementary", { name: "Sources for Simulation" })
  ).toContainText("Unconfirmed");

  await page
    .getByRole("navigation", { name: "Deep Dive sections" })
    .getByRole("button", { name: /Simulators/ })
    .click();
  await page
    .getByRole("region", { name: "See it on the Reference Car" })
    .getByRole("link", { name: /Driver display/ })
    .click();
  await expect(page).toHaveURL(/\/car-explorer\/nascar-cup/);
  await expect(
    page
      .getByRole("list", { name: "Cockpit Components" })
      .getByRole("button", { name: "Driver display" })
  ).toHaveAttribute("aria-pressed", "true");

  await page.goBack();
  await expect(
    page.getByRole("heading", { level: 2, name: "Simulators" })
  ).toBeVisible();
  while (
    await page.getByRole("button", { name: /^Next section/ }).isVisible()
  ) {
    await page.getByRole("button", { name: /^Next section/ }).click();
  }
  await page.getByRole("button", { name: /Finish Deep Dive/ }).click();

  await expect(
    page.getByRole("heading", { level: 1, name: "War room" })
  ).toBeVisible();
  await expect(
    page.getByRole("button", { name: "Read again: Simulation" })
  ).toBeVisible();

  await page.getByRole("button", { name: "Next: Race shop" }).click();
  await expect(
    page.getByRole("button", { name: "Read again: Simulation" })
  ).toBeVisible();
});
