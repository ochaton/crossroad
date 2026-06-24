import { Color } from 'excalibur';

// All tunables for the MVP intersection toy. Rough by design — tune by feel.
export const CONFIG = {
  // Geometry (pixels)
  laneWidth: 56, // width of one lane; each road has 2 lanes (in + out)
  carLength: 40, // car size along travel direction
  carWidth: 26, // car size across travel direction
  gap: 14, // min gap between bumpers in a queue

  // Motion
  speed: 200, // px/sec cruising speed
  accel: 900, // px/sec^2 (how fast a car reaches cruising speed)
  reactionDelay: 180, // ms after green before the front car launches

  // Spawning (ms between arrivals per side)
  spawnMin: 1100,
  spawnMax: 2600,

  // Collision: hitbox shrinks inward this many px on each side of the visible car.
  hitboxShrink: 4,

  // Colors
  bg: Color.fromHex('#1d2025'),
  road: Color.fromHex('#33373f'),
  box: Color.fromHex('#3c414b'),
  stopBar: Color.fromHex('#d7dade'),
  carColor: Color.fromHex('#f2c14e'),
  carMoving: Color.fromHex('#7fd1b9'),
  carCrashed: Color.fromHex('#e54646'),
  crashMarker: Color.fromHex('#ff6b35'),
  greenTint: Color.fromRGB(80, 220, 120, 0.18),
  redTint: Color.fromRGB(230, 70, 70, 0.16),
  lightGreen: Color.fromHex('#36d65f'),
  lightRed: Color.fromHex('#e54646'),
} as const;

// Center-to-center spacing required between cars in a queue.
export const SPACING = CONFIG.carLength + CONFIG.gap;

// Fixed simulation tick (ms). Crash timing is consistent across frame rates.
export const TICK_MS = 1000 / 60;
