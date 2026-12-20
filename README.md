# Apex to Aero

A 3D learning app that teaches motorsport terminology, how each racing series
works, how race teams are organised, and what goes into each type of race car.
Built with Vite, React, TypeScript and React Three Fiber as a static site.

Production: https://apex-to-aero.vercel.app

## Run

Requires Node 22 or later and [pnpm](https://pnpm.io/installation). The exact
pnpm version is pinned in `package.json`; pnpm switches to it by itself.

```sh
pnpm install
pnpm run dev       # http://localhost:5173
```

## Test

```sh
pnpm test          # unit tests (Vitest)
pnpm run test:e2e  # Playwright smoke tests against a production build
pnpm run check     # everything CI runs: typecheck, lint, format, unit, e2e
```

The first `test:e2e` run needs a browser: `pnpm exec playwright install chromium`.

A pre-commit hook (Husky + lint-staged) formats and lints staged files and
typechecks. Coding and testing rules: [`CODING_STANDARDS.md`](./CODING_STANDARDS.md)
and [`docs/TESTING_STANDARDS.md`](./docs/TESTING_STANDARDS.md). Visual style:
[`DESIGN.md`](./DESIGN.md).

## Deploy

The repo is linked to the Vercel project `apex-to-aero`. Once the GitHub
connection is in place, every pull request gets a preview deploy and every push
to `main` deploys to production. CI (`.github/workflows/check.yml`) runs on
every pull request.

To deploy by hand with the Vercel CLI:

```sh
vercel deploy          # preview
vercel deploy --prod   # production
```

`vercel.json` rewrites every path to `index.html` so deep links such as
`/journey/f1` load the app.

## Domain

Words used in code and content are defined in [`GLOSSARY.md`](./GLOSSARY.md).
Decisions are recorded in [`docs/adr/`](./docs/adr/).
