# Coding standards

The rules a human or an agent holds in their head while writing and reviewing
code here. Adapted from
[mattpocock/course-video-manager](https://github.com/mattpocock/course-video-manager/blob/main/CODING_STANDARDS.md),
keeping the rules that apply to a static React + React Three Fiber app. Use the
words in [`GLOSSARY.md`](./GLOSSARY.md) for names in code too.

`pnpm run check` runs every check below. The pre-commit hook formats and lints
staged files and typechecks; CI runs the rest on every pull request.

## Control flow

### A switch over a union names every member

A `switch` on a union type lists every member as its own `case`, even ones that
share a branch. A `default` that absorbs the leftovers also absorbs the member
someone adds next month, which then takes the fallback branch without anyone
deciding it should. Without a `default`, adding a member breaks the lint until
every switch says what to do with it.

Enforced by type-aware oxlint (`typescript/switch-exhaustiveness-check`).

### Functions stay simple

No function has a cyclomatic complexity over 15 (oxlint `complexity`,
`modified` variant, so a whole `switch` counts once). Over the limit, split it:
extract named helpers, or move the decision into a reducer. Never a disable
comment (review checks this; lint only blocks blanket disables). Tests are
exempt.

## Errors

### Throw Errors, not values

Throw an `Error` or a subclass of one. A thrown string or plain object has no
stack and fails every `instanceof Error` check downstream.

Enforced by type-aware oxlint (`typescript/only-throw-error`).

### Every promise is awaited, handled or marked void

A promise nobody awaits loses its rejection. Await it, or `.catch` it where it
is made. When fire-and-forget is the intent, write `void promise`. Do not hand
an async function to a slot that expects a `void` callback (an event handler,
`forEach`), because nothing there awaits or catches what it returns.

Enforced by type-aware oxlint (`typescript/no-floating-promises`,
`typescript/no-misused-promises`).

## Function signatures

Scrutinise optional parameters carefully. They are a big source of bugs by
omission. Prefer correctness over backwards compatibility.

## Types

### Every `any` is a leak

An `any` switches the type checker off for every value that flows through it.
Write the type you mean: a known shape gets a named type; an unknown one gets
`unknown` and is narrowed; one that varies by caller gets a generic
constrained to the real thing.

An assertion (`as`, `<T>x`, `x!`) is a hidden `any`: narrow instead.
`as const` and `satisfies` pass. Narrow third-party data once, at the edge (for
example, when the Content Catalogue validates content files). A helper that
must cast is a generic function (the only place `local/no-unsafe-as` allows an
assertion), and by convention its type parameter is constrained to the real
thing; review checks the constraint, lint does not.

Enforced by oxlint, tests too: `local/no-unsafe-as` (in `lint/`),
`no-non-null-assertion`, `no-explicit-any`, `ban-ts-comment`, `no-unsafe-*`.
TypeScript runs with `strict` and `noUncheckedIndexedAccess`.

## Front-end state

One pure reducer per surface that has real decisions in it (the Journey, the
Car Explorer). Events are facts (what happened), and tests drive the reducer
with event sequences instead of rendering. Keep decisions out of
`useState` + `useEffect`. Per-frame 3D animation inside `useFrame` is exempt:
it is presentation, not state.

## Interface design

### Deep modules

Prefer deep modules: small interface, deep implementation. The Content
Catalogue and Journey Progress are the model: a few typed queries hiding the
file formats, validation and storage behind them.

### Global APIs have one owner

`localStorage`, `sessionStorage` and `Math.random` fail lint everywhere except
the owner each error names (the Journey Progress storage adapter for storage).
Add an `overrides` entry in `.oxlintrc.json` for the owner file.

### Design for testability

1. **Accept dependencies, don't create them**: pass storage, time and
   randomness in.
2. **Return results, don't produce side effects.**
3. **Small surface area**: fewer methods means fewer tests and simpler setup.

## Comments

Comment the entry-point interface of a module (a JSDoc line on each export).
Inside a function, prefer a better name to a comment. Decisions go in
[`docs/adr/`](./docs/adr/).

## Testing

Tests verify behaviour through public interfaces, not implementation details.
Mock only at system boundaries (browser storage, time, randomness, WebGL).
Every test must be able to fail for a plausible real bug a Learner or caller
would see. Worked examples and the agreed seams:
[`docs/TESTING_STANDARDS.md`](./docs/TESTING_STANDARDS.md).
