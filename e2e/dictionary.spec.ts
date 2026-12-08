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

test("a Learner searches for a word both series use and finds each series' Term under its own heading", async ({
  page,
}) => {
  await page.goto("/dictionary");

  await page.getByLabel("Search the Dictionary").fill("pit stop");

  for (const series of ["Formula 1", "NASCAR Cup Series"]) {
    const terms = page.getByRole("region", { name: series });
    await expect(
      terms.getByRole("article", { name: "Pit stop" })
    ).toBeVisible();
  }
  await expect(
    page
      .getByRole("region", { name: "NASCAR Cup Series" })
      .getByRole("article", { name: "Pit stop" })
  ).toContainText("Formula 1");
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
