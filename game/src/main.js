// Boot: size the canvas, run the frame loop, and honour screenshot mode
// (?shot=cover|bakery|camp|win) which freezes a deterministic mid-game
// state for the entry's screenshots.

import { Game } from './engine.js';
import { drawBoard } from './render.js';
import { attachInput } from './input.js';
import { SCENES } from './scenes/index.js';

const canvas = document.getElementById('board');
const ctx = canvas.getContext('2d');
const game = new Game();
document.body.classList.add('playing');
attachInput(canvas, game);

applyShotMode(game);

let last = performance.now();
function frame(now) {
  const dt = Math.min(0.05, (now - last) / 1000);
  last = now;
  ctx.save();
  game.update(dt);
  drawBoard(ctx, game);
  ctx.restore();
  if (game.frozen) window.__shotReady = true;
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);

// Deterministic states for screenshots: the clock is frozen, some
// differences are already ringed, and the counter shows several remaining.
function applyShotMode(game) {
  const params = new URLSearchParams(location.search);
  const shot = params.get('shot');
  if (!shot) return;
  game.frozen = true;
  game.time = 7.3;
  const setups = {
    cover: { level: 0, found: [0, 2, 3], score: 375, combo: 3, timeLeft: 96, hintsLeft: 2 },
    bakery: { level: 1, found: [0, 2, 4], score: 425, combo: 2, timeLeft: 81, hintsLeft: 3 },
    camp: { level: 2, found: [1, 2, 4, 5], score: 650, combo: 4, timeLeft: 64, hintsLeft: 1 },
    win: { level: 3, found: 'all', score: 1180, combo: 5, timeLeft: 47, hintsLeft: 2 },
    market: { level: 4, found: [0, 3, 6], score: 520, combo: 3, timeLeft: 88, hintsLeft: 2 },
    reef: { level: 5, found: [2, 5, 7], score: 610, combo: 3, timeLeft: 73, hintsLeft: 1 },
  };
  if (shot === 'title' || shot === 'map') {
    game.unlocked = SCENES.length;
    game.stars = [3, 3, 2, 3, 1, 0];
    game.screen = shot;
    return;
  }
  const setup = setups[shot] ?? setups.cover;
  game.unlocked = SCENES.length;
  game.stars = [3, 3, 2, 0, 0, 0];
  game.startLevel(setup.level);
  const diffs = game.scene.diffs;
  const foundIdx = setup.found === 'all' ? diffs.map((_, i) => i) : setup.found;
  for (const i of foundIdx) {
    game.found.add(diffs[i].id);
    game.markerBorn.set(diffs[i].id, game.time - 2);
  }
  game.score = setup.score;
  game.combo = setup.combo;
  game.bestCombo = setup.combo;
  game.timeLeft = setup.timeLeft;
  game.hintsLeft = setup.hintsLeft;
  game.message = game.scene.tagline;
  if (shot === 'win') {
    game.earnedStars = 3;
    game.timeBonus = 235;
    game.mistakes = 1;
    game.hintsUsed = 0;
    game.winAt = game.time - 3;
    game.screen = 'win';
  }
}
