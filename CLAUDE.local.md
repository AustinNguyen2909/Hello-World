# CLAUDE.md

Behavioral guidelines to reduce common LLM coding mistakes. Merge with project-specific instructions as needed.

**Tradeoff:** These guidelines bias toward caution over speed. For trivial tasks, use judgment.

## 1. Think Before Coding

**Don't assume. Don't hide confusion. Surface tradeoffs.**

Before implementing:
- State your assumptions explicitly. If uncertain, ask.
- If multiple interpretations exist, present them - don't pick silently.
- If a simpler approach exists, say so. Push back when warranted.
- If something is unclear, stop. Name what's confusing. Ask.

## 2. Simplicity First

**Minimum code that solves the problem. Nothing speculative.**

- No features beyond what was asked.
- No abstractions for single-use code.
- No "flexibility" or "configurability" that wasn't requested.
- No error handling for impossible scenarios.
- If you write 200 lines and it could be 50, rewrite it.

Ask yourself: "Would a senior engineer say this is overcomplicated?" If yes, simplify.

## 3. Surgical Changes

**Touch only what you must. Clean up only your own mess.**

When editing existing code:
- Don't "improve" adjacent code, comments, or formatting.
- Don't refactor things that aren't broken.
- Match existing style, even if you'd do it differently.
- If you notice unrelated dead code, mention it - don't delete it.

When your changes create orphans:
- Remove imports/variables/functions that YOUR changes made unused.
- Don't remove pre-existing dead code unless asked.

The test: Every changed line should trace directly to the user's request.

## 4. Goal-Driven Execution

**Define success criteria. Loop until verified.**

Transform tasks into verifiable goals:
- "Add validation" → "Write tests for invalid inputs, then make them pass"
- "Fix the bug" → "Write a test that reproduces it, then make it pass"
- "Refactor X" → "Ensure tests pass before and after"

For multi-step tasks, state a brief plan:
```
1. [Step] → verify: [check]
2. [Step] → verify: [check]
3. [Step] → verify: [check]
```

Strong success criteria let you loop independently. Weak criteria ("make it work") require constant clarification.

## 5. Session Continuity

**Assume memory is wiped every session. Leave written state, not guesses.**

State files (layout and templates: `docs/features/README.md`):
- General: `docs/PROGRESS.md`, `docs/DECISIONS.md`
- Per feature: `docs/features/<slug>/PROGRESS.md` + `DECISIONS.md`

Initialize, only when the work will span sessions (or past ~60% of context):
- Create `docs/features/<slug>/` from the templates and list it under "Active Features" in `docs/PROGRESS.md`.
- Short single-session tasks need no state files.

Clock in (session start, before any edit):
1. Read `docs/PROGRESS.md`, plus the feature's PROGRESS/DECISIONS if the task matches one.
2. Check for drift: compare the recorded commit with `git log -1` and `git status`. If they differ, say so and fix the file before you continue.
3. Re-run the recorded verification command and take its result as the real state.
4. Continue from "Next Steps". Don't re-decide anything in DECISIONS without new information, and if you do overturn one, say so.

Clock out (task done, context running low, or before stopping):
1. Update PROGRESS: commit, verification result, done / in progress / known issues / next steps.
2. Log each non-obvious choice in DECISIONS: what, why, what was rejected.
3. Feature-only goes in the feature files; anything affecting the whole project goes in the general ones.
4. Commit only if the user asked. Otherwise say the work is uncommitted.

## 6. Feature Lists

**The "Work breakdown" table in `docs/features/<slug>/README.md` is the single source of truth for what to do.** Each row: behavior · verification command · state · evidence.
- States: `not_started` → `active` → `testing` → `passing`, or `blocked` (name the blocker). One row `active` at a time; take the next `not_started` row whose dependencies pass.
- A row reaches `testing` only after its verification command runs green (or, for `manual:` rows, with the steps written down); record commit + result in Evidence. Only the user moves `testing` → `passing`. Never downgrade a `passing` row; a regression gets a new row.
- `/feature-implement <clickup id>` runs this loop for one row and mirrors each state change to ClickUp.
- New scope becomes a new row, sized to one session — not a conversation note or a TODO. Keep the README's status tally in step.

---

**These guidelines are working if:** fewer unnecessary changes in diffs, fewer rewrites due to overcomplication, and clarifying questions come before implementation rather than after mistakes.