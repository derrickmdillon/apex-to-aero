import { expect, test } from "@playwright/test";

test("the NASCAR Cup Series data and performance engineering Deep Dive opens from the pit box, shows its Components on the NASCAR Cup Series car, returns there, and is offered in the garage, the war room and the race shop", async ({
  page,
}) => {
  await page.goto("/journey/nascar-cup");
  await page.getByRole("button", { name: "Next: Car and cockpit" }).click();
  await page.getByRole("button", { name: "Next: Garage and hauler" }).click();
  await expect(
    page.getByRole("button", {
      name: "Start: Data and performance engineering",
    })
  ).toBeVisible();

  await page.getByRole("button", { name: "Next: Pit box" }).click();
  await page
    .getByRole("button", { name: "Start: Data and performance engineering" })
    .click();
  await expect(
    page.getByRole("heading", {
      level: 1,
      name: "Data and performance engineering",
    })
  ).toBeVisible();
  await expect(
    page.getByRole("complementary", {
      name: "Sources for Data and performance engineering",
    })
  ).toContainText("Unconfirmed");

  await page
    .getByRole("region", { name: "See it on the Reference Car" })
    .getByRole("link", { name: /Engine control unit/ })
    .click();
  await expect(
    page.getByRole("heading", { level: 1, name: "Car Explorer" })
  ).toBeVisible();
  await expect(
    page
      .getByRole("list", { name: "Electronics Components" })
      .getByRole("button", { name: "Engine control unit" })
  ).toHaveAttribute("aria-pressed", "true");
  await page.goBack();

  while (
    await page.getByRole("button", { name: /^Next section/ }).isVisible()
  ) {
    await page.getByRole("button", { name: /^Next section/ }).click();
  }
  await page.getByRole("button", { name: /Finish Deep Dive/ }).click();
  await expect(
    page.getByRole("heading", { level: 1, name: "Pit box" })
  ).toBeVisible();

  for (const stage of ["Spotter stand", "War room", "Race shop"]) {
    await page.getByRole("button", { name: `Next: ${stage}` }).click();
  }
  await expect(
    page.getByRole("button", {
      name: "Read again: Data and performance engineering",
    })
  ).toBeVisible();
  await page.getByRole("button", { name: "Back", exact: true }).click();
  await expect(
    page.getByRole("heading", { level: 1, name: "War room" })
  ).toBeVisible();
  await expect(
    page.getByRole("button", {
      name: "Read again: Data and performance engineering",
    })
  ).toBeVisible();
});
