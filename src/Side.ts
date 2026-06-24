import { Actor, Circle, Rectangle, Scene } from 'excalibur';
import { CONFIG, SPACING } from './config';
import { Car } from './Car';
import { posAt, type SideGeometry } from './geometry';

/**
 * One approach side: owns its traffic light, car queue, spawning, and visuals.
 * Cars are kept ordered front-first (highest dist at index 0).
 */
export class Side {
  green = false;
  private greenSince = 0; // ms the light has been green
  private spawnTimer = 0; // ms until next spawn attempt
  private readonly cars: Car[] = [];

  private readonly tint: Rectangle;
  private readonly light: Circle;
  private readonly halfLen = CONFIG.carLength / 2;

  constructor(
    private readonly geo: SideGeometry,
    private readonly scene: Scene,
  ) {
    this.spawnTimer = randRange(0, CONFIG.spawnMax);

    // Approach tint: the incoming lane lights up green/red for instant readability.
    const stopPos = posAt(geo, geo.stopDist);
    const laneLen = geo.stopDist; // from outer edge to stop line
    const mid = posAt(geo, geo.stopDist / 2);
    const tintActor = new Actor({
      pos: mid,
      width: geo.vertical ? CONFIG.laneWidth : laneLen,
      height: geo.vertical ? laneLen : CONFIG.laneWidth,
      z: 1,
    });
    this.tint = new Rectangle({
      width: tintActor.width,
      height: tintActor.height,
      color: CONFIG.redTint,
    });
    tintActor.graphics.use(this.tint);
    scene.add(tintActor);

    // Stop bar across the lane at the stop line.
    const bar = new Actor({
      pos: stopPos,
      width: geo.vertical ? CONFIG.laneWidth : 6,
      height: geo.vertical ? 6 : CONFIG.laneWidth,
      z: 5,
    });
    bar.graphics.use(
      new Rectangle({ width: bar.width, height: bar.height, color: CONFIG.stopBar }),
    );
    scene.add(bar);

    // Light indicator: a dot sitting in the lane just before the stop bar.
    const lightPos = posAt(geo, geo.stopDist - 20);
    const lightActor = new Actor({ pos: lightPos, z: 6 });
    this.light = new Circle({ radius: 10, color: CONFIG.lightRed });
    lightActor.graphics.use(this.light);
    scene.add(lightActor);
  }

  toggle(): void {
    this.green = !this.green;
    if (this.green) this.greenSince = 0;
    this.light.color = this.green ? CONFIG.lightGreen : CONFIG.lightRed;
    this.tint.color = this.green ? CONFIG.greenTint : CONFIG.redTint;
  }

  /** Cars that have crossed the stop line and are not yet crashed. */
  releasedCars(): Car[] {
    return this.cars.filter((c) => c.released && !c.crashed);
  }

  /** Step the simulation for this side. dtMs in milliseconds. */
  update(dtMs: number): void {
    const dt = dtMs / 1000;
    if (this.green) this.greenSince += dtMs;

    this.spawn(dtMs);

    // Front-to-back: each car is limited by the stop line and the car ahead.
    const canLaunch = this.green && this.greenSince >= CONFIG.reactionDelay;
    let leader: Car | undefined;
    for (const car of this.cars) {
      const byLeader = leader ? leader.dist - SPACING : Infinity;
      let target = byLeader;
      if (!car.released && !canLaunch) {
        // Hold at the stop line (front bumper on the line).
        target = Math.min(target, this.geo.stopDist - this.halfLen);
      }
      car.advanceTo(target, dt);
      leader = car;
    }

    // Remove cars that have cleared the screen (front of list first).
    for (;;) {
      const front = this.cars[0];
      if (!front || front.dist < this.geo.exitDist) break;
      this.cars.shift();
      front.kill();
    }
  }

  private spawn(dtMs: number): void {
    this.spawnTimer -= dtMs;
    if (this.spawnTimer > 0) return;
    this.spawnTimer = randRange(CONFIG.spawnMin, CONFIG.spawnMax);

    // Only spawn if there's room at the tail; otherwise pressure is already maxed.
    const tail = this.cars[this.cars.length - 1];
    if (tail && tail.dist < SPACING) return;

    const car = new Car(this.geo);
    this.cars.push(car);
    this.scene.add(car);
  }
}

function randRange(min: number, max: number): number {
  return min + Math.random() * (max - min);
}
