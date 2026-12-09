import { expect, test, type Page } from "@playwright/test";
import { expectStageDrawn } from "./stage.ts";

// Runs in the "mobile" project only: a phone-width screen with touch.

/** The page doesn't scroll sideways: nothing is wider than the screen. */
async function expectNoSideScroll(page: Page) {
  const { scrollWidth, width } = await page.evaluate(() => ({
    scrollWidth: document.documentElement.scrollWidth,
    width: window.innerWidth,
  }));
  expect(scrollWidth).toBeLessThanOrEqual(width);
}

test("on a phone, a Learner walks the Journey into a Deep Dive and reads a Term by tapping it", async ({
  page,
}) => {
  await page.goto("/journey/f1");
  await expectNoSideScroll(page);

  for (const stage of ["Car and cockpit", "Garage", "Pit wall"]) {
    await page.getByRole("button", { name: `Next: ${stage}` }).tap();
  }
  // Next sits at the foot of the page; the new stage starts at the top.
  await expect(
    page.getByRole("img", {
      name: /Map of the Formula 1 race weekend, at the Pit wall/,
    })
  ).toBeInViewport();
  await expectStageDrawn(page);
  await expectNoSideScroll(page);

  await page
    .getByRole("button", { name: "Start: Data and performance engineering" })
    .tap();
  await expect(
    page.getByRole("heading", {
      level: 1,
      name: "Data and performance engineering",
    })
  ).toBeInViewport();
  await expectNoSideScroll(page);

  await page
    .getByRole("button", { name: "power unit", exact: true })
    .first()
    .tap();
  const popover = page.getByRole("dialog", { name: "Power unit" });
  await expect(popover).toBeInViewport({ ratio: 1 });
  await expectNoSideScroll(page);
});

test("on a phone, a Learner picks Assemblies and Components with the car still in view", async ({
  page,
}) => {
  await page.goto("/car-explorer");
  await expectStageDrawn(page);
  await expectNoSideScroll(page);

  const parts = page.getByRole("navigation", { name: "Parts" });
  await parts.getByRole("button", { name: "Rear wing" }).tap();

  const panel = page.getByRole("region", { name: "Rear wing" });
  await expect(
    panel.getByRole("heading", { name: "Rear wing" })
  ).toBeInViewport();
  const car = page.getByRole("img", { name: "The Reference Car in 3D" });
  await expect(car).toBeInViewport();

  await parts
    .getByRole("list", { name: "Rear wing Components" })
    .getByRole("button")
    .first()
    .tap();
  await expect(
    page.getByRole("region").filter({ hasText: "Component · Rear wing" })
  ).toBeInViewport();
  await expect(car).toBeInViewport();
  await expectNoSideScroll(page);
});

test("the smallest phones (320px) don't scroll sideways on any screen", async ({
  page,
}) => {
  await page.setViewportSize({ width: 320, height: 640 });
  for (const path of [
    "/",
    "/journey/f1",
    "/journey/f1?department=f1/aerodynamics",
    "/car-explorer?component=f1/power-unit/turbocharger",
    "/dictionary",
  ]) {
    await page.goto(path);
    await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
    await expectNoSideScroll(page);
  }
});
