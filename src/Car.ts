import { Actor, Rectangle } from 'excalibur';
import { CONFIG } from './config';
import { posAt, type SideGeometry } from './geometry';

/** A single car traveling straight through the intersection along one side. */
export class Car extends Actor {
  /** Travel distance from the side's outer origin (monotonically increasing). */
  dist = 0;
  /** Current forward speed (px/sec). */
  fwdSpeed = 0;
  /** Once past the stop line, the car ignores the light and just clears. */
  released = false;
  /** Set when this car is involved in a crash — stops all movement. */
  crashed = false;

  private readonly graphic: Rectangle;

  constructor(private readonly side: SideGeometry) {
    super({
      pos: posAt(side, 0),
      width: side.vertical ? CONFIG.carWidth : CONFIG.carLength,
      height: side.vertical ? CONFIG.carLength : CONFIG.carWidth,
      z: 10,
    });
    this.graphic = new Rectangle({
      width: this.width,
      height: this.height,
      color: CONFIG.carColor,
    });
    this.graphics.use(this.graphic);
  }

  /** Mark this car as crashed: freeze it and change color. */
  setCrashed(): void {
    this.crashed = true;
    this.fwdSpeed = 0;
    this.graphic.color = CONFIG.carCrashed;
  }

  /** Advance toward a target distance, accelerating up to cruising speed. */
  advanceTo(targetDist: number, dtSeconds: number): void {
    if (this.crashed) return;
    const remaining = targetDist - this.dist;
    if (remaining <= 0.5) {
      this.fwdSpeed = 0;
      return;
    }
    // Accelerate, but don't overshoot a tight gap.
    this.fwdSpeed = Math.min(CONFIG.speed, this.fwdSpeed + CONFIG.accel * dtSeconds);
    const step = Math.min(this.fwdSpeed * dtSeconds, remaining);
    this.dist += step;
    if (!this.released && this.dist >= this.side.stopDist) {
      // Crossed the stop line: now committed through the intersection.
      this.released = true;
      this.graphic.color = CONFIG.carMoving;
    }
    this.pos = posAt(this.side, this.dist);
  }
}
