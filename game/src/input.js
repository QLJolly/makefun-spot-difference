// Mouse and keyboard input: clicks land on buttons first, then on the two
// postcards; arrow keys drive a reticle for keyboard-only hunting.

import { PANELS, PANEL_H, PANEL_W } from './engine.js';
import { buttons } from './render.js';
import { isMuted, playClick, setMuted } from './audio.js';

export function attachInput(canvas, game) {
  const toBoard = (event) => {
    const rect = canvas.getBoundingClientRect();
    return {
      x: ((event.clientX - rect.left) / rect.width) * 1280,
      y: ((event.clientY - rect.top) / rect.height) * 720,
    };
  };

  canvas.addEventListener('pointerdown', (event) => {
    const { x, y } = toBoard(event);
    const btn = [...buttons].reverse().find(
      (b) => x >= b.x && x <= b.x + b.w && y >= b.y && y <= b.y + b.h,
    );
    if (btn) {
      pressButton(game, btn.id);
      return;
    }
    if (game.screen !== 'play' || game.paused) return;
    for (let panel = 0; panel < 2; panel++) {
      const origin = PANELS[panel];
      const lx = x - origin.x;
      const ly = y - origin.y;
      if (lx >= 0 && lx <= PANEL_W && ly >= 0 && ly <= PANEL_H) {
        game.reticle = { panel, x: lx, y: ly, visible: false };
        game.guess(panel, lx, ly);
        return;
      }
    }
  });

  window.addEventListener('keydown', (event) => {
    const key = event.key.toLowerCase();
    if (key === 'm') {
      setMuted(!isMuted());
      return;
    }
    if (game.screen === 'title' && (key === 'enter' || key === ' ')) {
      pressButton(game, 'play');
      event.preventDefault();
      return;
    }
    if (game.screen !== 'play' && game.screen !== 'win' && game.screen !== 'lose') return;
    if (key === 'p' || key === 'escape') {
      if (game.screen === 'play') game.paused = !game.paused;
      return;
    }
    if (game.screen !== 'play' || game.paused) return;
    const step = event.shiftKey ? 42 : 17;
    const r = game.reticle;
    if (key === 'arrowleft' || key === 'a') r.x = Math.max(6, r.x - step);
    else if (key === 'arrowright' || key === 'd') r.x = Math.min(PANEL_W - 6, r.x + step);
    else if (key === 'arrowup' || key === 'w') r.y = Math.max(6, r.y - step);
    else if (key === 'arrowdown' || key === 's') r.y = Math.min(PANEL_H - 6, r.y + step);
    else if (key === 'tab') {
      r.panel = 1 - r.panel;
      event.preventDefault();
    } else if (key === 'enter' || key === ' ') {
      game.guess(r.panel, r.x, r.y);
      event.preventDefault();
      return;
    } else if (key === 'h') {
      game.useHint();
      return;
    } else {
      return;
    }
    r.visible = true;
    event.preventDefault();
  });
}

function pressButton(game, id) {
  playClick();
  if (id === 'play') game.startLevel(Math.min(game.levelIndex, game.unlocked - 1));
  else if (id === 'map') game.screen = 'map';
  else if (id === 'title') game.screen = 'title';
  else if (id === 'hint') game.useHint();
  else if (id === 'pause') game.paused = !game.paused;
  else if (id === 'mute') setMuted(!isMuted());
  else if (id === 'replay') game.startLevel(game.levelIndex);
  else if (id === 'next') game.startLevel(game.levelIndex + 1);
  else if (id.startsWith('level:')) game.startLevel(Number(id.slice(6)));
}
