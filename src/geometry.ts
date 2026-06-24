import { Vector, vec } from 'excalibur';
import { CONFIG } from './config';

export type SideId = 'N' | 'E' | 'S' | 'W';
export const SIDES: readonly SideId[] = ['N', 'E', 'S', 'W'] as const;

// Box half-extent: the intersection square spans both lanes of each road.
export const BOX_HALF = CONFIG.laneWidth;

export interface SideGeometry {
  id: SideId;
  /** Outer origin (off-screen edge) where dist = 0. */
  start: Vector;
  /** Unit vector pointing inward toward the intersection. */
  dir: Vector;
  /** Travel distance from start at which the front bumper reaches the stop line. */
  stopDist: number;
  /** Travel distance past which a car has fully left the screen. */
  exitDist: number;
  /** True if the road for this side is vertical (N/S). */
  vertical: boolean;
}

/**
 * Build geometry for all four sides given the canvas center and size.
 * Incoming lanes are offset to one side so opposite streams don't share a line.
 */
export function buildSides(
  center: Vector,
  width: number,
  height: number,
): Record<SideId, SideGeometry> {
  const L = CONFIG.laneWidth / 2; // incoming-lane offset from road centerline
  const m = 80; // off-screen margin so cars spawn out of view

  const make = (id: SideId, start: Vector, dir: Vector): SideGeometry => {
    const toCenter = center.sub(start).dot(dir); // distance start -> center along dir
    return {
      id,
      start,
      dir,
      stopDist: toCenter - BOX_HALF,
      exitDist: toCenter + BOX_HALF + m,
      vertical: dir.x === 0,
    };
  };

  return {
    N: make('N', vec(center.x - L, -m), vec(0, 1)),
    S: make('S', vec(center.x + L, height + m), vec(0, -1)),
    E: make('E', vec(width + m, center.y - L), vec(-1, 0)),
    W: make('W', vec(-m, center.y + L), vec(1, 0)),
  };
}

/** Position of a car center at a given travel distance along a side. */
export function posAt(side: SideGeometry, dist: number): Vector {
  return side.start.add(side.dir.scale(dist));
}
