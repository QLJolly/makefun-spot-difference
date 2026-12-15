// Everything drawn on the board: the desk backdrop, HUD with the counter
// and timer bar, the two framed postcards with their markers, and the
// title, map, pause, win and lose screens. Buttons register their hit
// rectangles here for the input handler.

import { PANELS, PANEL_H, PANEL_W } from './engine.js';
import { SCENES } from './scenes/index.js';
import { circle, ellipse, fillRR, glow, label, line, poly, rr, sparkle } from './paint.js';
import { isMuted } from './audio.js';

export const buttons = [];

const INK = '#3a2a20';
const CREAM = '#fdf6ec';
const CORAL = '#e84a6e';

function button(id, x, y, w, h, text, opts = {}) {
  buttons.push({ id, x, y, w, h });
  return { id, x, y, w, h, text, ...opts };
}

export function drawBoard(ctx, game) {
  buttons.length = 0;
  backdrop(ctx, game);
  if (game.screen === 'title') return drawTitle(ctx, game);
  if (game.screen === 'map') return drawMap(ctx, game);
  drawPlay(ctx, game);
  if (game.paused) drawPause(ctx, game);
  if (game.screen === 'win') drawWin(ctx, game);
  if (game.screen === 'lose') drawLose(ctx, game);
}

function backdrop(ctx, game) {
  const g = ctx.createRadialGradient(640, 330, 120, 640, 380, 860);
  g.addColorStop(0, '#5a4230');
  g.addColorStop(0.6, '#42301f');
  g.addColorStop(1, '#2b1e12');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 1280, 720);
  // Faint desk grain.
  ctx.strokeStyle = 'rgba(255,225,180,0.045)';
  ctx.lineWidth = 7;
  for (let i = 0; i < 9; i++) {
    ctx.beginPath();
    ctx.moveTo(0, 60 + i * 82);
    ctx.bezierCurveTo(420, 44 + i * 82, 860, 78 + i * 82, 1280, 56 + i * 82);
    ctx.stroke();
  }
  if (game.shake > 0) {
    const s = game.shake * 5;
    ctx.translate(Math.sin(game.time * 70) * s, Math.cos(game.time * 83) * s * 0.6);
  }
}

// ---------- play screen ----------

function drawPlay(ctx, game) {
  drawHud(ctx, game);
  drawPostcard(ctx, game, 0, new Set(), 'the original');
  drawPostcard(ctx, game, 1, new Set(game.scene.diffs.map((d) => d.id)), 'the twin');
  drawMarkers(ctx, game);
  drawEffects(ctx, game);
  drawBottomBar(ctx, game);
}

function drawHud(ctx, game) {
  const scene = game.scene;
  label(ctx, 'TWIN POSTCARDS', 52, 34, 21, '#f2d8ae', 'left');
  label(ctx, `${game.levelIndex + 1} · ${scene.name}`, 52, 62, 19, CREAM, 'left', 'normal');

  // The counter: pips for every difference, filled as they are found,
  // with the remaining count spelled out — the heart of the game.
  const total = scene.diffs.length;
  const found = game.found.size;
  const pipGap = 30;
  const pipX = 640 - ((total - 1) * pipGap) / 2;
  for (let i = 0; i < total; i++) {
    const x = pipX + i * pipGap;
    if (i < found) {
      circle(ctx, x, 36, 10, '#7dd87d');
      ctx.strokeStyle = '#fdf6ec';
      ctx.lineWidth = 2.6;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(x - 4.6, 36);
      ctx.lineTo(x - 1.2, 39.6);
      ctx.lineTo(x + 5, 31.6);
      ctx.stroke();
    } else {
      ctx.strokeStyle = 'rgba(253,246,236,0.75)';
      ctx.lineWidth = 2.4;
      ctx.beginPath();
      ctx.arc(x, 36, 10, 0, Math.PI * 2);
      ctx.stroke();
      label(ctx, '?', x, 37, 14, 'rgba(253,246,236,0.85)');
    }
  }
  label(
    ctx,
    game.remaining === 0 ? 'All found!' : `${found} of ${total} found · ${game.remaining} to go`,
    640, 66, 20, CREAM,
  );

  // Score and combo, right side.
  label(ctx, `${game.score}`, 1228, 34, 27, '#ffd94a', 'right');
  label(ctx, 'SCORE', 1228, 60, 13, 'rgba(253,246,236,0.75)', 'right');
  if (game.combo >= 2) {
    const pulse = 1 + Math.sin(game.time * 8) * 0.06;
    ctx.save();
    ctx.translate(1136, 38);
    ctx.scale(pulse, pulse);
    label(ctx, `combo ×${game.combo}`, 0, 0, 19, '#f28a4a', 'right');
    ctx.restore();
  }

  // Timer bar across the top of the postcards.
  const frac = Math.max(0, game.timeLeft / scene.time);
  fillRR(ctx, 52, 82, 1176, 10, 5, 'rgba(0,0,0,0.35)');
  const barColor = frac > 0.45 ? '#7dd87d' : frac > 0.2 ? '#f2c230' : '#e84a4a';
  if (frac > 0) fillRR(ctx, 52, 82, 1176 * frac, 10, 5, barColor);
  const secs = Math.ceil(game.timeLeft);
  const clock = `${Math.floor(secs / 60)}:${String(secs % 60).padStart(2, '0')}`;
  const urgent = secs <= 15 && game.screen === 'play';
  label(ctx, clock, 1228, 87, 16, urgent && Math.sin(game.time * 10) > 0 ? '#ffb3b3' : '#f2e2c4', 'right');
}

function drawPostcard(ctx, game, panel, changed, caption) {
  const origin = PANELS[panel];
  const fx = origin.x - 12;
  const fy = origin.y - 12;
  const fw = PANEL_W + 24;
  const fh = PANEL_H + 46;
  // Shadow, card, scene.
  ctx.save();
  ctx.shadowColor = 'rgba(0,0,0,0.5)';
  ctx.shadowBlur = 22;
  ctx.shadowOffsetY = 8;
  fillRR(ctx, fx, fy, fw, fh, 10, '#fffdf6');
  ctx.restore();
  ctx.save();
  rr(ctx, origin.x, origin.y, PANEL_W, PANEL_H, 5);
  ctx.clip();
  ctx.translate(origin.x, origin.y);
  game.scene.paint(ctx, PANEL_W, PANEL_H, changed, game.time);
  ctx.restore();
  ctx.strokeStyle = 'rgba(120,90,60,0.35)';
  ctx.lineWidth = 1.6;
  rr(ctx, origin.x, origin.y, PANEL_W, PANEL_H, 5);
  ctx.stroke();
  // Caption in the card's lower border, plus a postage stamp.
  label(ctx, `${game.scene.name} — ${caption}`, fx + 18, fy + fh - 17, 17, '#7d5a44', 'left', 'normal');
  stamp(ctx, fx + fw - 52, fy + fh - 40, panel === 0 ? '#5db8e8' : '#e86a8a');
}

function stamp(ctx, x, y, color) {
  ctx.save();
  ctx.translate(x + 19, y + 15);
  ctx.rotate(0.05);
  fillRR(ctx, -19, -15, 38, 30, 3, '#fffdf6');
  ctx.strokeStyle = 'rgba(120,90,60,0.6)';
  ctx.setLineDash([3, 3]);
  ctx.lineWidth = 1.6;
  ctx.strokeRect(-19, -15, 38, 30);
  ctx.setLineDash([]);
  fillRR(ctx, -14, -10, 28, 20, 2, color);
  sparkle(ctx, 0, 0, 7, '#fdf6ec');
  ctx.restore();
}

function drawMarkers(ctx, game) {
  for (const diff of game.scene.diffs) {
    const isFound = game.found.has(diff.id);
    const reveal = game.screen === 'lose' && !isFound;
    if (!isFound && !reveal) continue;
    for (const origin of PANELS) {
      const x = origin.x + diff.x;
      const y = origin.y + diff.y;
      if (reveal) {
        const pulse = 1 + Math.sin(game.time * 4.4) * 0.1;
        ring(ctx, x, y, diff.r * 0.86 * pulse, '#ffd94a', 4);
        ring(ctx, x, y, diff.r * 0.86 * pulse + 6, 'rgba(255,217,74,0.4)', 2.4);
      } else {
        const age = game.time - (game.markerBorn.get(diff.id) ?? 0);
        const pop = game.frozen ? 1 : Math.min(1, age * 4.5);
        const scale = 0.4 + 0.6 * (1 - Math.pow(1 - pop, 3));
        ring(ctx, x, y, diff.r * 0.84 * scale + 3, 'rgba(255,253,246,0.95)', 6.4);
        ring(ctx, x, y, diff.r * 0.84 * scale + 3, CORAL, 3.6);
        sparkle(ctx, x + diff.r * 0.62, y - diff.r * 0.62, 8 * scale, '#ffd94a');
      }
    }
  }
  // Hint pulse on both panels.
  if (game.hintPulse) {
    const age = game.time - game.hintPulse.born;
    for (const origin of PANELS) {
      const x = origin.x + game.hintPulse.x;
      const y = origin.y + game.hintPulse.y;
      for (let i = 0; i < 3; i++) {
        const phase = (age * 0.85 + i / 3) % 1;
        ring(ctx, x, y, 16 + phase * 64, `rgba(255,217,74,${0.85 * (1 - phase)})`, 4);
      }
      sparkle(ctx, x, y, 9, '#ffd94a', game.time * 2);
    }
  }
  // Wrong-guess crosses.
  for (const mark of game.wrongMarks) {
    const origin = PANELS[mark.panel];
    const x = origin.x + mark.x;
    const y = origin.y + mark.y;
    const fade = 1 - (game.time - mark.born) / 0.7;
    ctx.strokeStyle = `rgba(232,74,74,${fade})`;
    ctx.lineWidth = 5;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(x - 13, y - 13);
    ctx.lineTo(x + 13, y + 13);
    ctx.moveTo(x + 13, y - 13);
    ctx.lineTo(x - 13, y + 13);
    ctx.stroke();
  }
  // Keyboard reticle.
  if (game.reticle.visible && game.screen === 'play' && !game.paused) {
    const origin = PANELS[game.reticle.panel];
    const x = origin.x + game.reticle.x;
    const y = origin.y + game.reticle.y;
    ring(ctx, x, y, 21, 'rgba(255,253,246,0.95)', 5.4);
    ring(ctx, x, y, 21, '#3f7d9b', 3);
    circle(ctx, x, y, 3, '#3f7d9b');
    for (const [dx, dy] of [[0, -30], [0, 30], [-30, 0], [30, 0]]) {
      line(ctx, x + dx * 0.78, y + dy * 0.78, x + dx, y + dy, '#3f7d9b', 3.4);
    }
  }
}

function ring(ctx, x, y, r, color, width) {
  ctx.strokeStyle = color;
  ctx.lineWidth = width;
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.stroke();
}

function drawEffects(ctx, game) {
  for (const p of game.particles) {
    ctx.save();
    ctx.translate(p.x, p.y);
    ctx.rotate(p.x * 0.05 + p.y * 0.03);
    ctx.globalAlpha = Math.min(1, p.life * 1.8);
    fillRR(ctx, -p.size / 2, -p.size / 2, p.size, p.size * 0.62, 1.6, p.color);
    ctx.restore();
  }
  ctx.globalAlpha = 1;
  for (const p of game.popups) {
    ctx.globalAlpha = Math.min(1, p.life * 1.6);
    label(ctx, p.text, p.x + 2, p.y + 2, 27, 'rgba(58,42,32,0.75)');
    label(ctx, p.text, p.x, p.y, 27, '#ffd94a');
  }
  ctx.globalAlpha = 1;
}

function drawBottomBar(ctx, game) {
  const y = 640;
  drawButton(ctx, button('hint', 52, y, 196, 52, `Hint · ${game.hintsLeft} left`), game.hintsLeft > 0);
  drawButton(ctx, button('pause', 264, y, 128, 52, game.paused ? 'Resume' : 'Pause'), true);
  drawButton(ctx, button('map', 408, y, 128, 52, 'Postcards'), true);
  drawButton(ctx, button('mute', 1144, y, 84, 52, isMuted() ? 'Muted' : 'Sound'), true);
  if (game.messageVisible) {
    label(ctx, game.message, 840, y + 27, 20, '#f2e2c4');
  } else {
    label(ctx, 'Click a difference on either postcard · arrows + Enter work too', 840, y + 27, 17, 'rgba(242,226,196,0.66)', 'center', 'normal');
  }
}

function drawButton(ctx, btn, enabled, primary = false) {
  ctx.save();
  ctx.shadowColor = 'rgba(0,0,0,0.4)';
  ctx.shadowBlur = 10;
  ctx.shadowOffsetY = 4;
  fillRR(ctx, btn.x, btn.y, btn.w, btn.h, 14, primary ? CORAL : '#fdf3e0');
  ctx.restore();
  ctx.strokeStyle = primary ? '#b83a5a' : '#c9a86a';
  ctx.lineWidth = 2.2;
  rr(ctx, btn.x, btn.y, btn.w, btn.h, 14);
  ctx.stroke();
  label(
    ctx, btn.text, btn.x + btn.w / 2, btn.y + btn.h / 2 + 1, 20,
    primary ? '#fffdf6' : enabled ? INK : 'rgba(58,42,32,0.4)',
  );
}

// ---------- title screen ----------

function drawTitle(ctx, game) {
  // Two tilted mini postcards of the harbor, one already marked.
  miniPostcard(ctx, 196, 196, -0.045, SCENES[0], new Set(), game.time, []);
  miniPostcard(ctx, 712, 196, 0.04, SCENES[0], new Set(SCENES[0].diffs.map((d) => d.id)), game.time, [0, 2, 4]);
  label(ctx, 'TWIN POSTCARDS', 640, 96, 64, '#fdf3e0');
  label(ctx, 'Two postcards. Seven secrets. One sharp eye.', 640, 140, 23, '#f2d8ae', 'center', 'normal');
  drawButton(ctx, button('play', 520, 574, 240, 62, 'Start hunting'), true, true);
  drawButton(ctx, button('map', 792, 574, 200, 62, 'Postcards'), true);
  label(
    ctx,
    'Six illustrated scenes · click each difference on either card · hints pulse, mistakes cost time',
    640, 678, 18, 'rgba(242,226,196,0.8)', 'center', 'normal',
  );
  const totalStars = game.stars.reduce((a, b) => a + b, 0);
  if (totalStars > 0) label(ctx, `★ ${totalStars} of ${SCENES.length * 3} stars collected`, 640, 540, 19, '#ffd94a');
}

function miniPostcard(ctx, x, y, rot, scene, changed, t, marked) {
  const w = 372;
  const h = 312;
  ctx.save();
  ctx.translate(x + w / 2, y + h / 2);
  ctx.rotate(rot);
  ctx.shadowColor = 'rgba(0,0,0,0.5)';
  ctx.shadowBlur = 20;
  ctx.shadowOffsetY = 8;
  fillRR(ctx, -w / 2, -h / 2, w, h, 9, '#fffdf6');
  ctx.shadowColor = 'rgba(0,0,0,0)';
  ctx.shadowBlur = 0;
  ctx.shadowOffsetY = 0;
  ctx.save();
  rr(ctx, -w / 2 + 10, -h / 2 + 10, w - 20, h - 48, 5);
  ctx.clip();
  ctx.translate(-w / 2 + 10, -h / 2 + 10);
  ctx.scale((w - 20) / PANEL_W, (h - 48) / PANEL_H);
  scene.paint(ctx, PANEL_W, PANEL_H, changed, t);
  ctx.restore();
  for (const i of marked) {
    const d = scene.diffs[i];
    const mx = -w / 2 + 10 + (d.x / PANEL_W) * (w - 20);
    const my = -h / 2 + 10 + (d.y / PANEL_H) * (h - 48);
    ring(ctx, mx, my, 17, 'rgba(255,253,246,0.95)', 5);
    ring(ctx, mx, my, 17, CORAL, 3);
  }
  label(ctx, scene.name, -w / 2 + 16, h / 2 - 19, 16, '#7d5a44', 'left', 'normal');
  stamp(ctx, w / 2 - 50, h / 2 - 38, '#e86a8a');
  ctx.restore();
}

// ---------- map screen ----------

function drawMap(ctx, game) {
  label(ctx, 'YOUR POSTCARD ALBUM', 640, 66, 40, '#fdf3e0');
  label(ctx, 'Pick a scene. Finish one to unlock the next.', 640, 104, 20, '#f2d8ae', 'center', 'normal');
  SCENES.forEach((scene, i) => {
    const col = i % 3;
    const row = Math.floor(i / 3);
    const x = 96 + col * 376;
    const y = 142 + row * 252;
    const locked = i >= game.unlocked;
    ctx.save();
    ctx.shadowColor = 'rgba(0,0,0,0.45)';
    ctx.shadowBlur = 16;
    ctx.shadowOffsetY = 6;
    fillRR(ctx, x, y, 336, 228, 10, '#fffdf6');
    ctx.restore();
    ctx.save();
    rr(ctx, x + 10, y + 10, 316, 158, 6);
    ctx.clip();
    ctx.translate(x + 10, y + 10);
    ctx.scale(316 / PANEL_W, 158 / PANEL_H);
    scene.paint(ctx, PANEL_W, PANEL_H, new Set(), game.time);
    ctx.restore();
    if (locked) {
      fillRR(ctx, x + 10, y + 10, 316, 158, 6, 'rgba(43,30,18,0.55)');
      label(ctx, 'Locked', x + 168, y + 88, 24, '#fdf3e0');
    }
    label(ctx, `${i + 1} · ${scene.name}`, x + 16, y + 190, 20, INK, 'left');
    label(ctx, `${scene.diffs.length} differences`, x + 16, y + 214, 15, '#7d5a44', 'left', 'normal');
    for (let s = 0; s < 3; s++) {
      sparkle(ctx, x + 262 + s * 26, y + 196, 11, s < game.stars[i] ? '#f2b82e' : 'rgba(160,140,110,0.4)');
    }
    if (!locked) buttons.push({ id: `level:${i}`, x, y, w: 336, h: 228 });
  });
  drawButton(ctx, button('title', 540, 656, 200, 50, 'Back'), true);
}

// ---------- overlays ----------

function overlayCard(ctx, w, h) {
  ctx.fillStyle = 'rgba(30,20,12,0.55)';
  ctx.fillRect(0, 0, 1280, 720);
  const x = 640 - w / 2;
  const y = 360 - h / 2;
  ctx.save();
  ctx.shadowColor = 'rgba(0,0,0,0.55)';
  ctx.shadowBlur = 30;
  ctx.shadowOffsetY = 10;
  fillRR(ctx, x, y, w, h, 18, '#fff8ea');
  ctx.restore();
  ctx.strokeStyle = '#c9a86a';
  ctx.lineWidth = 2.4;
  rr(ctx, x, y, w, h, 18);
  ctx.stroke();
  return { x, y };
}

function drawPause(ctx, game) {
  const { x, y } = overlayCard(ctx, 420, 300);
  label(ctx, 'Paused', 640, y + 62, 42, INK);
  label(ctx, 'The postcards will wait.', 640, y + 104, 19, '#7d5a44', 'center', 'normal');
  drawButton(ctx, button('pause', x + 90, y + 140, 240, 56, 'Keep hunting'), true, true);
  drawButton(ctx, button('map', x + 90, y + 212, 240, 52, 'Postcard album'), true);
}

function drawWin(ctx, game) {
  drawEffects(ctx, game);
  const { x, y } = overlayCard(ctx, 520, 408);
  label(ctx, 'Postcard complete!', 640, y + 56, 40, INK);
  for (let s = 0; s < 3; s++) {
    const born = 0.25 + s * 0.3;
    const pop = game.frozen ? 1 : Math.max(0, Math.min(1, (game.time - (game.winAt ?? game.time) - born) * 3));
    if (pop > 0) {
      sparkle(
        ctx, 640 + (s - 1) * 76, y + 122, 30 * (0.5 + pop * 0.5),
        s < game.earnedStars ? '#f2b82e' : 'rgba(170,150,120,0.35)',
        game.time * 0.6 + s,
      );
    }
  }
  const rows = [
    ['Differences found', `${game.found.size} of ${game.scene.diffs.length}`],
    ['Time bonus', `+${game.timeBonus ?? 0}`],
    ['Mistakes · hints used', `${game.mistakes} · ${game.hintsUsed}`],
    ['Best combo', `×${Math.max(1, game.bestCombo)}`],
    ['Scene score', `${game.score}`],
  ];
  rows.forEach(([k, v], i) => {
    label(ctx, k, x + 64, y + 182 + i * 34, 19, '#7d5a44', 'left', 'normal');
    label(ctx, v, x + 456, y + 182 + i * 34, 19, INK, 'right');
  });
  const hasNext = game.levelIndex + 1 < SCENES.length;
  if (hasNext) drawButton(ctx, button('next', x + 52, y + 332, 196, 54, 'Next postcard'), true, true);
  else drawButton(ctx, button('map', x + 52, y + 332, 196, 54, 'Album'), true, true);
  drawButton(ctx, button('replay', x + 272, y + 332, 196, 54, 'Play again'), true);
}

function drawLose(ctx, game) {
  const { x, y } = overlayCard(ctx, 500, 330);
  label(ctx, 'Time slipped away', 640, y + 58, 38, INK);
  label(
    ctx,
    `${game.remaining} difference${game.remaining === 1 ? '' : 's'} still hiding — they are ringed in gold.`,
    640, y + 104, 19, '#7d5a44', 'center', 'normal',
  );
  label(ctx, `Found ${game.found.size} of ${game.scene.diffs.length} · score ${game.score}`, 640, y + 146, 20, INK);
  drawButton(ctx, button('replay', x + 52, y + 196, 188, 56, 'Try again'), true, true);
  drawButton(ctx, button('map', x + 260, y + 196, 188, 56, 'Postcard album'), true);
  label(ctx, 'Tip: hints cost points, mistakes cost time.', 640, y + 292, 16, '#a8895e', 'center', 'normal');
}
