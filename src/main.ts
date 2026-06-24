import { DisplayMode, Engine } from 'excalibur';
import { CONFIG } from './config';
import { GameScene } from './GameScene';

const engine = new Engine({
  canvasElementId: 'game',
  // Fixed square play area scaled to fit any screen — stable on phone rotation.
  resolution: { width: 900, height: 900 },
  displayMode: DisplayMode.FitScreen,
  backgroundColor: CONFIG.bg,
  antialiasing: true,
  scenes: { game: GameScene },
});

await engine.start();
await engine.goToScene('game');
