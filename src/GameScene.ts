import {
  Actor,
  Circle,
  Color,
  type Engine,
  Font,
  Label,
  Rectangle,
  Scene,
  vec,
  type Vector,
} from 'excalibur';
import { Car } from './Car';
import { CONFIG, TICK_MS } from './config';
import { BOX_HALF, buildSides, SIDES, type SideId } from './geometry';
import { Side } from './Side';

type SimState = 'running' | 'crashed';

export class GameScene extends Scene {
  private sides: Record<SideId, Side> | null = null;
  private center = vec(0, 0);
  private simState: SimState = 'running';
  private tickAccum = 0;
  private engineRef!: Engine;

  override onInitialize(engine: Engine): void {
    this.engineRef = engine;
    this.setup(engine);
  }

  private setup(engine: Engine): void {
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

    this.input.pointers.primary.on('down', (evt) => {
      if (this.simState === 'crashed') {
        window.location.reload();
        return;
      }
      this.sides?.[this.sideAt(evt.worldPos)].toggle();
    });
  }

  override onPreUpdate(_engine: Engine, elapsed: number): void {
    if (!this.sides) return;

    this.tickAccum += elapsed;
    while (this.simState === 'running' && this.tickAccum >= TICK_MS) {
      this.simulateTick();
      this.tickAccum -= TICK_MS;
    }
  }

  private simulateTick(): void {
    for (const id of SIDES) {
      this.sides![id].update(TICK_MS);
    }
    this.checkCollisions();
  }

  private checkCollisions(): void {
    const vertCars = [...this.sides!.N.releasedCars(), ...this.sides!.S.releasedCars()];
    const horizCars = [...this.sides!.E.releasedCars(), ...this.sides!.W.releasedCars()];

    for (const v of vertCars) {
      for (const h of horizCars) {
        if (this.hitboxOverlap(v, h)) {
          this.triggerCrash(v, h);
          return;
        }
      }
    }
  }

  private hitboxOverlap(a: Car, b: Car): boolean {
    const s = CONFIG.hitboxShrink;
    const aHW = a.width / 2 - s;
    const aHH = a.height / 2 - s;
    const bHW = b.width / 2 - s;
    const bHH = b.height / 2 - s;
    return Math.abs(a.pos.x - b.pos.x) < aHW + bHW && Math.abs(a.pos.y - b.pos.y) < aHH + bHH;
  }

  private triggerCrash(a: Car, b: Car): void {
    this.simState = 'crashed';
    a.setCrashed();
    b.setCrashed();

    const crashPos = vec((a.pos.x + b.pos.x) / 2, (a.pos.y + b.pos.y) / 2);
    this.addCrashMarker(crashPos);
    this.showRetryOverlay();
  }

  private addCrashMarker(pos: Vector): void {
    // Outer flash ring
    const ring = new Actor({ pos, z: 20 });
    ring.graphics.use(new Circle({ radius: 24, color: Color.fromHex('#ff6b35') }));
    this.add(ring);

    // Inner dark dot — creates a "bullseye" crash icon
    const dot = new Actor({ pos, z: 21 });
    dot.graphics.use(new Circle({ radius: 10, color: Color.fromHex('#1d2025') }));
    this.add(dot);
  }

  private showRetryOverlay(): void {
    const { width, height } = this.engineRef.screen.resolution;
    const cx = width / 2;
    const ry = height * 0.78;

    // Pill background
    const pill = new Actor({ pos: vec(cx, ry), z: 50 });
    pill.graphics.use(
      new Rectangle({
        width: 300,
        height: 68,
        color: Color.fromRGB(20, 22, 26, 0.9),
      }),
    );
    this.add(pill);

    // "CRASH" heading
    const heading = new Label({
      text: 'CRASH',
      pos: vec(cx, ry - 16),
      z: 51,
      font: new Font({ size: 22, color: Color.fromHex('#e54646'), bold: true }),
    });
    this.add(heading);

    // "TAP TO RETRY" prompt
    const prompt = new Label({
      text: 'TAP TO RETRY',
      pos: vec(cx, ry + 14),
      z: 51,
      font: new Font({ size: 16, color: Color.fromHex('#d7dade') }),
    });
    this.add(prompt);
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
