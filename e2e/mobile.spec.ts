import { expect, test, type Locator, type Page } from "@playwright/test";
import { expectStageDrawn } from "./stage.ts";

// Runs in the "mobile" project only: a phone-width screen with touch.

/**
 * The page doesn't scroll sideways: nothing is wider than the screen. Content
 * wider than the screen makes a phone browser widen its layout viewport (and
 * `innerWidth` with it), so compare with the screen width the test set.
 */
async function expectNoSideScroll(page: Page) {
  const screenWidth = page.viewportSize()?.width;
  const scrollWidth = await page.evaluate(
    () => document.documentElement.scrollWidth
  );
  expect(scrollWidth).toBeLessThanOrEqual(screenWidth ?? 0);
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

test("on a phone, a Learner walks the NASCAR Cup Series Journey, flies out to the whole map and back, and opens a Deep Dive's Term", async ({
  page,
}) => {
  await page.goto("/journey/nascar-cup");
  await expectNoSideScroll(page);

  for (const stage of ["Car and cockpit", "Garage and hauler", "Pit box"]) {
    await page.getByRole("button", { name: `Next: ${stage}` }).tap();
  }
  const map = page.getByRole("img", {
    name: /Map of the NASCAR Cup Series race weekend, at the Pit box/,
  });
  await expect(map).toBeInViewport();
  await expectStageDrawn(page);

  await page.getByRole("button", { name: "Whole map" }).tap();
  await page.getByRole("button", { name: "Zoom in" }).tap();
  await expect(page.getByRole("button", { name: "Whole map" })).toHaveAttribute(
    "aria-pressed",
    "false"
  );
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

  await page.getByRole("button", { name: "Crew Chief", exact: true }).tap();
  await expect(page.getByRole("dialog", { name: "Crew Chief" })).toBeInViewport(
    { ratio: 1 }
  );
  await expectNoSideScroll(page);
});

test("on a phone, a Learner picks an Assembly of the NASCAR Cup Series car with the car still in view", async ({
  page,
}) => {
  await page.goto("/car-explorer/nascar-cup");
  await expectStageDrawn(page);
  await expectNoSideScroll(page);

  await page
    .getByRole("navigation", { name: "Parts" })
    .getByRole("button", { name: "Rear spoiler" })
    .tap();

  await expect(
    page
      .getByRole("region", { name: "Rear spoiler" })
      .getByRole("heading", { name: "Rear spoiler" })
  ).toBeInViewport();
  await expect(
    page.getByRole("img", { name: /The Reference Car in 3D/ })
  ).toBeInViewport();
  await expectNoSideScroll(page);
});

test("on the smallest phones, the series chooser shows every Series and switches by tapping", async ({
  page,
}) => {
  await page.setViewportSize({ width: 320, height: 640 });
  await page.goto("/journey/f1");
  const chooser = page.getByRole("navigation", { name: "Series" });
  for (const series of ["F1", "IndyCar", "NASCAR Cup Series", "WEC"]) {
    await expect(chooser.getByRole("link", { name: series })).toBeInViewport({
      ratio: 1,
    });
  }
  await expect(
    page
      .getByRole("navigation", { name: "Main" })
      .getByRole("link", { name: "Dictionary" })
  ).toBeInViewport({ ratio: 1 });

  await chooser.getByRole("link", { name: "IndyCar" }).tap();
  await expect(
    page.getByRole("heading", {
      level: 1,
      name: "How the IndyCar Series works",
    })
  ).toBeVisible();
  await expectNoSideScroll(page);

  await chooser.getByRole("link", { name: "NASCAR Cup Series" }).tap();
  await expect(
    page.getByRole("heading", {
      level: 1,
      name: "How the NASCAR Cup Series works",
    })
  ).toBeVisible();
  await expectNoSideScroll(page);

  await chooser.getByRole("link", { name: "WEC" }).tap();
  await expect(
    page.getByRole("heading", { level: 1, name: "How WEC works" })
  ).toBeVisible();
  await expectNoSideScroll(page);
});

test("on the smallest phones, every top nav link is at least 44px tall, and the Series fit on one row", async ({
  page,
}) => {
  await page.setViewportSize({ width: 320, height: 640 });
  await page.goto("/journey/f1");
  const links = [
    ...(await page
      .getByRole("navigation", { name: "Series" })
      .getByRole("link")
      .all()),
    page
      .getByRole("navigation", { name: "Main" })
      .getByRole("link", { name: "Dictionary" }),
  ];
  const boxes = await Promise.all(links.map((link) => link.boundingBox()));
  for (const box of boxes) {
    expect(box?.height).toBeGreaterThanOrEqual(44);
  }
  const seriesRows = new Set(boxes.slice(0, -1).map((box) => box?.y));
  expect(seriesRows.size).toBe(1);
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
    "/journey/indycar",
    "/journey/indycar?department=indycar/trackside-engineering",
    "/car-explorer/indycar?component=indycar/hybrid-system/motor-generator",
    "/journey/nascar-cup",
    "/journey/nascar-cup?department=nascar-cup/pit-crew",
    "/car-explorer/nascar-cup?component=nascar-cup/electronics/ecu",
    "/journey/wec",
    "/journey/wec?department=wec/trackside-engineering",
    "/car-explorer/wec?component=wec/hybrid-system/battery",
    "/car-explorer/wec/lmgt3?assembly=wec/lmgt3-driver-aids",
    "/dictionary",
  ]) {
    await page.goto(path);
    await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
    await expectNoSideScroll(page);
  }
});

test("on a phone, a Learner walks the WEC Journey to the engineering office, opens its strategy Deep Dive and reads a Term by tapping it", async ({
  page,
}) => {
  await page.goto("/journey/wec");
  await expectNoSideScroll(page);

  for (const stage of [
    "Car and cockpit",
    "Garage",
    "Pit wall",
    "Engineering office",
  ]) {
    await page.getByRole("button", { name: `Next: ${stage}` }).tap();
  }
  await expect(
    page.getByRole("img", {
      name: /Map of the FIA World Endurance Championship race weekend, at the Engineering office/,
    })
  ).toBeInViewport();
  await expectStageDrawn(page);
  await expectNoSideScroll(page);

  await page.getByRole("button", { name: "Start: Strategy" }).tap();
  await expect(
    page.getByRole("heading", { level: 1, name: "Strategy" })
  ).toBeInViewport();
  await expectNoSideScroll(page);

  await page
    .getByRole("button", { name: "Balance of Performance", exact: true })
    .first()
    .tap();
  await expect(
    page.getByRole("dialog", { name: "Balance of Performance" })
  ).toBeInViewport({ ratio: 1 });
  await expectNoSideScroll(page);
});

test("on a phone, a Learner switches the WEC Car Explorer to the LMGT3 car and picks an Assembly with the car still in view", async ({
  page,
}) => {
  await page.goto("/car-explorer/wec");
  await expectStageDrawn(page);
  await expectNoSideScroll(page);

  await page
    .getByRole("navigation", { name: "Classes" })
    .getByRole("link", { name: "LMGT3" })
    .tap();
  await expect(
    page.getByText("FIA World Endurance Championship · LMGT3 · Reference Car")
  ).toBeVisible();
  await expectStageDrawn(page);
  await expectNoSideScroll(page);

  await page
    .getByRole("navigation", { name: "Parts" })
    .getByRole("button", { name: "Driver aids" })
    .tap();
  await expect(
    page
      .getByRole("region", { name: "Driver aids" })
      .getByRole("heading", { name: "Driver aids" })
  ).toBeInViewport();
  await expect(
    page.getByRole("img", { name: /The Reference Car in 3D/ })
  ).toBeInViewport();
  await expectNoSideScroll(page);
});

/** Scrolls the page so `locator` sits at the middle of the window. */
async function scrollToMiddle(locator: Locator) {
  await locator.evaluate((element) => {
    element.scrollIntoView({ block: "center", behavior: "instant" });
  });
}

/** The pit stop Term in the IndyCar Overview: the longest definition there. */
function pitStopTerm(page: Page): Locator {
  return page
    .getByRole("region", { name: "Pit stops" })
    .getByRole("button", { name: /^pit stops?$/i })
    .first();
}

for (const screen of [
  { name: "an upright phone", width: 360, height: 740 },
  { name: "the smallest phone", width: 320, height: 640 },
  { name: "a phone on its side", width: 740, height: 360 },
]) {
  test(`on ${screen.name}, a long definition stays within the window and scrolls to its end`, async ({
    page,
  }) => {
    await page.setViewportSize(screen);
    await page.goto("/journey/indycar");
    const term = pitStopTerm(page);
    await scrollToMiddle(term);
    await term.tap();

    const popover = page.getByRole("dialog", { name: "Pit stop" });
    await expect(popover).toBeInViewport({ ratio: 1 });
    await expect(
      popover.getByRole("link", { name: "Open in the Dictionary" })
    ).toBeInViewport({ ratio: 1 });
    await expect(popover.getByText("When a car stops")).toBeInViewport();

    const end = popover.getByText("four people working");
    await popover.getByText("When a car stops").hover();
    await page.mouse.wheel(0, 2000);
    await expect(end).toBeInViewport({ ratio: 0.9 });
    await expect(popover).toBeInViewport({ ratio: 1 });
  });
}

test("on a phone screen, a Learner reads a long definition to its end with the keyboard alone", async ({
  page,
}) => {
  await page.goto("/journey/indycar");
  const term = pitStopTerm(page);
  await scrollToMiddle(term);
  await term.press("Enter");

  const popover = page.getByRole("dialog", { name: "Pit stop" });
  await expect(popover.getByText("When a car stops")).toBeInViewport();
  await page.keyboard.press("End");
  await expect(popover.getByText("four people working")).toBeInViewport({
    ratio: 0.9,
  });

  await page.keyboard.press("Tab");
  await expect(
    popover.getByRole("link", { name: "Open in the Dictionary" })
  ).toBeFocused();
  await page.keyboard.press("Escape");
  await expect(popover).toBeHidden();
  await expect(term).toBeFocused();
});

/**
 * The Terms on the page whose following punctuation (a comma, or the 's of
 * "the chief mechanic's") starts on the line below the Term.
 */
async function strandedPunctuation(page: Page): Promise<string[]> {
  return page.getByRole("main").evaluate((main) => {
    const stranded: string[] = [];
    for (const term of main.querySelectorAll(
      'button[aria-haspopup="dialog"]'
    )) {
      const block = term.closest("p, li");
      if (block === null) continue;
      const texts = document.createTreeWalker(block, NodeFilter.SHOW_TEXT);
      let next = texts.nextNode();
      while (
        next !== null &&
        (term.contains(next) ||
          term.compareDocumentPosition(next) & Node.DOCUMENT_POSITION_PRECEDING)
      ) {
        next = texts.nextNode();
      }
      if (next === null || !/^[^\s\p{L}\p{N}]/u.test(next.textContent ?? "")) {
        continue;
      }
      const range = document.createRange();
      range.setStart(next, 0);
      range.setEnd(next, 1);
      const mark = range.getBoundingClientRect();
      if (mark.top >= term.getBoundingClientRect().bottom - 2) {
        stranded.push(`${term.textContent}${next.textContent?.slice(0, 12)}`);
      }
    }
    return stranded;
  });
}

test("on phones, the punctuation after a Term stays on the Term's line, in every Series", async ({
  page,
}) => {
  for (const width of [320, 360]) {
    await page.setViewportSize({ width, height: 740 });
    for (const series of ["f1", "indycar", "nascar-cup", "wec"]) {
      await page.goto(`/journey/${series}`);
      await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
      expect(await strandedPunctuation(page)).toEqual([]);
    }
  }
});
