# GAME.md

Game requirements, ideas, and decisions.

This file is design-facing first. It should describe what the game must feel like to a player before it describes how it is built.

## Core Feeling

Status: approved

The game is about manually controlling one busy intersection and feeling the tension between flow and danger.

The player should feel:

- in direct control of the intersection
- tempted to open more green lights than is strictly safe
- responsible when a risky combination causes a crash
- rewarded when several streams move smoothly at once
- pressured by queues building up on different sides

The main fantasy is not "solving a traffic puzzle perfectly". It is "being the human operator who dares to squeeze more throughput out of a dangerous system".

## Core Scope

Status: approved

The starting game is one intersection.

Required:

- 4 entry sides: north, east, south, west
- cars arrive from each side
- every car has an intent: left, straight, or right
- queues form before the intersection
- the player manually controls traffic lights
- cars that enter the intersection continue through it

Not part of the starting core:

- multiple intersections
- campaign levels
- public scoreboard
- persistent progression
- complex lane layouts

## Player Control

Status: approved

The player controls 4 independent traffic lights:

- N
- E
- S
- W

Each light has only two states:

- red
- green

Tapping a side toggles its light.

If a side is green, all cars from that side may enter according to their intent: left, straight, or right.

## Risk Model

Status: approved

The game must allow dangerous combinations.

The system should not prevent the player from turning on multiple conflicting green lights. The player may even turn all 4 lights green.

This is central to the game feel:

- safe play is easier but slower
- risky play can increase throughput
- crashes should feel like the player's timing or judgment failed
- the game should create "I can still save this" moments

## Traffic Feel

Status: approved

Traffic should feel arcade-like, not realistic.

Required feeling:

- cars arrive steadily enough to create pressure
- queues visibly communicate urgency
- cars do not instantly launch on green
- streams have rhythm because of headway between cars
- the intersection has readable trajectories
- the player can learn which flows are dangerous together

Core simulation ideas:

- buffer or queue size per side
- headway between cars
- reaction delay after green
- clear movement paths through the intersection
- conflict zones
- crashes

## Visual Readability

Status: approved

The visual style should be minimal and highly readable, closer to shapez.io than to a realistic traffic simulator.

Required:

- simple geometry
- clear lane and path shapes
- cars as simple forms
- strong signal state readability
- low decoration
- traffic flows readable at a glance

The player must be able to understand pressure, risk, and motion without studying a complex scene.

## Starting Mode

Status: approved

The first real product target is endless sandbox.

The design priority is:

1. make one endless intersection fun
2. tune pressure and player decisions
3. add progression, levels, and scoreboard later

This means the early game should be judged by whether the basic loop stays interesting without external rewards.

## Minimal Valuable Product

Status: approved

The first developer goal is a playable intersection toy that proves the core feeling.

The player must be able to:

- see one readable four-way intersection
- see queues of cars waiting on all 4 sides
- tap each side to toggle that side between red and green
- watch cars enter from green sides
- create unsafe combinations by opening multiple greens
- understand, without instruction text, that more green means more flow and more risk

The MVP is valuable only if it already creates the basic emotional loop:

1. queues build pressure
2. the player opens a green to release pressure
3. the player is tempted to open another green
4. traffic flow improves
5. the player sees that overlapping flows can become dangerous

Required in the MVP:

- 1 intersection
- 4 independent red/green signals
- simple car spawning
- visible queues
- cars moving through the intersection
- at least straight-moving traffic
- immediate tap feedback
- mobile-friendly input zones

Allowed to be rough in the MVP:

- art polish
- exact traffic balance
- scoring
- sound
- persistence
- menu structure
- full crash logic

Not required in the MVP:

- levels
- scoreboard
- offline/PWA
- replay
- deterministic simulation
- left/right turn complexity
- lane variants
- advanced warnings

The MVP should be judged by a 60-second playtest: if a new player can tap lights, move cars, feel queue pressure, and try a risky multi-green state within one minute, the MVP is doing its job.

## Core Success Metrics

Status: approved

The first playable version should help answer these design questions:

- Does tapping lights feel immediate and understandable?
- Do queues create pressure without becoming noise?
- Does opening multiple greens feel tempting?
- Are crashes understandable after they happen?
- Can the player form skill around timing, rhythm, and risk?
- Is the intersection readable on a phone-sized screen?

## Delayed Ideas

Status: delayed

Long tap for temporary directional unload:

- interesting as an advanced control
- not part of the starting model
- should wait until the basic tap-to-toggle model is proven fun

Public scoreboard:

- accepted as a future direction
- depends on deterministic replay validation
- not useful before endless mode is fun

Offline / PWA:

- accepted as future product requirement
- important for phone and travel use
- not part of core game feel validation

Levels and progression:

- accepted as future structure
- should not come before endless sandbox tuning

Lane complexity:

- possible future difficulty growth
- includes left-only, straight-right, and varied road layouts
- delayed until the one-lane/one-stream-per-side model is readable and fun

## Rejected Ideas

Status: rejected

12-phase traffic-light control:

- rejected for the starting model
- too indirect for the desired player feeling
- weakens the fantasy of manually taking risky control

Automatic safety enforcement:

- rejected for the starting model
- the game should not choose safe combinations for the player
- danger and responsibility are part of the core skill

Levels before endless sandbox:

- rejected as the first product order
- fixed challenges should come after the basic loop is proven fun

## Open Core Questions

Status: open

These questions affect player feel and should be answered before adding outer systems:

- How much warning should the player get before a crash?
- Should danger be shown only through readable trajectories, or also through explicit warning UI?
- How strict should conflict zones feel: forgiving arcade timing or harsh collision logic?
- How large should queues be before pressure feels stressful instead of frustrating?
- Should right turns be mostly safe, or equally part of the risk system?
- How fast should the game ramp from calm to overload in endless mode?
