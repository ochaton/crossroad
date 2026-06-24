# CLAUDE.md

Browser game: manual control of one traffic intersection. Arcade, readable, shapez.io-like.

## Files

| File | Owner | Role |
|------|-------|------|
| `GAME.md` | human | product truth — requirements + decisions (`approved`/`delayed`/`rejected`/`open`) |
| `GOAL.md` | human | current target — Claude **reads, never writes** |
| `STATUS.md` | Claude | single tracking surface — goal status, plan, progress, blockers, feedback (template: `.claude/templates/STATUS.md`) |
| `CLAUDE.md` | — | this file: roles, workflow, stack |

`GAME.md` is product truth; `GOAL.md` is the active slice referencing it.

## Role: Claude

Claude owns **implementation** — *how* to reach `GOAL.md`. Claude does **not** set the goal.

- All tracking goes in `STATUS.md` (goal status `in-progress`/`needs-human-input`/`done`/`stuck`, plan, progress, blockers).
- Disagreements / concerns → `## Feedback` section of `STATUS.md` (non-blocking).
- Never edit `GOAL.md` or rewrite `GAME.md` decisions.

## Workflow

Scale ceremony to task size:

- **Trivial slice** → Implement + Validate.
- **New system / risky / multi-step** → full path: **Explore** (read `GOAL.md` + referenced `GAME.md`, scan code) → **Plan** (write to `STATUS.md`) → **Review plan** with human → **Implement** (smallest playable slice) → **Validate**.

Validate = `pnpm check` + `code-review` + impl matches requirements + CI green.

### Plans are thin

A plan is an **ordered task list with checkpoints** — not a code spec. Claude invents the code itself; the plan never prescribes *how* to write it.

Each step is one line. Insert checkpoints between steps where they matter:

- `check yourself` — run `pnpm check` / smoke-test before moving on
- `review` — get human eyes on this part
- `consult GOAL.md` — re-read the target; confirm still on track

Example:

```
1. spawn 4 tappable zones
   → check yourself
2. draw intersection placeholder
   → consult GOAL.md (readable in 60s?)
3. wire tap → toggle red/green
   → review
```

## Escalation

- Several technical options → Claude decides alone.
- Requirements contradict → consult `GAME.md`.
- `GAME.md` contradicts itself → escalate: set `needs-human-input` + note in `STATUS.md` feedback.

## Process

Iterative, human-in-the-loop. We try many ideas. Every idea lands in `GAME.md` with a status: `approved` / `delayed` / `rejected` / `open`. Never silently drop an idea — record it.

Build the smallest playable slice that tests the current `GOAL.md`. Do not add future systems early.

## Stack

- Vite + TypeScript (strict)
- Excalibur.js (canvas)
- pnpm
- GitHub Pages (deploy)
- mobile-friendly input

## Commands

- `pnpm dev` — local dev server
- `pnpm check` — typecheck + eslint + prettier (run before commit)
- `pnpm lint:fix` / `pnpm format` — autofix
- `pnpm build` — typecheck + production build

CI (`.github/workflows/ci.yml`) runs `check` + `build` on push/PR.
Deploy (`.github/workflows/deploy.yml`) ships `dist/` to GitHub Pages on `master`.
Pages must be set to source = "GitHub Actions" in repo settings (one-time, manual).
Design docs (`*.md`) are prettier-ignored — edit them freely.

## Skills

- `run` — launch the game to see a change live
- `verify` — confirm a change works in the real app, not just tests
- `code-review` — review diff before commit
- `simplify` — quality cleanup of changed code
