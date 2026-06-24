root: /Users/ochaton/projects/crossroad
updated: 2026-06-24 17:41
---
MVP traffic-intersection toy implemented in src/ (Excalibur + TS): 4 sides, tap-toggle
red/green, cars queue with headway and release through center on green, multi-green allowed.
pnpm check + build green; validated live (queues build, taps open greens, paths cross = risk).
Code-review fixes applied: fixed 900x900 resolution + FitScreen (resize/rotate-safe), car
color on release transition, SIDES hot-loop, SPACING const. All files untracked — not committed.
Next: final tap-screenshot on new build (Playwright click was interrupted), drop red-queues.png
+ .playwright-mcp/ via gitignore, then commit when approved. Open: deploy master vs main intent.
