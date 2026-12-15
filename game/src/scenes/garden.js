// Scene 4 — Garden Tea Party. Sunflowers, bunting and a table laid for
// guests who are mostly butterflies; seven differences at the party.

import { circle, cloud, ellipse, fillRR, groundShadow, heart, label, leaf, line, poly, skyGradient, sparkle } from '../paint.js';
import { seeded } from '../rng.js';

export const garden = {
  id: 'garden',
  name: 'Garden Tea Party',
  tagline: 'Someone has been nibbling the cake. Again.',
  time: 140,
  hints: 3,
  diffs: [
    { id: 'bird', x: 458, y: 128, r: 32, label: 'the birdhouse guest' },
    { id: 'butterfly', x: 138, y: 148, r: 32, label: 'a butterfly' },
    { id: 'sunflower', x: 500, y: 216, r: 34, label: 'the tallest sunflower' },
    { id: 'steamheart', x: 292, y: 262, r: 30, label: 'the teapot steam' },
    { id: 'slice', x: 362, y: 292, r: 32, label: 'the cake slice' },
    { id: 'cup', x: 216, y: 322, r: 30, label: 'a teacup' },
    { id: 'can', x: 98, y: 400, r: 34, label: 'the watering can' },
  ],
  paint(ctx, W, H, changed, t) {
    const rng = seeded(4404);
    skyGradient(ctx, W, H, [[0, '#8ec9ee'], [0.55, '#cdeef7'], [0.8, '#fdf3d0'], [1, '#fdf3d0']]);
    circle(ctx, 516, 48, 24, '#ffe9a8');
    cloud(ctx, 110, 48, 0.8, 'rgba(255,255,255,0.95)');
    cloud(ctx, 330, 34, 0.62, 'rgba(255,255,255,0.92)');

    // Hedge row and picket fence.
    ctx.fillStyle = '#4a8a4e';
    ctx.beginPath();
    ctx.ellipse(W / 2, 300, 360, 96, 0, Math.PI, Math.PI * 2);
    ctx.fill();
    for (let i = 0; i < 46; i++) {
      const x = rng.range(0, W);
      const y = rng.range(216, 292);
      circle(ctx, x, y, rng.range(9, 18), i % 3 ? '#54965a' : '#3f7d44');
    }
    for (let i = 0; i < 30; i++) {
      circle(ctx, rng.range(4, W - 4), rng.range(224, 288), 3, ['#e86a8a', '#f2c230', '#fdf6ec'][i % 3]);
    }
    for (let i = 0; i < 14; i++) {
      const x = 8 + i * 41;
      fillRR(ctx, x, 272, 15, 66, 4, '#fdf6ec');
      poly(ctx, [[x, 276], [x + 7.5, 262], [x + 15, 276]], '#fdf6ec');
    }
    fillRR(ctx, 0, 292, W, 8, 3, '#f2e6d0');
    fillRR(ctx, 0, 318, W, 8, 3, '#f2e6d0');

    // Lawn.
    ctx.fillStyle = '#7db85e';
    ctx.fillRect(0, 338, W, H - 338);
    ctx.fillStyle = '#8fc96e';
    ctx.beginPath();
    ctx.ellipse(W / 2, 486, 340, 92, 0, 0, Math.PI * 2);
    ctx.fill();
    for (let i = 0; i < 34; i++) {
      const x = rng.range(6, W - 6);
      const y = rng.range(352, 462);
      circle(ctx, x, y, 2.6, ['#fdf6ec', '#f2c230', '#e8a0c2'][i % 3]);
      line(ctx, x, y + 2, x, y + 7, '#5d9e4a', 1.6);
    }
    // Stepping stones to the table.
    for (const [sx, sy, sr] of [[150, 448, 26], [216, 458, 30], [292, 450, 26], [362, 458, 30]]) {
      ellipse(ctx, sx, sy, sr, sr * 0.34, '#d9d2c2');
      ellipse(ctx, sx, sy - 2, sr - 5, sr * 0.3, '#e8e2d2');
    }

    // Bunting between two poles.
    line(ctx, 52, 338, 52, 128, '#8a6a44', 5);
    line(ctx, 508, 338, 508, 128, '#8a6a44', 5);
    ctx.strokeStyle = 'rgba(120,90,60,0.8)';
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.moveTo(52, 132);
    ctx.quadraticCurveTo(280, 196, 508, 132);
    ctx.stroke();
    const bunt = ['#e86a8a', '#f2c230', '#5db8a8', '#e88a4a', '#a88ae8'];
    for (let i = 0; i < 13; i++) {
      const u = (i + 0.5) / 13;
      const x = 52 + u * 456;
      const y = 132 + Math.sin(u * Math.PI) * 40;
      poly(ctx, [[x - 11, y], [x + 11, y], [x, y + 21]], bunt[i % 5]);
    }

    // Birdhouse on the right pole, guest in or out.
    birdhouse(ctx, 458, 128, !changed.has('bird'));

    // Sunflowers along the fence.
    sunflower(ctx, 500, 338, 1.15, changed.has('sunflower'));
    sunflower(ctx, 66, 342, 0.9, false);
    sunflower(ctx, 108, 346, 0.68, false);

    // Butterflies.
    butterfly(ctx, 138, 148, '#e86a8a', t, !changed.has('butterfly'));
    butterfly(ctx, 402, 178, '#5db8e8', t + 2, true);
    butterfly(ctx, 248, 118, '#f2a93b', t + 4, true);

    // The tea table.
    teaTable(ctx, changed, t);

    // Two garden chairs.
    chair(ctx, 158, 402, '#e8f2f7');
    chair(ctx, 428, 402, '#f7e8ee');

    // Watering can and a terracotta pot.
    wateringCan(ctx, 98, 424, changed.has('can') ? '#c24a5a' : '#3f9e8e');
    poly(ctx, [[462, 416], [494, 416], [488, 446], [468, 446]], '#b85a3a');
    fillRR(ctx, 459, 408, 38, 10, 3, '#c96a44');
    for (const [dx, dy] of [[-8, -18], [4, -26], [14, -16]]) {
      leaf(ctx, 478, 410, 22, -Math.PI / 2 + dx * 0.04, '#4a8a4e');
      circle(ctx, 478 + dx, 410 + dy, 5.5, '#e86a8a');
    }

    // A bee doing its rounds.
    const beeX = 320 + Math.sin(t * 1.3) * 60;
    const beeY = 226 + Math.cos(t * 2.1) * 16;
    ellipse(ctx, beeX, beeY, 9, 7, '#f2c230');
    line(ctx, beeX - 2, beeY - 6, beeX - 2, beeY + 6, '#43304d', 3.4);
    line(ctx, beeX + 3, beeY - 6, beeX + 3, beeY + 6, '#43304d', 3.4);
    ellipse(ctx, beeX - 1, beeY - 10, 7, 4, 'rgba(255,255,255,0.75)', -0.5);
  },
};

function teaTable(ctx, changed, t) {
  const cx = 292;
  groundShadow(ctx, cx, 442, 128, 0.22);
  // Legs and tablecloth.
  line(ctx, cx - 92, 352, cx - 104, 438, '#8a6a44', 7);
  line(ctx, cx + 92, 352, cx + 104, 438, '#8a6a44', 7);
  poly(ctx, [[cx - 128, 338], [cx + 128, 338], [cx + 108, 404], [cx - 108, 404]], '#fdf6ec');
  ctx.fillStyle = '#f7e3ee';
  for (let i = 0; i < 6; i++) {
    ctx.beginPath();
    ctx.ellipse(cx - 106 + i * 42, 404, 21, 9, 0, 0, Math.PI);
    ctx.fill();
  }
  // Gingham checks on the cloth.
  ctx.save();
  poly(ctx, [[cx - 128, 338], [cx + 128, 338], [cx + 108, 404], [cx - 108, 404]], 'rgba(0,0,0,0)');
  ctx.clip();
  ctx.fillStyle = 'rgba(232,106,138,0.16)';
  for (let i = 0; i < 7; i++) ctx.fillRect(cx - 128 + i * 38, 338, 19, 70);
  for (let i = 0; i < 3; i++) ctx.fillRect(cx - 128, 344 + i * 22, 256, 11);
  ctx.restore();
  ellipse(ctx, cx, 338, 128, 17, '#fffaf0');
  ellipse(ctx, cx, 336, 118, 14, '#fdf0dc');

  // Teapot with heart-shaped steam.
  teapot(ctx, cx - 6, 336);
  if (!changed.has('steamheart')) {
    const rise = Math.sin(t * 2) * 2.4;
    heart(ctx, cx + 2, 262 + rise, 1.15, 'rgba(232,106,138,0.9)');
    heart(ctx, cx - 16, 282 - rise, 0.7, 'rgba(232,150,170,0.75)');
  } else {
    ctx.strokeStyle = 'rgba(160,170,180,0.8)';
    ctx.lineWidth = 3;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(cx, 288);
    ctx.quadraticCurveTo(cx - 8, 274, cx, 262);
    ctx.stroke();
  }

  // Cake stand, slice present or already taken.
  line(ctx, cx + 70, 336, cx + 70, 316, '#b8c4cc', 4.4);
  ellipse(ctx, cx + 70, 314, 40, 7, '#dfe8ee');
  fillRR(ctx, cx + 38, 284, 64, 30, 7, '#fdf6ec');
  fillRR(ctx, cx + 38, 284, 64, 13, 7, '#8ac2e8');
  for (let i = 0; i < 5; i++) circle(ctx, cx + 48 + i * 12, 298, 4.4, '#8ac2e8');
  for (const dx of [50, 70, 90]) circle(ctx, cx + dx, 280, 5, '#c22a3a');
  if (!changed.has('slice')) {
    // A plated slice in front of the stand.
    ellipse(ctx, cx + 72, 344, 24, 6, '#dfe8ee');
    poly(ctx, [[cx + 58, 342], [cx + 86, 342], [cx + 72, 320]], '#fdf6ec');
    poly(ctx, [[cx + 63, 334], [cx + 81, 334], [cx + 72, 320]], '#8ac2e8');
    circle(ctx, cx + 72, 318, 4.4, '#c22a3a');
  } else {
    ellipse(ctx, cx + 72, 344, 24, 6, '#dfe8ee');
    for (const dx of [64, 74, 82]) circle(ctx, cx + dx, 342, 2, '#d9b88a');
  }

  // Teacups: three settings, one may be missing.
  teacup(ctx, cx - 96, 336, '#e86a8a');
  if (!changed.has('cup')) teacup(ctx, cx - 76, 322, '#5db8a8');
  teacup(ctx, cx + 108, 330, '#f2a93b');
  // Jam jar and spoon.
  fillRR(ctx, cx - 44, 316, 20, 22, 5, '#c22a3a');
  fillRR(ctx, cx - 46, 310, 24, 8, 3, '#f2c230');
  label(ctx, 'JAM', cx - 34, 328, 9, '#fdf6ec');
}

function teapot(ctx, x, baseY) {
  ellipse(ctx, x, baseY - 22, 34, 26, '#e86a8a');
  ellipse(ctx, x - 8, baseY - 30, 20, 15, '#f28aa8');
  // Spout and handle.
  poly(ctx, [[x + 28, baseY - 34], [x + 52, baseY - 48], [x + 54, baseY - 40], [x + 32, baseY - 20]], '#e86a8a');
  ctx.strokeStyle = '#c24a6e';
  ctx.lineWidth = 6;
  ctx.beginPath();
  ctx.arc(x - 36, baseY - 24, 15, Math.PI * 0.55, Math.PI * 1.5);
  ctx.stroke();
  // Lid and knob.
  ellipse(ctx, x, baseY - 46, 17, 7, '#c24a6e');
  circle(ctx, x, baseY - 53, 5.5, '#f2c230');
  // Polka dots.
  for (const [dx, dy] of [[-16, -18], [2, -12], [16, -24], [-4, -32], [12, -38]]) {
    circle(ctx, x + dx, baseY + dy, 3.6, 'rgba(255,246,236,0.9)');
  }
  ellipse(ctx, x, baseY - 1, 26, 4.5, '#c24a6e');
}

function teacup(ctx, x, baseY, color) {
  ellipse(ctx, x, baseY + 1, 17, 4.4, '#dfe8ee');
  poly(ctx, [[x - 13, baseY - 14], [x + 13, baseY - 14], [x + 9, baseY], [x - 9, baseY]], '#fdf6ec');
  fillRR(ctx, x - 13, baseY - 14, 26, 6, 3, color);
  ellipse(ctx, x, baseY - 14, 13, 3.6, '#c98a5a');
  ctx.strokeStyle = color;
  ctx.lineWidth = 3.2;
  ctx.beginPath();
  ctx.arc(x + 15, baseY - 8, 5.5, -Math.PI / 2, Math.PI / 2);
  ctx.stroke();
}

function chair(ctx, x, groundY, color) {
  groundShadow(ctx, x, groundY + 34, 34, 0.18);
  line(ctx, x - 24, groundY - 6, x - 28, groundY + 34, '#8a6a44', 5.4);
  line(ctx, x + 24, groundY - 6, x + 28, groundY + 34, '#8a6a44', 5.4);
  fillRR(ctx, x - 30, groundY - 14, 60, 11, 5, color);
  for (const dx of [-24, -8, 8, 24]) line(ctx, x + dx, groundY - 14, x + dx, groundY - 58, '#8a6a44', 4.6);
  fillRR(ctx, x - 30, groundY - 66, 60, 12, 6, color);
  // Cushion.
  fillRR(ctx, x - 24, groundY - 24, 48, 12, 6, '#e8a0c2');
}

function sunflower(ctx, x, groundY, s, drooping) {
  ctx.save();
  ctx.translate(x, groundY);
  ctx.scale(s, s);
  ctx.strokeStyle = '#4a7d3a';
  ctx.lineWidth = 6;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.quadraticCurveTo(4, -60, drooping ? 16 : 0, -108);
  ctx.stroke();
  leaf(ctx, 2, -44, 34, 0.5, '#5d9e4a');
  leaf(ctx, 0, -70, 28, Math.PI - 0.6, '#54965a');
  const hx = drooping ? 20 : 0;
  const hy = drooping ? -104 : -118;
  ctx.save();
  ctx.translate(hx, hy);
  if (drooping) ctx.rotate(0.85);
  for (let i = 0; i < 14; i++) {
    const a = (i / 14) * Math.PI * 2;
    ellipse(ctx, Math.cos(a) * 21, Math.sin(a) * 21, 13, 6, '#f2b82e', a);
  }
  circle(ctx, 0, 0, 17, '#7d4a24');
  circle(ctx, 0, 0, 13, '#96602e');
  for (let i = 0; i < 12; i++) {
    const a = i * 2.4;
    circle(ctx, Math.cos(a) * 8, Math.sin(a) * 8, 1.9, '#6e3f1c');
  }
  ctx.restore();
  ctx.restore();
}

function butterfly(ctx, x, y, color, t, present) {
  if (!present) return;
  const bobY = y + Math.sin(t * 2.4 + x) * 6;
  const flap = 0.55 + Math.abs(Math.sin(t * 9 + x)) * 0.45;
  ctx.save();
  ctx.translate(x + Math.sin(t * 0.8 + x) * 10, bobY);
  for (const side of [-1, 1]) {
    ctx.save();
    ctx.scale(side * flap, 1);
    ellipse(ctx, 13, -7, 14, 9, color, -0.5);
    ellipse(ctx, 11, 7, 11, 7.5, color, 0.5);
    circle(ctx, 16, -8, 3.4, 'rgba(255,246,236,0.9)');
    ctx.restore();
  }
  ellipse(ctx, 0, 0, 3.4, 11, '#43304d');
  circle(ctx, 0, -12, 4, '#43304d');
  ctx.strokeStyle = '#43304d';
  ctx.lineWidth = 1.8;
  ctx.beginPath();
  ctx.moveTo(0, -15);
  ctx.quadraticCurveTo(-7, -24, -11, -23);
  ctx.moveTo(0, -15);
  ctx.quadraticCurveTo(7, -24, 11, -23);
  ctx.stroke();
  ctx.restore();
}

function birdhouse(ctx, x, y, withBird) {
  line(ctx, x, y + 44, x, y + 96, '#8a6a44', 6);
  fillRR(ctx, x - 24, y - 6, 48, 52, 5, '#e88a4a');
  poly(ctx, [[x - 30, y - 4], [x, y - 32], [x + 30, y - 4]], '#a84a3a');
  circle(ctx, x, y + 12, 11, '#5d3a2a');
  line(ctx, x - 12, y + 30, x + 12, y + 30, '#8a6a44', 4.4);
  if (withBird) {
    circle(ctx, x, y + 10, 9.5, '#5db8e8');
    ellipse(ctx, x, y + 16, 6.5, 5, '#fdf6ec');
    circle(ctx, x - 3.4, y + 7, 1.9, '#26303e');
    circle(ctx, x + 3.4, y + 7, 1.9, '#26303e');
    poly(ctx, [[x - 3, y + 12], [x + 3, y + 12], [x, y + 16]], '#f2a93b');
    poly(ctx, [[x - 6, y + 2], [x, y - 6], [x + 6, y + 2]], '#3f8ec2');
  }
  sparkle(ctx, x - 30, y - 26, 5, '#f2c230');
}

function wateringCan(ctx, x, groundY, color) {
  groundShadow(ctx, x, groundY + 4, 34, 0.2);
  fillRR(ctx, x - 24, groundY - 38, 48, 38, 9, color);
  ellipse(ctx, x, groundY - 38, 24, 7, 'rgba(255,255,255,0.25)');
  // Spout with rose head.
  poly(ctx, [[x - 20, groundY - 30], [x - 48, groundY - 52], [x - 40, groundY - 60], [x - 14, groundY - 40]], color);
  ellipse(ctx, x - 46, groundY - 58, 10, 6, color, -0.7);
  // Handle.
  ctx.strokeStyle = color;
  ctx.lineWidth = 6;
  ctx.beginPath();
  ctx.arc(x + 26, groundY - 26, 15, -Math.PI / 2, Math.PI / 2);
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(x, groundY - 40, 17, Math.PI, Math.PI * 2);
  ctx.stroke();
  // Water drops from the rose.
  for (const [dx, dy] of [[-56, -44], [-50, -34], [-60, -30]]) {
    ellipse(ctx, x + dx, groundY + dy, 2.6, 4, 'rgba(120,190,240,0.9)');
  }
  circle(ctx, x, groundY - 20, 7, 'rgba(255,246,236,0.85)');
  sparkle(ctx, x, groundY - 20, 4.6, '#f2a93b');
}
