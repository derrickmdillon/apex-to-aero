# Testing standards

The worked examples behind the testing rules in
[`CODING_STANDARDS.md`](../CODING_STANDARDS.md). Adapted from
[mattpocock/course-video-manager](https://github.com/mattpocock/course-video-manager/blob/main/docs/TESTING_STANDARDS.md).

## The agreed seams

Tests go at these seams only (spec #1). Add a new seam only after agreeing it.

1. **Content Catalogue**: typed, read-only queries over the content files.
   Validation runs against the real content files as a build gate, with a
   small fixture for each kind of failure.
2. **Journey Progress**: a pure module driven by events, with a storage adapter
   that falls back to memory.
3. **Playwright smoke tests** (`e2e/`): the app loads, the landing screen is
   visible, the 3D stage draws, and a browser without WebGL gets an
   explanation.
4. **Lint rules** (`lint/rules/`): each custom Oxlint rule has a RuleTester
   suite beside it.

Small pure helpers (such as `screenFor`) may get a unit test when a plausible
bug lives there.

## What earns a test its place

A test must be able to fail for a plausible real bug in behaviour a Learner or
caller observes.

Worth a test: content rules (every Assembly has exactly one owning Department,
every Term cites a source), parsers, Journey Progress transitions, regressions
for a real past bug.

Not worth a test:

- **Tautologies**: a restated constant, config or lookup table, a snapshot of
  static markup, a type being a type.
- **Implementation details**: call counts, call order, private helpers or
  internal state shape.
- **Near-duplicates**: the same rule at the same seam with another literal.
- **Glue**: a pass-through or one-line mapping. Test what it delegates to.
- **Someone else's code**: that React renders or three.js draws a mesh.
- **Pixels**: no screenshot tests of the 3D scenes. The look is checked by a
  person.

## Good and bad tests

```ts
// GOOD: observable behaviour through the public interface
test("a completed Location stays completed after reload", () => {
  const storage = memoryStorage();
  completeLocation(loadProgress(storage), "garage", storage);
  expect(loadProgress(storage).completed).toContain("garage");
});

// BAD: restates the implementation
test("pathFor returns the journey path", () => {
  expect(pathFor("f1-journey")).toBe("/journey/f1");
});

// GOOD: a content rule, true of every file, that a bad edit breaks
test("every comparable-to link points to a Role in another series", () => {
  /* … */
});

// BAD: a second copy of the content files. Editing a pairing means editing
// both places, and the test catches nothing. Reviews in v3 sent this back
// three times (#46, #56, #58).
test("links each WEC Role to its fair equivalent", () => {
  expect(pairings()).toEqual({
    "wec/car-engineer": "f1/race-engineer" /* … */,
  });
});
```

The test for real content: would it fail on a plausible bug a Learner sees,
without copying the content to say so?

Red flags: mocking your own modules, testing private functions, a test that
breaks on a refactor with no behaviour change, a name that describes how
rather than what.

## Playwright

- Find elements by role, label or text, as a Learner would.
- Assert what a Learner sees, never class names or internal state.
- A test that needs different browser launch options gets its own file
  (`test.use({ launchOptions })` must be top-level).
- A **flaky** test is a bug, found the first time it flakes. Open an issue
  for it straight away and fix the cause before merging anything else. A flaky
  run fails the suite (`failOnFlakyTests`), so re-running until it passes is
  not a way through.

## TDD: vertical slices

Write one test, make it pass, then write the next. Writing every test first
produces tests that verify imagined behaviour.
