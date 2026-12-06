# Visual checks

A screenshot read back into the session is large: one full-page PNG can cost
more context than the whole of `DESIGN.md`. In the v1 build, screenshots were
the biggest reason the main session ran out of context.

- **Delegate the look.** Have a sub-agent take and judge the screenshots, and
  report back in words: what is wrong, where, at which width. The main session
  reads the report, not the images.
- **Shrink what you must read yourself.** Screenshot the element, not the full
  page, at the width you are checking (desktop 1280, phone 360).
- **Show the user, don't read it.** When the user wants to judge a look, run
  the dev server and give them the URL. Their eyes are the check
  (`docs/TESTING_STANDARDS.md`: the look is checked by a person).
- **Keep files out of the main checkout.** Screenshots and browser snapshots
  go in your own worktree or `.playwright-mcp/` (gitignored), never in a
  tracked folder.
