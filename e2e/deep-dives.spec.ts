import { expect, test } from "@playwright/test";

test("a Deep Dive opens from the pit wall, returns there, and is recorded as completed", async ({
  page,
}) => {
  await page.goto("/journey/f1");
  for (const stage of ["Car and cockpit", "Garage", "Pit wall"]) {
    await page.getByRole("button", { name: `Next: ${stage}` }).click();
  }
  await expect(
    page.getByRole("heading", { level: 1, name: "Pit wall" })
  ).toBeVisible();

  const progress = page.getByRole("navigation", { name: "Journey progress" });
  await expect(
    progress.getByText(/Deep Dives · 0 of \d+ completed/)
  ).toBeVisible();

  await page
    .getByRole("button", { name: "Start: Data and performance engineering" })
    .click();
  await expect(
    page.getByRole("heading", {
      level: 1,
      name: "Data and performance engineering",
    })
  ).toBeVisible();
  await expect(page.getByText("Section 1 of")).toBeVisible();
  await expect(
    page.getByRole("complementary", {
      name: "Sources for Data and performance engineering",
    })
  ).toContainText("Unconfirmed");

  // A reload keeps the Learner in the Deep Dive.
  await page.reload();
  await expect(
    page.getByRole("heading", {
      level: 1,
      name: "Data and performance engineering",
    })
  ).toBeVisible();

  // Leaving without finishing returns to the pit wall, not completed.
  await page
    .getByRole("button", { name: "Back to Pit wall without finishing" })
    .click();
  await expect(
    page.getByRole("heading", { level: 1, name: "Pit wall" })
  ).toBeVisible();
  await expect(
    progress.getByText(/Deep Dives · 0 of \d+ completed/)
  ).toBeVisible();

  await page
    .getByRole("button", { name: "Start: Data and performance engineering" })
    .click();
  while (
    await page.getByRole("button", { name: /^Next section/ }).isVisible()
  ) {
    await page.getByRole("button", { name: /^Next section/ }).click();
  }
  await page.getByRole("button", { name: /Finish Deep Dive/ }).click();

  await expect(
    page.getByRole("heading", { level: 1, name: "Pit wall" })
  ).toBeVisible();
  await expect(page.getByText("Stage 4 of")).toBeVisible();
  await expect(
    progress.getByText(/Deep Dives · 1 of \d+ completed/)
  ).toBeVisible();
  await expect(
    page.getByRole("button", {
      name: "Read again: Data and performance engineering",
    })
  ).toBeVisible();

  // It is offered at the remote operations room too, already completed.
  await page
    .getByRole("button", { name: "Next: Remote operations room" })
    .click();
  await expect(
    page.getByRole("button", {
      name: "Read again: Data and performance engineering",
    })
  ).toBeVisible();
});

test("the simulation Deep Dive opens from the factory and is recorded as completed", async ({
  page,
}) => {
  await page.goto("/journey/f1");
  for (const stage of [
    "Car and cockpit",
    "Garage",
    "Pit wall",
    "Remote operations room",
    "Factory",
  ]) {
    await page.getByRole("button", { name: `Next: ${stage}` }).click();
  }
  await expect(
    page.getByRole("heading", { level: 1, name: "Factory" })
  ).toBeVisible();

  await page.getByRole("button", { name: "Start: Simulation" }).click();
  await expect(
    page.getByRole("heading", { level: 1, name: "Simulation" })
  ).toBeVisible();
  while (
    await page.getByRole("button", { name: /^Next section/ }).isVisible()
  ) {
    await page.getByRole("button", { name: /^Next section/ }).click();
  }
  await page.getByRole("button", { name: /Finish Deep Dive/ }).click();

  await expect(
    page.getByRole("heading", { level: 1, name: "Factory" })
  ).toBeVisible();
  await expect(
    page.getByRole("button", { name: "Read again: Simulation" })
  ).toBeVisible();
});

test("the lifing Deep Dive links to a Component's Lifing in the Car Explorer, and Back returns to the same section", async ({
  page,
}) => {
  await page.goto("/journey/f1");
  for (const stage of ["Car and cockpit", "Garage"]) {
    await page.getByRole("button", { name: `Next: ${stage}` }).click();
  }
  await page.getByRole("button", { name: "Start: Lifing" }).click();
  await expect(
    page.getByRole("heading", { level: 1, name: "Lifing" })
  ).toBeVisible();

  await page
    .getByRole("navigation", { name: "Deep Dive sections" })
    .getByRole("button", { name: /Power unit allocations/ })
    .click();
  await page
    .getByRole("region", { name: "See it on the Reference Car" })
    .getByRole("link", { name: /Internal combustion engine/ })
    .click();

  await expect(
    page.getByRole("heading", { level: 1, name: "Car Explorer" })
  ).toBeVisible();
  await expect(
    page
      .getByRole("list", { name: "Power unit Components" })
      .getByRole("button", { name: "Internal combustion engine" })
  ).toHaveAttribute("aria-pressed", "true");
  await expect(
    page
      .getByRole("region", { name: "Internal combustion engine" })
      .getByRole("region", { name: "Lifing" })
  ).toContainText("grid penalty");

  await page.goBack();
  await expect(
    page.getByRole("heading", { level: 2, name: "Power unit allocations" })
  ).toBeVisible();

  while (
    await page.getByRole("button", { name: /^Next section/ }).isVisible()
  ) {
    await page.getByRole("button", { name: /^Next section/ }).click();
  }
  await page.getByRole("button", { name: /Finish Deep Dive/ }).click();
  await expect(
    page.getByRole("heading", { level: 1, name: "Garage" })
  ).toBeVisible();
  await expect(
    page.getByRole("button", { name: "Read again: Lifing" })
  ).toBeVisible();
});
