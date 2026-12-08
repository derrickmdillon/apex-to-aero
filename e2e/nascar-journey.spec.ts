import { expect, test } from "@playwright/test";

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
  await expect(page.getByRole("status")).toBeHidden();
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

test("the NASCAR Cup Series Journey goes on from the garage to the pit box, the spotter stand, the remote operations room and the race shop", async ({
  page,
}) => {
  await page.goto("/journey/nascar-cup");
  for (const stage of ["Car and cockpit", "Garage and hauler"]) {
    await page.getByRole("button", { name: `Next: ${stage}` }).click();
  }

  const stages = [
    ["Pit box", ["Crew Chief", "Jackman", "Fueler", "Pit Crew"]],
    ["Spotter stand", ["Spotter"]],
    ["Remote operations room", ["Strategist"]],
    ["Race shop", ["Car Builder", "Team Owner", "Team Management"]],
  ] as const;
  for (const [stage, headings] of stages) {
    await page.getByRole("button", { name: `Next: ${stage}` }).click();
    await expect(
      page.getByRole("heading", { level: 1, name: stage })
    ).toBeVisible();
    for (const name of headings) {
      await expect(
        page.getByRole("heading", { name, exact: true })
      ).toBeVisible();
    }
  }
  const sources = page.getByRole("complementary", {
    name: "Sources for Team Owner",
    exact: true,
  });
  await expect(sources.getByText("Unconfirmed")).toBeVisible();
  await expect(page.getByRole("alert")).toBeHidden();
});
