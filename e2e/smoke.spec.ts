import { expect, test } from "@playwright/test";

test("a Learner sees the landing screen with the F1 Journey and Car Explorer", async ({
  page,
}) => {
  await page.goto("/");

  await expect(
    page.getByRole("heading", { level: 1, name: "Apex to Aero" })
  ).toBeVisible();
  await expect(page.getByRole("link", { name: /F1 Journey/ })).toBeVisible();
  await expect(page.getByRole("link", { name: /Car Explorer/ })).toBeVisible();
  await expect(page.getByRole("status")).toHaveText("Preparing 3D…");
  await expect(page.getByRole("status")).toBeHidden();
  await expect(page.getByRole("alert")).toBeHidden();
});
