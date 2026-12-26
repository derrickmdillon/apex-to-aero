import { expect, test, type Page } from "@playwright/test";
import { openJourneyAt } from "./journey.ts";
import { expectStageDrawn } from "./stage.ts";

/** Each Series' Journey stages after its Overview, ending in its Ecosystem. */
const stagesOf = {
  f1: [
    "Car and cockpit",
    "Garage",
    "Pit wall",
    "Remote operations room",
    "Factory",
    "Ecosystem",
  ],
  "nascar-cup": [
    "Car and cockpit",
    "Garage and hauler",
    "Pit box",
    "Spotter stand",
    "War room",
    "Race shop",
    "Ecosystem",
  ],
} as const;

async function walkToTheEcosystem(page: Page, series: keyof typeof stagesOf) {
  await page.goto(`/journey/${series}`);
  for (const stage of stagesOf[series]) {
    await page.getByRole("button", { name: `Next: ${stage}` }).click();
  }
  await expect(
    page.getByRole("heading", { level: 1, name: "Ecosystem" })
  ).toBeVisible();
}

test("the Journey ends in the Ecosystem, with the Sanctioning Body, Manufacturers and Suppliers", async ({
  page,
}) => {
  await walkToTheEcosystem(page, "f1");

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

  await walkToTheEcosystem(page, "f1");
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
  await walkToTheEcosystem(page, "nascar-cup");
  await expect(
    page.getByRole("heading", { name: "Sanctioning Body", level: 2 })
  ).toBeVisible();

  await page.getByRole("button", { name: /Finish the Journey/ }).click();
  await expect(page.getByText(/Free roam/)).toBeVisible();
  const progress = page.getByRole("navigation", { name: "Journey progress" });
  await progress.getByRole("button", { name: "5. Spotter stand" }).click();
  await expect(
    page.getByRole("heading", { level: 1, name: "Spotter stand" })
  ).toBeVisible();
  await expect(page.getByRole("alert")).toBeHidden();
});

test("the IndyCar Journey ends in its Ecosystem and then unlocks free roam of every Location", async ({
  page,
}) => {
  await openJourneyAt(page, "indycar", "Ecosystem");
  for (const heading of ["Sanctioning Bodies", "Manufacturers", "Suppliers"]) {
    await expect(
      page.getByRole("heading", { level: 2, name: heading })
    ).toBeVisible();
  }

  await page.getByRole("button", { name: /Finish the Journey/ }).click();
  await expect(page.getByText(/Free roam/)).toBeVisible();

  const stages = page
    .getByRole("navigation", { name: "Journey progress" })
    .getByRole("button", { name: /^\d+\. / });
  // The first stage is the Series Overview, a page rather than a Location.
  for (const label of (await stages.allTextContents()).slice(1)) {
    const name = label.replace(/^\d+\.?\s*/, "");
    await stages.filter({ hasText: name }).click();
    await expect(page.getByRole("heading", { level: 1, name })).toBeVisible();
  }
  await expectStageDrawn(page);
  await expect(page.getByRole("alert")).toBeHidden();
});

test("in free roam, a Learner clicks a Location on the whole map to open it", async ({
  page,
}) => {
  await openJourneyAt(page, "indycar", "Ecosystem");
  await page.getByRole("button", { name: /Finish the Journey/ }).click();
  await page.getByRole("button", { name: "Whole map" }).click();
  const map = page.getByRole("img", { name: /^Map of the IndyCar/ });
  // Busy while its camera flies: a click on the way could open a neighbour.
  await expect(map).toHaveAttribute("aria-busy", "false", { timeout: 20_000 });

  const box = await map.boundingBox();
  if (box === null) throw new Error("The map isn't on screen");
  await page.mouse.click(box.x + box.width * 0.4, box.y + box.height * 0.26);
  await expect(
    page.getByRole("heading", { level: 1, name: "Race shop" })
  ).toBeVisible();
});
