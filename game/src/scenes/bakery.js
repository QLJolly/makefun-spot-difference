// Scene 2 — Bakery Morning. A striped awning, a window full of cakes and a
// cat on the sill; six differences hide in the details of the shopfront.

import { circle, cloud, ellipse, fillRR, glow, groundShadow, label, line, poly, rr, skyGradient, sparkle } from '../paint.js';
import { seeded } from '../rng.js';

export const bakery = {
  id: 'bakery',
  name: 'Bakery Morning',
  tagline: 'Fresh croissants, and something is not quite right.',
  time: 150,
  hints: 3,
  diffs: [
    { id: 'awning', x: 280, y: 128, r: 38, label: 'the awning stripes' },
    { id: 'sign', x: 280, y: 72, r: 36, label: 'the shop sign' },
    { id: 'cherry', x: 196, y: 214, r: 32, label: 'the cherry on the cake' },
    { id: 'catbow', x: 330, y: 308, r: 32, label: 'the cat on the sill' },
    { id: 'basket', x: 478, y: 368, r: 34, label: 'the bicycle basket' },
    { id: 'chalk', x: 92, y: 356, r: 34, label: 'the chalkboard menu' },
  ],
  paint(ctx, W, H, changed, t) {
    const rng = seeded(2202);
    skyGradient(ctx, W, H, [[0, '#a8d4f0'], [0.5, '#d9ecf7'], [0.78, '#fdf0d5'], [1, '#fdf0d5']]);
    glow(ctx, 64, 58, 90, 'rgba(255,230,160,0.7)');
    circle(ctx, 64, 58, 27, '#ffe9a8');
    cloud(ctx, 452, 52, 0.85, 'rgba(255,255,255,0.92)');
    cloud(ctx, 168, 38, 0.62, 'rgba(255,255,255,0.9)');

    // Neighbouring rooftops peeking at the edges.
    poly(ctx, [[0, 150], [58, 108], [116, 150]], '#b06a5a');
    fillRR(ctx, 8, 150, 100, 260, 0, '#e8c9a8');
    poly(ctx, [[448, 142], [506, 102], [560, 142]], '#7d8aa8');
    fillRR(ctx, 456, 142, 104, 268, 0, '#c9d4e4');
    for (const [wx, wy] of [[30, 190], [66, 190], [30, 248], [66, 248], [480, 184], [516, 184], [480, 240]]) {
      fillRR(ctx, wx, wy, 22, 30, 3, '#fff6e0');
      line(ctx, wx + 11, wy, wx + 11, wy + 30, '#a8895e', 2);
    }

    // The bakery facade.
    fillRR(ctx, 116, 96, 328, 314, 6, '#fdf3e0');
    fillRR(ctx, 116, 96, 328, 14, 6, '#e8d3ae');
    poly(ctx, [[104, 100], [280, 44], [456, 100]], '#a84a3a');
    poly(ctx, [[104, 100], [280, 44], [456, 100], [440, 100], [280, 58], [120, 100]], '#c05a44');
    // Chimney with a curl of smoke.
    fillRR(ctx, 384, 52, 26, 40, 3, '#96605a');
    fillRR(ctx, 380, 46, 34, 10, 3, '#7d4a44');
    for (let i = 0; i < 3; i++) {
      const sy = 34 - i * 13;
      const sx = 397 + Math.sin(t * 1.2 + i * 1.7) * 5 + i * 4;
      circle(ctx, sx, sy, 7 + i * 3, 'rgba(255,255,255,0.75)');
    }

    // Shop sign.
    fillRR(ctx, 176, 52, 208, 40, 10, '#5d3a2a');
    fillRR(ctx, 182, 58, 196, 28, 7, '#fdf3e0');
    label(ctx, changed.has('sign') ? 'CRUMB & GO' : 'CRUMB & CO', 280, 73, 25, '#5d3a2a');
    sparkle(ctx, 196, 72, 6, '#e8a13a');
    sparkle(ctx, 364, 72, 6, '#e8a13a');

    // Striped awning over the window.
    const stripeA = changed.has('awning') ? '#3f9e6e' : '#d84a4a';
    for (let i = 0; i < 10; i++) {
      const x = 140 + i * 28;
      poly(ctx, [[x, 112], [x + 28, 112], [x + 34, 148], [x - 6, 148]], i % 2 ? '#fdf6ec' : stripeA);
      circle(ctx, x + 14, 148, 14, i % 2 ? '#fdf6ec' : stripeA);
    }
    fillRR(ctx, 134, 106, 292, 10, 4, '#5d3a2a');

    // Bunting under the awning.
    const buntColors = ['#e86a8a', '#f2c230', '#3f9e6e', '#4a90c2', '#e88a4a'];
    for (let i = 0; i < 11; i++) {
      const x = 148 + i * 27;
      const y = 168 + Math.sin((i / 10) * Math.PI) * 7;
      poly(ctx, [[x, y], [x + 20, y], [x + 10, y + 17]], buntColors[i % 5]);
    }

    // Big window with shelves of bakes.
    fillRR(ctx, 140, 196, 210, 168, 8, '#7d4a34');
    fillRR(ctx, 148, 204, 194, 152, 6, '#fff2d8');
    const winGlow = ctx.createLinearGradient(148, 204, 342, 356);
    winGlow.addColorStop(0, 'rgba(255,214,150,0.55)');
    winGlow.addColorStop(1, 'rgba(255,214,150,0)');
    ctx.fillStyle = winGlow;
    rr(ctx, 148, 204, 194, 152, 6);
    ctx.fill();
    // Shelves.
    fillRR(ctx, 148, 282, 194, 7, 3, '#a86a44');
    fillRR(ctx, 148, 330, 194, 7, 3, '#a86a44');
    cakeStand(ctx, 196, 282, !changed.has('cherry'));
    loafRow(ctx, 262, 282);
    cupcakeRow(ctx, 176, 330);
    croissantPile(ctx, 286, 330);
    // Window frame cross.
    line(ctx, 245, 204, 245, 356, '#7d4a34', 6);
    // Glass shine.
    poly(ctx, [[170, 356], [226, 204], [254, 204], [198, 356]], 'rgba(255,255,255,0.16)');

    // Door with a round window and an OPEN sign.
    fillRR(ctx, 372, 206, 58, 204, 8, '#3f7d6e');
    circle(ctx, 401, 248, 19, '#fdf3e0');
    circle(ctx, 401, 248, 15, '#bfe0ea');
    fillRR(ctx, 382, 292, 38, 20, 4, '#fdf3e0');
    label(ctx, 'OPEN', 401, 303, 13, '#a84a3a');
    circle(ctx, 420, 330, 4.5, '#f2c230');
    fillRR(ctx, 378, 356, 46, 8, 3, '#2e5d52');

    // Cat on the window sill, with (or without) her bow.
    fillRR(ctx, 132, 362, 226, 12, 4, '#a86a44');
    sillCat(ctx, 322, 362, !changed.has('catbow'));

    // Pavement and cobbles.
    ctx.fillStyle = '#d9c4a3';
    ctx.fillRect(0, 410, W, 60);
    ctx.strokeStyle = 'rgba(140,110,75,0.5)';
    ctx.lineWidth = 2;
    for (let i = 0; i < 12; i++) {
      ctx.beginPath();
      ctx.ellipse(28 + i * 48, 438 + (i % 2) * 16, 22, 8, 0, 0, Math.PI * 2);
      ctx.stroke();
    }

    // Chalkboard menu on the pavement.
    groundShadow(ctx, 92, 416, 34);
    poly(ctx, [[62, 322], [122, 322], [128, 414], [56, 414]], '#5d3a2a');
    poly(ctx, [[68, 330], [116, 330], [120, 406], [64, 406]], '#33473e');
    label(ctx, 'TODAY', 92, 344, 14, '#fdf6ec');
    label(ctx, 'sourdough', 92, 364, 12.5, '#e8f2e4', 'center', 'normal');
    label(ctx, changed.has('chalk') ? 'buns .... 8' : 'buns .... 3', 92, 384, 12.5, '#e8f2e4', 'center', 'normal');
    sparkle(ctx, 76, 398, 5, '#f2c230');

    // Bicycle leaning by the door, basket of flowers.
    bicycle(ctx, 486, 398, changed.has('basket'));

    // Flower pots flanking the door.
    flowerPot(ctx, 356, 398, '#e86a8a');
    flowerPot(ctx, 140, 402, '#f2c230');
  },
};

function cakeStand(ctx, x, y, withCherry) {
  line(ctx, x, y - 6, x, y - 22, '#b8c4cc', 4);
  ellipse(ctx, x, y - 24, 34, 6, '#dfe8ee');
  // Layer cake.
  fillRR(ctx, x - 26, y - 52, 52, 28, 6, '#fdf6ec');
  fillRR(ctx, x - 26, y - 52, 52, 12, 6, '#e86a8a');
  for (let i = 0; i < 5; i++) circle(ctx, x - 18 + i * 9, y - 38, 4, '#e86a8a');
  fillRR(ctx, x - 18, y - 68, 36, 18, 5, '#fdf6ec');
  fillRR(ctx, x - 18, y - 68, 36, 9, 5, '#f2a0b8');
  if (withCherry) {
    circle(ctx, x, y - 74, 6.5, '#c22a3a');
    ctx.strokeStyle = '#5d7d3a';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(x, y - 79);
    ctx.quadraticCurveTo(x + 5, y - 86, x + 9, y - 85);
    ctx.stroke();
    circle(ctx, x - 2, y - 76, 2, 'rgba(255,255,255,0.8)');
  }
}

function loafRow(ctx, x, y) {
  for (let i = 0; i < 3; i++) {
    const lx = x + i * 30;
    ellipse(ctx, lx, y - 12, 17, 12, '#d99a4e');
    ellipse(ctx, lx, y - 16, 14, 9, '#e8b06a');
    ctx.strokeStyle = '#b87a34';
    ctx.lineWidth = 2;
    for (const dx of [-7, 0, 7]) {
      ctx.beginPath();
      ctx.moveTo(lx + dx - 3, y - 22);
      ctx.lineTo(lx + dx + 3, y - 15);
      ctx.stroke();
    }
  }
}

function cupcakeRow(ctx, x, y) {
  const frost = ['#e86a8a', '#8ac2e8', '#f2c230', '#a8d88a'];
  for (let i = 0; i < 4; i++) {
    const cx = x + i * 30;
    poly(ctx, [[cx - 10, y - 16], [cx + 10, y - 16], [cx + 7, y], [cx - 7, y]], '#c98a5a');
    circle(ctx, cx - 6, y - 18, 7, frost[i]);
    circle(ctx, cx + 6, y - 18, 7, frost[i]);
    circle(ctx, cx, y - 25, 7.5, frost[i]);
    circle(ctx, cx, y - 32, 3.2, '#c22a3a');
  }
}

function croissantPile(ctx, x, y) {
  for (const [dx, dy, rot] of [[-16, -8, 0.4], [14, -8, -0.4], [0, -20, 0.1]]) {
    ctx.save();
    ctx.translate(x + dx, y + dy);
    ctx.rotate(rot);
    ctx.fillStyle = '#e0a050';
    ctx.beginPath();
    ctx.ellipse(0, 0, 19, 10, 0, Math.PI * 0.15, Math.PI * 0.85, false);
    ctx.ellipse(0, -3, 13, 7, 0, Math.PI * 0.85, Math.PI * 0.15, true);
    ctx.fill();
    ctx.strokeStyle = '#b87a34';
    ctx.lineWidth = 2;
    for (const sx of [-9, 0, 9]) {
      ctx.beginPath();
      ctx.moveTo(sx, -8);
      ctx.lineTo(sx, 2);
      ctx.stroke();
    }
    ctx.restore();
  }
}

function sillCat(ctx, x, y, withBow) {
  // Sitting ginger cat, tail curled around her paws.
  ellipse(ctx, x, y - 16, 17, 19, '#e8944a');
  circle(ctx, x, y - 42, 14, '#e8944a');
  poly(ctx, [[x - 12, y - 50], [x - 10, y - 64], [x - 2, y - 54]], '#e8944a');
  poly(ctx, [[x + 12, y - 50], [x + 10, y - 64], [x + 2, y - 54]], '#e8944a');
  poly(ctx, [[x - 10, y - 52], [x - 9, y - 60], [x - 4, y - 54]], '#f2b8a0');
  poly(ctx, [[x + 10, y - 52], [x + 9, y - 60], [x + 4, y - 54]], '#f2b8a0');
  ellipse(ctx, x, y - 12, 9, 13, '#fdf0dc');
  ctx.strokeStyle = '#c46a2a';
  ctx.lineWidth = 2.4;
  for (const dy of [-30, -22]) {
    ctx.beginPath();
    ctx.moveTo(x - 13, y + dy);
    ctx.lineTo(x - 7, y + dy + 2);
    ctx.moveTo(x + 13, y + dy);
    ctx.lineTo(x + 7, y + dy + 2);
    ctx.stroke();
  }
  // Closed happy eyes and a tiny nose.
  ctx.strokeStyle = '#5d3a2a';
  ctx.lineWidth = 2;
  for (const dx of [-6, 6]) {
    ctx.beginPath();
    ctx.arc(x + dx, y - 44, 3.4, Math.PI * 0.15, Math.PI * 0.85);
    ctx.stroke();
  }
  poly(ctx, [[x - 2.4, y - 38], [x + 2.4, y - 38], [x, y - 35]], '#d86a7a');
  ctx.strokeStyle = '#e8944a';
  ctx.lineWidth = 6;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(x + 14, y - 4);
  ctx.quadraticCurveTo(x + 30, y - 2, x + 26, y - 16);
  ctx.stroke();
  if (withBow) {
    poly(ctx, [[x + 8, y - 58], [x + 20, y - 64], [x + 19, y - 50]], '#d84a6e');
    poly(ctx, [[x + 8, y - 58], [x - 2, y - 64], [x - 1, y - 50]], '#d84a6e');
    circle(ctx, x + 8, y - 57, 3.6, '#b83a5a');
  }
}

function bicycle(ctx, x, y, basketChanged) {
  groundShadow(ctx, x, y + 34, 52);
  ctx.strokeStyle = '#3a4a5a';
  ctx.lineWidth = 3.4;
  for (const wx of [x - 38, x + 38]) {
    ctx.beginPath();
    ctx.arc(wx, y + 14, 21, 0, Math.PI * 2);
    ctx.stroke();
    ctx.lineWidth = 1.4;
    for (let i = 0; i < 6; i++) {
      const a = (i / 6) * Math.PI * 2;
      line(ctx, wx, y + 14, wx + Math.cos(a) * 20, y + 14 + Math.sin(a) * 20, 'rgba(90,110,130,0.7)', 1.3);
    }
    ctx.lineWidth = 3.4;
    circle(ctx, wx, y + 14, 3.4, '#3a4a5a');
  }
  // Frame.
  ctx.strokeStyle = '#c24a5a';
  ctx.lineWidth = 4.4;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(x - 38, y + 14);
  ctx.lineTo(x - 8, y - 18);
  ctx.lineTo(x + 26, y - 16);
  ctx.lineTo(x + 38, y + 14);
  ctx.moveTo(x - 8, y - 18);
  ctx.lineTo(x + 2, y + 14);
  ctx.lineTo(x + 26, y - 16);
  ctx.stroke();
  line(ctx, x - 14, y - 24, x - 2, y - 24, '#5d3a2a', 5); // saddle
  line(ctx, x + 26, y - 16, x + 30, y - 30, '#3a4a5a', 3.4);
  ctx.beginPath();
  ctx.arc(x + 34, y - 30, 7, Math.PI, Math.PI * 1.9);
  ctx.strokeStyle = '#3a4a5a';
  ctx.lineWidth = 3;
  ctx.stroke();
  // Basket with flowers (or baguettes).
  poly(ctx, [[x + 30, y - 22], [x + 56, y - 22], [x + 52, y + 2], [x + 34, y + 2]], '#b07a42');
  ctx.strokeStyle = '#7a4e24';
  ctx.lineWidth = 1.8;
  for (const dy of [-14, -6]) line(ctx, x + 31, y + dy, x + 55, y + dy, '#7a4e24', 1.8);
  if (basketChanged) {
    for (const dx of [36, 44, 50]) {
      ctx.save();
      ctx.translate(x + dx, y - 34);
      ctx.rotate((dx - 43) * 0.03);
      fillRR(ctx, -4, -18, 8, 26, 4, '#e0a050');
      ctx.restore();
    }
  } else {
    const blooms = ['#e86a8a', '#f2c230', '#e88a4a', '#c28ae8'];
    for (let i = 0; i < 7; i++) {
      const fx = x + 34 + (i % 4) * 7;
      const fy = y - 28 - Math.floor(i / 4) * 8;
      circle(ctx, fx, fy, 5, blooms[i % 4]);
      circle(ctx, fx, fy, 2, '#fdf6ec');
    }
    ellipse(ctx, x + 43, y - 22, 13, 5, '#5d9e5a');
  }
}

function flowerPot(ctx, x, y, bloom) {
  groundShadow(ctx, x + 14, y + 30, 18);
  poly(ctx, [[x, y], [x + 28, y], [x + 24, y + 28], [x + 4, y + 28]], '#b85a3a');
  fillRR(ctx, x - 2, y - 6, 32, 9, 3, '#c96a44');
  for (const [dx, dy] of [[6, -16], [14, -22], [22, -15], [10, -10], [19, -9]]) {
    line(ctx, x + 14, y - 4, x + dx, y + dy + 4, '#4a7d3a', 2);
    circle(ctx, x + dx, y + dy, 5.5, bloom);
    circle(ctx, x + dx, y + dy, 2.2, '#fdf6ec');
  }
}
