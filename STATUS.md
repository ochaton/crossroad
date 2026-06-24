# STATUS.md

Single implementation surface. Owned by Claude. Tracks the current `GOAL.md`.

**Goal status:** `in-progress` — MVP intersection toy being implemented.
_(values: in-progress / needs-human-input / done / stuck)_

## Plan

1. Geometry + draw intersection (roads, center box, stop bars)
   → check yourself
2. 4 traffic lights + tap zones → toggle red/green, immediate visual feedback
   → consult GOAL.md (tap feels direct?)
3. Car spawning + queueing with headway per side
   → check yourself
4. Green release w/ reaction delay → cars drive straight through, exit; multiple greens allowed
   → consult GOAL.md (readable in 60s? tempting/risky?)
5. Validate: `pnpm check` + `run` + `code-review`

Scope: straight-through traffic only. No crash logic (out per GOAL). Risk is
communicated by visible path overlap when multiple greens are open.

## Progress

- [x] Skeleton: Vite + TS + Excalibur + ESLint/Prettier + CI + Pages deploy
- [x] Geometry + roads/box/stop bars (`geometry.ts`, `GameScene.ts`)
- [x] Lights + tap wedges + tint/dot feedback (`Side.ts`)
- [x] Car spawn + queue + headway (`Car.ts`, `Side.ts`)
- [x] Green release + reaction delay + straight-through + multi-green
- [x] Validate: `pnpm check` green, `pnpm build` green, live playtest via CDP
      (queues build under red; tapping N+W → green tint/dot + cars release as
      cyan; conflicting paths cross center box = readable risk). code-review pending.

## Blockers

- Pages source must be set to "GitHub Actions" in repo settings (human, one-time).

## Feedback

Claude's disagreements / concerns for human review. Non-blocking.

- `GOAL.md` deploys from `master`, but repo's nominal main branch is `main`. CI covers both; deploy targets `master`. Confirm intent.
