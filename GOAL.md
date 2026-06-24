# GOAL.md

Current goal: make risky flow mechanically real on fixed ticks.

Reference: `GAME.md` -> `Risk Model`, `Traffic Feel`, `Core Success Metrics`.

## Must Prove

- multiple greens can create a visible dangerous situation
- a crash feels like the player's timing/judgment failed
- closing a green can feel like "I saved it in time"
- crash timing feels consistent across frame rates

## Done When

- traffic simulation advances on a fixed internal tick
- straight-through crossing flows can conflict in the center box
- cars use gameplay hitboxes slightly smaller than their visible bodies
- conflicting cars crash only when their timing overlaps
- near misses can happen without feeling like bugs
- crashed cars visibly stop or mark the crash point
- restart/retry is available if a crash ends the run
- the player can avoid a crash by closing a risky green early enough
- the result is readable without tutorial text

## Out

- score
- levels
- menu structure
- persistence
- PWA/offline
- scoreboard
- lane variants
- left/right turns
- advanced warnings
- realistic physics
- replay storage
- replay playback
- replay validation
