import { expect, test, type Page } from "@playwright/test";

const stages = [
  "Car and cockpit",
  "Garage",
  "Pit wall",
  "Remote operations room",
  "Factory",
  "Ecosystem",
];

async function walkToTheEcosystem(page: Page) {
  await page.goto("/journey/f1");
  for (const stage of stages) {
    await page.getByRole("button", { name: `Next: ${stage}` }).click();
  }
  await expect(
    page.getByRole("heading", { level: 1, name: "Ecosystem" })
  ).toBeVisible();
}

test("the Journey ends in the Ecosystem, with the Sanctioning Body, Manufacturers and Suppliers", async ({
  page,
}) => {
  await walkToTheEcosystem(page);

  await expect(page.getByText("Stage 7 of 7")).toBeVisible();
  const progress = page.getByRole("navigation", { name: "Journey progress" });
  await expect(
    progress.getByRole("button", { name: "7. Ecosystem" })
  ).toHaveAttribute("aria-current", "step");

  for (const heading of ["Sanctioning Body", "Manufacturers", "Suppliers"]) {
    await expect(
      page.getByRole("heading", { level: 2, name: heading })
    ).toBeVisible();
  }
  await expect(
    page.getByRole("heading", { name: "Data and software suppliers" })
  ).toBeVisible();
  await expect(
    page.getByRole("heading", { name: "Timing supplier" })
  ).toBeVisible();
  const sources = page.getByRole("complementary", {
    name: "Sources for Power unit manufacturers",
    exact: true,
  });
  await expect(sources.getByRole("link").first()).toHaveAttribute(
    "href",
    /^https:\/\//
  );
  await expect(page.getByRole("alert")).toBeHidden();
});

test("finishing the Journey unlocks free roam: any Location opens straight from the stage list or a link", async ({
  page,
}) => {
  await page.goto("/journey/f1?location=f1%2Ffactory");
  await expect(page.getByRole("note")).toContainText("Factory");
  await expect(
    page.getByRole("heading", { level: 1, name: "How Formula 1 works" })
  ).toBeVisible();

  await walkToTheEcosystem(page);
  await page.getByRole("button", { name: /Finish the Journey/ }).click();
  await expect(page.getByText(/finished the Journey/)).toBeVisible();
  await expect(page.getByText(/Free roam/)).toBeVisible();

  const progress = page.getByRole("navigation", { name: "Journey progress" });
  await progress.getByRole("button", { name: "3. Garage" }).click();
  await expect(
    page.getByRole("heading", { level: 1, name: "Garage" })
  ).toBeVisible();

  await page.goto("/journey/f1?location=f1%2Fpit-wall");
  await expect(
    page.getByRole("heading", { level: 1, name: "Pit wall" })
  ).toBeVisible();
  await expect(page.getByRole("note")).toBeHidden();

  await page.getByRole("button", { name: "Start again" }).click();
  await expect(
    progress.getByRole("button", { name: "3. Garage" })
  ).toBeDisabled();
});

test("the NASCAR Cup Series Journey ends in its Ecosystem and then unlocks free roam of the oval", async ({
  page,
}) => {
  await page.goto("/journey/nascar-cup");
  for (const stage of [
    "Car and cockpit",
    "Garage and hauler",
    "Pit box",
    "Spotter stand",
    "War room",
    "Race shop",
    "Ecosystem",
  ]) {
    await page.getByRole("button", { name: `Next: ${stage}` }).click();
  }
  await expect(
    page.getByRole("heading", { level: 1, name: "Ecosystem" })
  ).toBeVisible();
  await expect(page.getByText("Stage 8 of 8")).toBeVisible();
  for (const heading of ["NASCAR", "Engine builders", "Tyre supplier"]) {
    await expect(
      page.getByRole("heading", { name: heading, exact: true })
    ).toBeVisible();
  }

  await page.getByRole("button", { name: /Finish the Journey/ }).click();
  await expect(page.getByText(/Free roam/)).toBeVisible();
  const progress = page.getByRole("navigation", { name: "Journey progress" });
  await progress.getByRole("button", { name: "5. Spotter stand" }).click();
  await expect(
    page.getByRole("heading", { level: 1, name: "Spotter stand" })
  ).toBeVisible();

  await page.goto("/journey/nascar-cup?location=nascar-cup%2Fpit-box");
  await expect(
    page.getByRole("heading", { level: 1, name: "Pit box" })
  ).toBeVisible();
  await expect(page.getByRole("note")).toBeHidden();
  await expect(page.getByRole("alert")).toBeHidden();
});
