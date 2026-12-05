import { expect, test } from "@playwright/test";

test.use({ launchOptions: { args: ["--disable-3d-apis"] } });

test("a browser without WebGL sees an explanation instead of a blank screen", async ({
  page,
}) => {
  await page.goto("/");

  await expect(page.getByRole("alert")).toContainText("WebGL");
  await expect(
    page.getByRole("heading", { level: 1, name: "Apex to Aero" })
  ).toBeVisible();
});
