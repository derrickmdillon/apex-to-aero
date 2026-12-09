import { expect, test } from "@playwright/test";
import { expectStageDrawn } from "./stage.ts";

test("a Learner sees the landing screen with the F1 Journey and Car Explorer", async ({
  page,
}) => {
  // Hold the 3D scene back until the loading state has been seen: on a fast
  // machine it can draw before the check would otherwise run.
  let release = () => {};
  const held = new Promise<void>((resolve) => (release = resolve));
  await page.route(/PreviewScene/, async (route) => {
    await held;
    await route.continue();
  });
  await page.goto("/");

  await expect(
    page.getByRole("heading", { level: 1, name: "Apex to Aero" })
  ).toBeVisible();
  await expect(page.getByRole("link", { name: /F1 Journey/ })).toBeVisible();
  await expect(
    page.getByRole("link", { name: /F1 Car Explorer/ })
  ).toBeVisible();
  await expect(page.getByRole("status")).toHaveText("Preparing 3D…");
  release();
  await expectStageDrawn(page);
  await expect(page.getByRole("alert")).toBeHidden();
});

test("the F1 Journey opens on the Series Overview, with its era, sources and badges", async ({
  page,
}) => {
  await page.goto("/");
  await page.getByRole("link", { name: /F1 Journey/ }).click();

  await expect(
    page.getByRole("heading", { level: 1, name: "How Formula 1 works" })
  ).toBeVisible();
  await expect(page.getByText("2026 Regulation Era")).toBeVisible();

  const points = page.getByRole("region", {
    name: "Points and the two championships",
  });
  await expect(points).toContainText("Constructors' Championship");
  const sources = points.getByRole("complementary", {
    name: "Sources for Points and the two championships",
  });
  await expect(sources.getByText("Unconfirmed")).toBeVisible();
  await expect(sources.getByRole("link").first()).toHaveAttribute(
    "href",
    /^https:\/\//
  );
});
