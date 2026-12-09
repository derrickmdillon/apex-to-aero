import { expect, test } from "@playwright/test";

test("the series chooser keeps the Learner in the Car Explorer", async ({
  page,
}) => {
  await page.goto("/car-explorer");
  const chooser = page.getByRole("navigation", { name: "Series" });
  await expect(chooser.getByRole("link", { name: "F1" })).toHaveAttribute(
    "aria-current",
    "true"
  );

  await chooser.getByRole("link", { name: "F1" }).click();

  await expect(page).toHaveURL(/\/car-explorer\/f1$/);
  await expect(
    page.getByRole("heading", { level: 1, name: "Car Explorer" })
  ).toBeVisible();
});

test("the series chooser switches from the F1 Journey to the NASCAR Cup Series Journey and back, each where the Learner left it", async ({
  page,
}) => {
  await page.goto("/journey/f1");
  await page.getByRole("button", { name: "Next: Car and cockpit" }).click();
  await expect(
    page.getByRole("heading", { level: 1, name: "Car and cockpit" })
  ).toBeVisible();
  const chooser = page.getByRole("navigation", { name: "Series" });

  await chooser.getByRole("link", { name: "NASCAR Cup Series" }).click();
  await expect(page).toHaveURL(/\/journey\/nascar-cup$/);
  await expect(
    page.getByRole("heading", {
      level: 1,
      name: "How the NASCAR Cup Series works",
    })
  ).toBeVisible();

  await chooser.getByRole("link", { name: "F1" }).click();
  await expect(page).toHaveURL(/\/journey\/f1$/);
  await expect(
    page.getByRole("heading", { level: 1, name: "Car and cockpit" })
  ).toBeVisible();
});

test("the series chooser opens a Series' Journey from the Dictionary", async ({
  page,
}) => {
  await page.goto("/dictionary");

  await page
    .getByRole("navigation", { name: "Series" })
    .getByRole("link", { name: "F1" })
    .click();

  await expect(page).toHaveURL(/\/journey\/f1$/);
  await expect(
    page.getByRole("heading", { level: 1, name: "How Formula 1 works" })
  ).toBeVisible();
});
