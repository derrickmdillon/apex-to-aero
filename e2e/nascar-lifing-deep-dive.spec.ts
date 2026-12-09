import { expect, test } from "@playwright/test";

test("the NASCAR Cup Series lifing Deep Dive is offered at the garage and the race shop, links to the sealed engine on the NASCAR Cup Series Reference Car, and returns to the race shop", async ({
  page,
}) => {
  await page.goto("/journey/nascar-cup");
  for (const stage of ["Car and cockpit", "Garage and hauler"]) {
    await page.getByRole("button", { name: `Next: ${stage}` }).click();
  }
  await expect(
    page.getByRole("button", { name: "Start: Lifing" })
  ).toBeVisible();

  for (const stage of ["Pit box", "Spotter stand", "War room", "Race shop"]) {
    await page.getByRole("button", { name: `Next: ${stage}` }).click();
  }
  await page.getByRole("button", { name: "Start: Lifing" }).click();
  await expect(
    page.getByRole("heading", { level: 1, name: "Lifing" })
  ).toBeVisible();
  await expect(
    page.getByRole("complementary", { name: "Sources for Lifing" })
  ).toContainText("Unconfirmed");

  await page
    .getByRole("navigation", { name: "Deep Dive sections" })
    .getByRole("button", { name: /Sealed engines/ })
    .click();
  await page
    .getByRole("region", { name: "See it on the Reference Car" })
    .getByRole("link", { name: /Engine block/ })
    .click();

  await expect(
    page.getByRole("heading", { level: 1, name: "Car Explorer" })
  ).toBeVisible();
  await expect(
    page
      .getByRole("list", { name: "Engine Components" })
      .getByRole("button", { name: "Engine block" })
  ).toHaveAttribute("aria-pressed", "true");
  await expect(
    page
      .getByRole("region", { name: "Engine block" })
      .getByRole("region", { name: "Lifing" })
  ).toContainText("sealed engine");

  await page.goBack();
  await expect(
    page.getByRole("heading", { level: 2, name: "Sealed engines" })
  ).toBeVisible();

  // From section 2 (Sealed engines) to the last of the six sections.
  for (const section of [3, 4, 5, 6]) {
    await page.getByRole("button", { name: /^Next section/ }).click();
    await expect(page.getByText(`Section ${section} of 6`)).toBeVisible();
  }
  await page.getByRole("button", { name: /Finish Deep Dive/ }).click();
  await expect(
    page.getByRole("heading", { level: 1, name: "Race shop" })
  ).toBeVisible();
  await expect(
    page.getByRole("button", { name: "Read again: Lifing" })
  ).toBeVisible();
});
