# Parallel build

Building several tickets at once, each by a sub-agent in its own worktree.
Written after the v1 build (spec #1), where 14 tickets were built this way,
and refined after the v2 build (spec #23, 16 tickets).

## Steps for the main session

1. **Start fresh.** Begin the build in a new session, so the build has the
   whole context window and usage window to itself.
2. **Cut an integration branch** from `main` (for example `integration/v2`),
   push it, and open a **draft PR** to `main` straight away. Every ticket
   merges here; the integration branch reaches `main` through that one PR.
   Opening it first means every merge gets CI and a Vercel preview, and the
   Vercel bot comments the preview link (it only comments on a PR that exists
   when the build starts).
3. **Launch the frontier.** Start one agent per unblocked ticket, isolated in
   a worktree, with the brief below as its prompt plus the ticket number.
4. **Review each finished ticket** before merging it. Run the
   `code-review` skill against the ticket branch, from its merge-base with
   the integration branch: a standards review and a spec review against the
   ticket. For a ticket that changes only `content/`, start one reviewer
   that covers both axes against `docs/CONTENT_STANDARDS.md` and the
   ticket; the two reviews overlap almost entirely there. Every reviewer
   prompt says: read the ticket with
   `git diff <merge-base>...origin/<ticket branch>` and `git show`, and
   stay on the current branch of the main checkout. A sub-agent cannot start
   reviewers of its own, so this step belongs to the main session. Send real
   findings back to the ticket's agent (`SendMessage`) and merge once they
   are fixed.
5. **Merge and check.** First confirm `git branch --show-current` prints the
   integration branch: in v2 a reviewer left the main checkout on a ticket
   branch, and a merge silently landed unreviewed work. Then merge the
   ticket into the integration branch, run
   `E2E_PORT=4300 npm run check`, and push. Conflicts in code one agent knows
   best go back to that agent.
6. **Clean up the ticket.** Once it is merged: remove its worktree
   (`git worktree remove`) and delete its branch, including the
   `worktree-agent-*` branch the worktree tool creates.
7. **Repeat** from step 3 until every ticket is merged, then mark the draft
   PR to `main` ready for review. After it merges, delete the integration
   branch, local and remote.

Done when `git worktree list` shows only the main checkout and `git branch`
holds nothing merged.

## Splitting tickets to avoid conflicts

Parallel tickets that edit the same file conflict. In v1 they met in
`src/App.tsx` imports, `src/catalogue/build/content.test.ts` and the Journey
Progress core. When splitting, prefer tickets that add their own files, and
put shared-hub edits (routes, registries) in the ticket that lands first.

A ticket that changes what others build on (a new required content field, a
renamed export, a new shared Term ID) says so in its report, and the main
session passes it to the agents still working. In v2 that took four
hand-written heads-ups; the brief now asks each agent to read the
integration branch's log after merging it in, so most of these reach them
without a message.

## Brief for each ticket agent

Copy this into the agent's prompt, with the ticket number and the integration
branch filled in.

> Implement GitHub ticket #<n> for derrickmdillon/apex-to-aero, on your own
> branch in your own worktree. Base it on `origin/<integration branch>`
> (`git fetch` first). Before reporting done, merge the latest
> `origin/<integration branch>` into your branch.
>
> **Read first:** the spec and your ticket (`gh issue view <n> --comments`),
> `GLOSSARY.md`, `docs/adr/`, `CODING_STANDARDS.md`,
> `docs/TESTING_STANDARDS.md`, `DESIGN.md`, `docs/agents/visual-checks.md`,
> and `docs/CONTENT_STANDARDS.md` if you write content.
> Prototype branches (`prototype/*`) are reference only: read them with
> `git show origin/<branch>:<path>`.
>
> **Rules:**
>
> - Work only in your own worktree. The main checkout
>   (`C:\Code\apex-to-aero`) stays on its branch: read other branches with
>   `git show` or `git diff`.
> - Push only your own branch. The main session merges and opens PRs.
> - After merging `origin/<integration branch>` in, read its new commits
>   (`git log --stat`) for changes you build on: required content fields,
>   renamed exports, Term IDs.
> - Use the `tdd` skill, at the seams in `docs/TESTING_STANDARDS.md`.
> - `npm run check` passes before you finish. Run it on your own port so
>   parallel agents don't collide: `E2E_PORT=<4200 + ticket number> npm run check`.
> - A flaky test is a bug: report it, don't re-run past it.
> - Content follows `docs/CONTENT_STANDARDS.md`.
> - `.env.local` holds a token; it stays out of every commit.
> - Commit messages end with
>   `Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>`.
> - Stop every dev server you start before you finish.
>
> **Report back** briefly: branch, head commit, check result, anything left
> undone or left out for lack of a source, and any module, interface,
> required content field or renamed export later tickets build on.
