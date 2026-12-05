import { expect, test } from "@playwright/test";

test("the strategy Deep Dive is offered at the pit wall and the remote operations room, and is recorded as completed", async ({
  page,
}) => {
  await page.goto("/journey/f1");
  for (const stage of ["Car and cockpit", "Garage", "Pit wall"]) {
    await page.getByRole("button", { name: `Next: ${stage}` }).click();
  }
  await expect(
    page.getByRole("button", { name: "Start: Strategy" })
  ).toBeVisible();

  await page
    .getByRole("button", { name: "Next: Remote operations room" })
    .click();
  await page.getByRole("button", { name: "Start: Strategy" }).click();
  await expect(
    page.getByRole("heading", { level: 1, name: "Strategy" })
  ).toBeVisible();

  while (
    await page.getByRole("button", { name: /^Next section/ }).isVisible()
  ) {
    await page.getByRole("button", { name: /^Next section/ }).click();
  }
  await page.getByRole("button", { name: /Finish Deep Dive/ }).click();

  await expect(
    page.getByRole("heading", { level: 1, name: "Remote operations room" })
  ).toBeVisible();
  await expect(
    page.getByRole("button", { name: "Read again: Strategy" })
  ).toBeVisible();
  const progress = page.getByRole("navigation", { name: "Journey progress" });
  await expect(
    progress.getByRole("listitem").filter({ hasText: /^Strategy / })
  ).toContainText("Completed");
});
