import { expect, test } from "@playwright/test";

test("the Journey advances from the car and cockpit to the garage, and remembers it after a reload", async ({
  page,
}) => {
  await page.goto("/journey/f1");
  await page.getByRole("button", { name: "Next: Car and cockpit" }).click();

  await expect(
    page.getByRole("heading", { level: 1, name: "Car and cockpit" })
  ).toBeVisible();
  await expect(page.getByText("Stage 2 of")).toBeVisible();
  await expect(
    page.getByRole("heading", { name: "Race Engineer" })
  ).toBeVisible();
  const driverSources = page.getByRole("complementary", {
    name: "Sources for Driver",
    exact: true,
  });
  await expect(driverSources.getByText("Unconfirmed")).toBeVisible();
  await expect(driverSources.getByRole("link").first()).toHaveAttribute(
    "href",
    /^https:\/\//
  );
  await expect(page.getByRole("status")).toBeHidden();
  await expect(page.getByRole("alert")).toBeHidden();

  await page.getByRole("button", { name: "Next: Garage" }).click();
  await expect(
    page.getByRole("heading", { level: 1, name: "Garage" })
  ).toBeVisible();
  await expect(
    page.getByRole("heading", { name: "No. 1 Mechanic" })
  ).toBeVisible();
  await expect(
    page.getByRole("heading", { name: "Race Operations" })
  ).toBeVisible();

  await page.reload();
  await expect(
    page.getByRole("heading", { level: 1, name: "Garage" })
  ).toBeVisible();

  await page.getByRole("button", { name: "Back" }).click();
  await expect(
    page.getByRole("heading", { level: 1, name: "Car and cockpit" })
  ).toBeVisible();

  await page.getByRole("button", { name: "Start again" }).click();
  await expect(
    page.getByRole("heading", { level: 1, name: "How Formula 1 works" })
  ).toBeVisible();
});
