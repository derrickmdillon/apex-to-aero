import { expect, test } from "@playwright/test";

test("a Learner opens the Car Explorer, explodes the car and opens an Assembly's panel", async ({
  page,
}) => {
  await page.goto("/");
  await page.getByRole("link", { name: /Car Explorer/ }).click();

  await expect(
    page.getByRole("heading", { level: 1, name: "Car Explorer" })
  ).toBeVisible();
  await expect(page.getByText(/stylised, unbranded/i)).toBeVisible();
  await expect(page.getByRole("status")).toBeHidden();
  await expect(page.getByRole("alert")).toBeHidden();

  const explode = page.getByRole("button", { name: "Explode" });
  await explode.click();
  await expect(explode).toHaveAttribute("aria-pressed", "true");

  const parts = page.getByRole("navigation", { name: "Parts" });
  const floor = parts.getByRole("button", { name: "Floor" });
  await floor.click();
  await expect(floor).toHaveAttribute("aria-pressed", "true");

  const panel = page.getByRole("region", { name: "Floor" });
  await expect(panel).toContainText("Owned by Aerodynamics");
  const sources = panel.getByRole("complementary", {
    name: "Sources for Floor",
  });
  await expect(sources.getByText("Unconfirmed")).toBeVisible();
  await expect(sources.getByRole("link").first()).toHaveAttribute(
    "href",
    /^https:\/\//
  );

  await panel.getByRole("button", { name: "Close" }).click();
  await expect(panel).toBeHidden();
  await expect(floor).toHaveAttribute("aria-pressed", "false");
});
