# STATUS.md

Single implementation surface. Owned by Claude. Tracks the current `GOAL.md`.

**Goal status:** `done` — crash tuning goal complete.
_(values: in-progress / needs-human-input / done / stuck)_

## Plan

1. Add `TICK_MS` constant + `hitboxShrink` to config
   → check yourself
2. `Car.setCrashed()` + `crashed` flag — freeze car, change color
3. `Side.releasedCars()` — expose in-box cars for collision check
4. `GameScene`: fixed-tick accumulator, collision loop, `triggerCrash()`, retry overlay
   → check yourself (pnpm check)
5. Validate: `pnpm check` + live playtest via Playwright

## Progress

- [x] Skeleton: Vite + TS + Excalibur + ESLint/Prettier + CI + Pages deploy
- [x] Geometry + roads/box/stop bars (`geometry.ts`, `GameScene.ts`)
- [x] Lights + tap wedges + tint/dot feedback (`Side.ts`)
- [x] Car spawn + queue + headway (`Car.ts`, `Side.ts`)
- [x] Green release + reaction delay + straight-through + multi-green
- [x] MVP validated: `pnpm check` green, live playtest. Committed (3841407).
- [x] Fixed simulation tick at 60 ticks/sec (`TICK_MS` in `config.ts`, accumulator in `GameScene`)
- [x] Hitbox collision: AABB with `hitboxShrink=4` — near-misses possible
- [x] `Car.setCrashed()`: freezes car, turns it red
- [x] `Side.releasedCars()`: returns in-box non-crashed cars for collision check
- [x] Crash marker (orange bullseye) at crash point
- [x] "CRASH / TAP TO RETRY" overlay; tap reloads page
- [x] Validated: `pnpm check` green; Playwright confirms crash detection + retry works

## Blockers

- Pages source must be set to "GitHub Actions" in repo settings (human, one-time).

## Feedback

Claude's disagreements / concerns for human review. Non-blocking.

- `window.location.reload()` for retry is simple and correct for now; if in-engine reset
  is ever needed (e.g. for replay or score tracking), `GameScene` will need a `reset()`
  method that kills all actors and re-runs `setup()`.
- Deploy targets `master`; no `main` branch exists in repo, so `master` is the working+deploy branch.
