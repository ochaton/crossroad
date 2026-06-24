import { Actor, type Engine, Rectangle, Scene, vec, type Vector } from 'excalibur';
import { CONFIG } from './config';
import { BOX_HALF, buildSides, SIDES, type SideId } from './geometry';
import { Side } from './Side';

export class GameScene extends Scene {
  private sides: Record<SideId, Side> | null = null;
  private center = vec(0, 0);

  override onInitialize(engine: Engine): void {
    // Fixed logical resolution (set on the Engine) — independent of device size,
    // so rotation/resize just rescales and geometry never goes stale or zero.
    const { width, height } = engine.screen.resolution;
    this.center = vec(width / 2, height / 2);

    this.drawRoads(width, height);

    const geo = buildSides(this.center, width, height);
    this.sides = {
      N: new Side(geo.N, this),
      E: new Side(geo.E, this),
      S: new Side(geo.S, this),
      W: new Side(geo.W, this),
    };

    // Tap anywhere in a side's screen wedge toggles that light — forgiving on phones.
    this.input.pointers.primary.on('down', (evt) => {
      this.sides?.[this.sideAt(evt.worldPos)].toggle();
    });
  }

  override onPreUpdate(_engine: Engine, elapsed: number): void {
    if (!this.sides) return;
    for (const id of SIDES) {
      this.sides[id].update(elapsed);
    }
  }

  private sideAt(p: Vector): SideId {
    const dx = p.x - this.center.x;
    const dy = p.y - this.center.y;
    if (Math.abs(dx) > Math.abs(dy)) return dx < 0 ? 'W' : 'E';
    return dy < 0 ? 'N' : 'S';
  }

  private drawRoads(width: number, height: number): void {
    const roadW = BOX_HALF * 2;
    const addRect = (pos: Vector, w: number, h: number, color: typeof CONFIG.road, z: number) => {
      const a = new Actor({ pos, width: w, height: h, z });
      a.graphics.use(new Rectangle({ width: w, height: h, color }));
      this.add(a);
    };
    addRect(vec(this.center.x, height / 2), roadW, height, CONFIG.road, 0); // vertical road
    addRect(vec(width / 2, this.center.y), width, roadW, CONFIG.road, 0); // horizontal road
    addRect(this.center, roadW, roadW, CONFIG.box, 0); // intersection box
  }
}
