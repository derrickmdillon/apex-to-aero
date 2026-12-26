import { expect, test } from "@playwright/test";

test("a Learner hovers a highlighted Term in a lesson and follows it to the Dictionary", async ({
  page,
}) => {
  await page.goto("/journey/f1");
  const points = page.getByRole("region", {
    name: "Points and the two championships",
  });

  await points
    .getByRole("button", { name: "Constructors' Championship" })
    .first()
    .hover();
  const popover = page.getByRole("dialog", {
    name: "Constructors' Championship",
  });
  await expect(popover).toContainText("both its cars");
  await expect(popover).toContainText("World Constructors' Championship");

  await popover.getByRole("link", { name: "Open in the Dictionary" }).click();

  await expect(page).toHaveURL(/\/dictionary#f1\/constructors-championship$/);
  const entry = page.getByRole("article", {
    name: "Constructors' Championship",
  });
  await expect(entry).toBeInViewport();
  await expect(
    entry.getByRole("link", { name: "Points and the two championships" })
  ).toHaveAttribute("href", "/journey/f1#f1/points");
});

test("a Learner hovers a Term at the foot of the window and reaches its Dictionary link without scrolling", async ({
  page,
}) => {
  // Issue #60: the popover opened below the fold, and scrolling to reach it
  // moved the Term out from under the pointer, which closed the popover.
  await page.goto("/journey/f1");
  const term = page
    .getByRole("region", { name: "Points and the two championships" })
    .getByRole("button", { name: "Constructors' Championship" })
    .first();
  await term.scrollIntoViewIfNeeded();
  await term.evaluate((button) => {
    const { bottom } = button.getBoundingClientRect();
    window.scrollBy(0, bottom - window.innerHeight + 16);
  });

  await term.hover();
  const link = page
    .getByRole("dialog", { name: "Constructors' Championship" })
    .getByRole("link", { name: "Open in the Dictionary" });
  await expect(link).toBeInViewport({ ratio: 1 });
  await link.click();

  await expect(page).toHaveURL(/\/dictionary#f1\/constructors-championship$/);
});

test("a Learner clicks a Term to keep its definition open, and Escape closes it", async ({
  page,
}) => {
  await page.goto("/journey/f1");
  const term = page
    .getByRole("region", { name: "Tyres and pit stops" })
    .getByRole("button", { name: "unsafe release" });

  await term.click();
  await page.mouse.move(0, 0);
  const popover = page.getByRole("dialog", { name: "Unsafe release" });
  await expect(popover).toBeVisible();

  await page.keyboard.press("Escape");
  await expect(popover).toBeHidden();
});

test("a Learner searches for a word every series uses and finds each series' Term under its own heading", async ({
  page,
}) => {
  await page.goto("/dictionary");

  await page.getByLabel("Search the Dictionary").fill("pit stop");

  const pitStopIn = (series: string) =>
    page
      .getByRole("region", { name: series })
      .getByRole("article", { name: "Pit stop" });

  await expect(pitStopIn("Formula 1")).toBeVisible();
  await expect(pitStopIn("NASCAR Cup Series")).toBeVisible();
  await expect(pitStopIn("NASCAR Cup Series")).toContainText("Formula 1");
  await expect(pitStopIn("FIA World Endurance Championship")).toContainText(
    "NASCAR Cup Series"
  );
  await expect(pitStopIn("IndyCar Series")).toContainText("WEC");
});

test("a Learner searches the Dictionary by a Term's other name", async ({
  page,
}) => {
  await page.goto("/");
  await page.getByRole("link", { name: "Dictionary" }).click();
  await expect(
    page.getByRole("heading", { level: 1, name: "Dictionary" })
  ).toBeVisible();

  await page.getByLabel("Search the Dictionary").fill("budget cap");

  await expect(page.getByRole("article")).toHaveCount(1);
  const entry = page.getByRole("article", { name: "Cost cap" });
  await expect(entry).toContainText("budget cap");
  await expect(
    entry.getByRole("link", { name: "Who sets the rules" })
  ).toBeVisible();
  await expect(
    entry.getByRole("complementary", { name: "Sources for Cost cap" })
  ).toContainText("Unconfirmed");
});

test("in a low window, a Term's definition opens beside the pointer, not under it, so a click still reaches the Term", async ({
  page,
}) => {
  // A 1280 by 720 window zoomed to 200%.
  await page.setViewportSize({ width: 640, height: 360 });
  await page.goto("/journey/indycar");
  const term = page
    .getByRole("region", { name: "Pit stops" })
    .getByRole("button", { name: /^pit stops?$/i })
    .first();
  await term.evaluate((button) => button.scrollIntoView({ block: "center" }));

  await term.hover();
  const popover = page.getByRole("dialog", { name: "Pit stop" });
  await expect(popover).toBeInViewport({ ratio: 1 });
  await page.mouse.down();
  await page.mouse.up();

  // Clicked, it stays open once the pointer has gone.
  await page.mouse.move(0, 0);
  await page.waitForTimeout(400);
  await expect(popover).toBeVisible();
  await expect(page).toHaveURL(/\/journey\/indycar$/);
});
