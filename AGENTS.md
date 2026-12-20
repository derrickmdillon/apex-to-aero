# apex-to-aero

## Agent skills

### Issue tracker

Issues are tracked in GitHub Issues on `derrickmdillon/apex-to-aero`, via the `gh` CLI. See `docs/agents/issue-tracker.md`.

### Triage labels

Default vocabulary: `needs-triage`, `needs-info`, `ready-for-agent`, `ready-for-human`, `wontfix`. See `docs/agents/triage-labels.md`.

### Domain docs

Single-context: one `GLOSSARY.md` and `docs/adr/` at the repo root, created lazily. See `docs/agents/domain.md`.

## Coding standards

Follow `CODING_STANDARDS.md` and `docs/TESTING_STANDARDS.md`. UI and 3D scenes follow `DESIGN.md`. Content under `content/` follows `docs/CONTENT_STANDARDS.md`. Run `pnpm run check` before finishing a change.

This repo uses pnpm: run `pnpm`, not `npm` or `npx` (`pnpm exec <tool>` for an installed tool).

## Working with agents

- **Screenshots** of the app: follow `docs/agents/visual-checks.md`.
- **Parallel build**, several tickets at once with sub-agents in worktrees: follow `docs/agents/parallel-build.md`.
