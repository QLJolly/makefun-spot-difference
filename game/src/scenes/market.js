// Scene 5 — Snowy Market. String lights, cocoa steam and a very proud
// snowman; eight differences sparkle in the snow.

import { circle, ellipse, fillRR, glow, groundShadow, label, line, poly, skyGradient, sparkle } from '../paint.js';
import { seeded } from '../rng.js';

export const market = {
  id: 'market',
  name: 'Snowy Market',
  tagline: 'Hot cocoa, cold fingers, warm lights.',
  time: 140,
  hints: 3,
  diffs: [
    { id: 'treestar', x: 280, y: 84, r: 30, label: 'the tree-top star' },
    { id: 'bulb', x: 392, y: 128, r: 28, label: 'a string-light bulb' },
    { id: 'cocoasign', x: 138, y: 216, r: 32, label: 'the cocoa stall sign' },
    { id: 'snowman', x: 104, y: 322, r: 34, label: 'the snowman scarf' },
    { id: 'ginger', x: 452, y: 298, r: 30, label: 'the gingerbread figure' },
    { id: 'lantern', x: 196, y: 424, r: 28, label: 'the snow lantern' },
    { id: 'gift', x: 338, y: 424, r: 30, label: 'a gift ribbon' },
    { id: 'snowballs', x: 492, y: 424, r: 30, label: 'the snowball stack' },
  ],
  paint(ctx, W, H, changed, t) {
    const rng = seeded(5505);
    skyGradient(ctx, W, H, [[0, '#1d2a52'], [0.5, '#35507e'], [0.78, '#7d8fb8'], [1, '#a8b8d8']]);
    for (let i = 0; i < 60; i++) {
      sparkle(ctx, rng.range(4, W - 4), rng.range(4, 190), rng.range(1.6, 3.4), 'rgba(255,246,220,0.8)');
    }
    glow(ctx, 66, 56, 66, 'rgba(255,240,200,0.45)');
    circle(ctx, 66, 56, 24, '#fdf3cf');
    circle(ctx, 56, 50, 20, '#24355e');

    // Snowy rooftops behind the stalls.
    poly(ctx, [[0, 196], [80, 140], [160, 196]], '#e8eef7');
    fillRR(ctx, 10, 196, 140, 150, 0, '#5a6a94');
    poly(ctx, [[400, 190], [480, 134], [560, 190]], '#e8eef7');
    fillRR(ctx, 410, 190, 140, 156, 0, '#6a5a84');
    for (const [wx, wy] of [[36, 226], [84, 226], [36, 272], [436, 220], [484, 220], [484, 266]]) {
      fillRR(ctx, wx, wy, 24, 30, 3, '#ffd97a');
      line(ctx, wx + 12, wy, wx + 12, wy + 30, '#8a6a44', 2.4);
      fillRR(ctx, wx - 2, wy - 5, 28, 7, 3, '#fdf6ec');
    }

    // Snow ground with drifts.
    ctx.fillStyle = '#eef3fb';
    ctx.fillRect(0, 346, W, H - 346);
    for (const [dx, dy, dr] of [[70, 372, 90], [300, 360, 120], [500, 376, 96], [180, 452, 130], [430, 458, 120]]) {
      ellipse(ctx, dx, dy, dr, dr * 0.24, '#f7fafd');
    }
    for (let i = 0; i < 26; i++) {
      sparkle(ctx, rng.range(6, W - 6), rng.range(360, 462), 2.4, 'rgba(190,215,245,0.9)');
    }

    // String lights sagging across the square.
    stringLights(ctx, 30, 108, 280, 78, changed.has('bulb'), t);
    stringLights(ctx, 280, 78, 532, 112, false, t + 1);

    // The big tree in the middle.
    bigTree(ctx, 280, 430, !changed.has('treestar'), t);

    // Market stalls left and right.
    stall(ctx, 138, 346, '#c24a5a', changed.has('cocoasign') ? 'COCO' : 'COCOA', true, t);
    stall(ctx, 452, 346, '#3f7d9b', 'GIFTS', false, t);
    if (!changed.has('ginger')) gingerbread(ctx, 452, 298);
    // Toys on the right stall counter.
    toyTrain(ctx, 420, 332);
    teddy(ctx, 492, 324);

    // Snowman with a carrot nose and (maybe) a different scarf.
    snowman(ctx, 104, 430, changed.has('snowman'));

    // Gifts under the tree.
    gift(ctx, 224, 438, 34, '#3f9e6e', '#f2c230');
    gift(ctx, 338, 438, 38, '#c24a5a', changed.has('gift') ? '#5db8e8' : '#fdf6ec');
    gift(ctx, 292, 448, 28, '#5a6ac2', '#f2a0c2');

    // Snow lantern: a little igloo of snowballs with a candle inside.
    snowLantern(ctx, 196, 446, !changed.has('lantern'), t);

    // Stacked snowballs ready for mischief.
    circle(ctx, 476, 438, 15, '#fdfdff');
    circle(ctx, 506, 438, 15, '#f2f6fc');
    circle(ctx, 491, 418, 14, '#fdfdff');
    if (!changed.has('snowballs')) circle(ctx, 491, 398, 12, '#f7fafd');
    ctx.strokeStyle = 'rgba(170,195,230,0.8)';
    ctx.lineWidth = 2;
    for (const [sx, sy, sr] of [[476, 438, 15], [506, 438, 15], [491, 418, 14]]) {
      ctx.beginPath();
      ctx.arc(sx, sy, sr, 0, Math.PI * 2);
      ctx.stroke();
    }

    // Falling snow, identical on both panels.
    for (let i = 0; i < 70; i++) {
      const sx = ((i * 83 + t * 22) % (W + 20)) - 10;
      const sy = (i * 61 + t * (26 + (i % 5) * 7)) % (H + 12) - 6;
      circle(ctx, sx + Math.sin(t * 1.6 + i) * 6, sy, 1.6 + (i % 3), 'rgba(255,255,255,0.85)');
    }
  },
};

function stringLights(ctx, x1, y1, x2, y2, oneBulbChanged, t) {
  const colors = ['#f2c230', '#e86a8a', '#5db8e8', '#7dd87d', '#f28a4a'];
  ctx.strokeStyle = 'rgba(30,36,60,0.85)';
  ctx.lineWidth = 2.2;
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.quadraticCurveTo((x1 + x2) / 2, Math.max(y1, y2) + 44, x2, y2);
  ctx.stroke();
  const n = 11;
  for (let i = 1; i < n; i++) {
    const u = i / n;
    const x = (1 - u) * (1 - u) * x1 + 2 * (1 - u) * u * ((x1 + x2) / 2) + u * u * x2;
    const y = (1 - u) * (1 - u) * y1 + 2 * (1 - u) * u * (Math.max(y1, y2) + 44) + u * u * y2;
    let color = colors[i % colors.length];
    if (oneBulbChanged && x > 380 && x < 404) color = '#b8c4cc';
    const tw = 0.8 + 0.2 * Math.sin(t * 3 + i * 1.9);
    glow(ctx, x, y + 9, 15 * tw, color + '55');
    line(ctx, x, y, x, y + 5, '#26304a', 2.4);
    circle(ctx, x, y + 10, 5, color);
    circle(ctx, x - 1.6, y + 8.4, 1.7, 'rgba(255,255,255,0.9)');
  }
}

function bigTree(ctx, x, groundY, withStar, t) {
  groundShadow(ctx, x, groundY + 8, 92, 0.16);
  fillRR(ctx, x - 11, groundY - 34, 22, 36, 5, '#6e4a2e');
  const tiers = [[150, 96], [122, 84], [94, 72], [64, 60]];
  let y = groundY - 24;
  const greens = ['#2e6e4e', '#357a56', '#3f8a5e', '#4a9a68'];
  tiers.forEach(([w, h], i) => {
    poly(ctx, [[x - w / 2, y], [x + w / 2, y], [x, y - h]], greens[i]);
    // Snow resting on the tier edges.
    ctx.strokeStyle = 'rgba(247,250,253,0.9)';
    ctx.lineWidth = 4.4;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(x - w / 2 + 8, y - 3);
    ctx.quadraticCurveTo(x, y + 7, x + w / 2 - 8, y - 3);
    ctx.stroke();
    y -= h * 0.62;
  });
  // Baubles and a spiral garland.
  const rng = seeded(99);
  const baubleColors = ['#e84a6e', '#f2c230', '#5db8e8', '#f28a4a', '#c28ae8'];
  for (let i = 0; i < 30; i++) {
    const ty = groundY - 44 - rng.next() * 238;
    const spread = 14 + (groundY - 30 - ty) * 0.24;
    const bx = x + rng.range(-spread, spread);
    circle(ctx, bx, ty, rng.range(3.6, 5.6), baubleColors[i % 5]);
    circle(ctx, bx - 1.4, ty - 1.4, 1.5, 'rgba(255,255,255,0.9)');
  }
  ctx.strokeStyle = 'rgba(242,194,48,0.85)';
  ctx.lineWidth = 2.6;
  ctx.beginPath();
  for (let i = 0; i <= 40; i++) {
    const u = i / 40;
    const ty = groundY - 52 - u * 222;
    const spread = 58 * (1 - u * 0.78);
    const bx = x + Math.sin(u * Math.PI * 5.2) * spread;
    if (i === 0) ctx.moveTo(bx, ty); else ctx.lineTo(bx, ty);
  }
  ctx.stroke();
  if (withStar) {
    glow(ctx, x, groundY - 346, 40, 'rgba(255,225,140,0.65)');
    sparkle(ctx, x, groundY - 346, 17, '#ffd94a', t * 0.3);
    sparkle(ctx, x, groundY - 346, 9, '#fff3b0');
  }
}

function stall(ctx, cx, groundY, awning, sign, isCocoa, t) {
  groundShadow(ctx, cx, groundY + 6, 84, 0.16);
  // Counter and body.
  fillRR(ctx, cx - 72, groundY - 78, 144, 78, 5, '#8a5a3a');
  for (let i = 0; i < 6; i++) line(ctx, cx - 48 + i * 24, groundY - 76, cx - 48 + i * 24, groundY - 4, 'rgba(70,42,20,0.55)', 2.4);
  fillRR(ctx, cx - 78, groundY - 88, 156, 13, 4, '#a86a44');
  // Posts and striped canopy.
  line(ctx, cx - 70, groundY - 84, cx - 70, groundY - 168, '#6e4a2e', 6);
  line(ctx, cx + 70, groundY - 84, cx + 70, groundY - 168, '#6e4a2e', 6);
  for (let i = 0; i < 8; i++) {
    const x = cx - 84 + i * 21;
    poly(ctx, [[x, groundY - 196], [x + 21, groundY - 196], [x + 26, groundY - 160], [x - 5, groundY - 160]], i % 2 ? '#fdf6ec' : awning);
    circle(ctx, x + 10.5, groundY - 160, 10.5, i % 2 ? '#fdf6ec' : awning);
  }
  // Snow on the canopy.
  ctx.fillStyle = '#f7fafd';
  ctx.beginPath();
  ctx.ellipse(cx, groundY - 197, 86, 10, 0, Math.PI, Math.PI * 2);
  ctx.fill();
  // Hanging sign.
  fillRR(ctx, cx - 42, groundY - 146, 84, 30, 7, '#5d3a2a');
  fillRR(ctx, cx - 37, groundY - 141, 74, 20, 5, '#fdf3e0');
  label(ctx, sign, cx, groundY - 130, 17, '#5d3a2a');
  if (isCocoa) {
    // Steaming mugs and a cocoa pot on the counter.
    fillRR(ctx, cx - 52, groundY - 118, 34, 30, 7, '#b84a5a');
    ellipse(ctx, cx - 35, groundY - 118, 17, 5, '#8a3444');
    ctx.strokeStyle = 'rgba(255,255,255,0.85)';
    ctx.lineWidth = 3;
    ctx.lineCap = 'round';
    for (const dx of [-44, -34, -24]) {
      ctx.beginPath();
      ctx.moveTo(cx + dx, groundY - 126);
      ctx.quadraticCurveTo(cx + dx - 5, groundY - 138, cx + dx, groundY - 148 + Math.sin(t * 2 + dx) * 2);
      ctx.stroke();
    }
    for (const [mx, mc] of [[cx + 6, '#e86a8a'], [cx + 34, '#5db8e8'], [cx + 58, '#7dd87d']]) {
      fillRR(ctx, mx, groundY - 108, 17, 19, 4, mc);
      fillRR(ctx, mx, groundY - 108, 17, 6, 3, '#fdf6ec');
    }
    // Candy canes in a jar.
    fillRR(ctx, cx - 72, groundY - 112, 18, 24, 4, 'rgba(200,230,240,0.5)');
    for (const dx of [-68, -62]) {
      ctx.strokeStyle = '#fdf6ec';
      ctx.lineWidth = 5;
      ctx.beginPath();
      ctx.moveTo(cx + dx, groundY - 96);
      ctx.lineTo(cx + dx, groundY - 122);
      ctx.arc(cx + dx + 5, groundY - 122, 5, Math.PI, Math.PI * 2);
      ctx.stroke();
      ctx.strokeStyle = '#d84a4a';
      ctx.lineWidth = 5;
      for (const dy of [-104, -114]) line(ctx, cx + dx - 2, groundY + dy, cx + dx + 2, groundY + dy - 4, '#d84a4a', 2.6);
    }
  }
}

function gingerbread(ctx, x, y) {
  // A gingerbread figure hanging as a decoration.
  line(ctx, x, y - 34, x, y - 20, 'rgba(120,90,60,0.9)', 2);
  circle(ctx, x, y - 12, 10, '#b87a44');
  fillRR(ctx, x - 9, y - 3, 18, 24, 8, '#b87a44');
  line(ctx, x - 8, y + 3, x - 19, y - 4, '#b87a44', 7);
  line(ctx, x + 8, y + 3, x + 19, y - 4, '#b87a44', 7);
  line(ctx, x - 5, y + 20, x - 10, y + 34, '#b87a44', 7.4);
  line(ctx, x + 5, y + 20, x + 10, y + 34, '#b87a44', 7.4);
  circle(ctx, x - 3.6, y - 14, 1.7, '#fdf6ec');
  circle(ctx, x + 3.6, y - 14, 1.7, '#fdf6ec');
  ctx.strokeStyle = '#fdf6ec';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(x, y - 10, 4.4, Math.PI * 0.15, Math.PI * 0.85);
  ctx.stroke();
  for (const dy of [4, 12]) circle(ctx, x, y + dy, 2.6, '#e84a6e');
}

function toyTrain(ctx, x, y) {
  fillRR(ctx, x - 26, y - 14, 38, 15, 4, '#c24a5a');
  fillRR(ctx, x + 2, y - 26, 16, 14, 3, '#8a3444');
  fillRR(ctx, x - 24, y - 24, 9, 11, 2, '#43304d');
  circle(ctx, x - 16, y + 3, 6, '#43304d');
  circle(ctx, x + 4, y + 3, 6, '#43304d');
  circle(ctx, x - 16, y + 3, 2.4, '#f2c230');
  circle(ctx, x + 4, y + 3, 2.4, '#f2c230');
}

function teddy(ctx, x, y) {
  circle(ctx, x - 10, y - 22, 7, '#b87a52');
  circle(ctx, x + 10, y - 22, 7, '#b87a52');
  circle(ctx, x - 10, y - 22, 3.4, '#e8c4a0');
  circle(ctx, x + 10, y - 22, 3.4, '#e8c4a0');
  circle(ctx, x, y - 14, 12, '#c48a5e');
  ellipse(ctx, x, y + 6, 13, 14, '#c48a5e');
  ellipse(ctx, x, y + 8, 8, 9, '#e8c4a0');
  ellipse(ctx, x, y - 9, 6, 4.4, '#e8c4a0');
  circle(ctx, x - 4.4, y - 16, 1.9, '#33263e');
  circle(ctx, x + 4.4, y - 16, 1.9, '#33263e');
  ellipse(ctx, x, y - 11, 2.8, 2, '#5d3a2a');
  poly(ctx, [[x, y - 2], [x - 10, y - 7], [x - 9, y + 3]], '#d84a6e');
  poly(ctx, [[x, y - 2], [x + 10, y - 7], [x + 9, y + 3]], '#d84a6e');
}

function snowman(ctx, x, groundY, scarfChanged) {
  groundShadow(ctx, x, groundY + 6, 46, 0.15);
  circle(ctx, x, groundY - 26, 34, '#fdfdff');
  circle(ctx, x, groundY - 74, 25, '#fdfdff');
  circle(ctx, x, groundY - 110, 18, '#fdfdff');
  ctx.strokeStyle = 'rgba(170,195,230,0.75)';
  ctx.lineWidth = 2;
  for (const [cy, cr] of [[groundY - 26, 34], [groundY - 74, 25], [groundY - 110, 18]]) {
    ctx.beginPath();
    ctx.arc(x, cy, cr, Math.PI * 0.15, Math.PI * 0.85);
    ctx.stroke();
  }
  // Twig arms, one waving.
  ctx.strokeStyle = '#6e4a2e';
  ctx.lineWidth = 4;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(x - 22, groundY - 82);
  ctx.lineTo(x - 48, groundY - 104);
  ctx.moveTo(x - 40, groundY - 97);
  ctx.lineTo(x - 52, groundY - 96);
  ctx.moveTo(x + 22, groundY - 82);
  ctx.lineTo(x + 44, groundY - 64);
  ctx.stroke();
  // Face: coal eyes, carrot nose, pebble smile.
  circle(ctx, x - 6, groundY - 114, 2.6, '#26303e');
  circle(ctx, x + 6, groundY - 114, 2.6, '#26303e');
  poly(ctx, [[x, groundY - 109], [x + 24, groundY - 105], [x, groundY - 102]], '#e87a2a');
  for (let i = 0; i < 5; i++) {
    const a = Math.PI * (0.25 + i * 0.125);
    circle(ctx, x + Math.cos(a) * 9, groundY - 104 + Math.sin(a) * 6, 1.7, '#26303e');
  }
  circle(ctx, x - 12, groundY - 104, 4.4, 'rgba(242,160,180,0.8)');
  circle(ctx, x + 12, groundY - 104, 4.4, 'rgba(242,160,180,0.8)');
  // Buttons.
  for (const dy of [-84, -70, -56]) circle(ctx, x, groundY + dy, 3.2, '#26303e');
  // Scarf and bobble hat.
  const scarf = scarfChanged ? '#3f9e8e' : '#d84a4a';
  fillRR(ctx, x - 19, groundY - 98, 38, 12, 6, scarf);
  fillRR(ctx, x + 8, groundY - 88, 12, 30, 5, scarf);
  fillRR(ctx, x + 8, groundY - 66, 12, 6, 2, '#fdf6ec');
  ctx.fillStyle = scarf;
  ctx.beginPath();
  ctx.ellipse(x, groundY - 124, 19, 13, 0, Math.PI, Math.PI * 2);
  ctx.fill();
  fillRR(ctx, x - 20, groundY - 128, 40, 9, 4, '#fdf6ec');
  circle(ctx, x, groundY - 140, 7, '#fdf6ec');
}

function gift(ctx, x, groundY, s, box, ribbon) {
  groundShadow(ctx, x, groundY + 4, s * 0.62, 0.15);
  fillRR(ctx, x - s / 2, groundY - s * 0.78, s, s * 0.78, 4, box);
  fillRR(ctx, x - s / 2 - 3, groundY - s * 0.92, s + 6, s * 0.2, 4, box);
  fillRR(ctx, x - 4, groundY - s * 0.92, 8, s * 0.92, 2, ribbon);
  ellipse(ctx, x - 8, groundY - s * 0.98, 8, 5, ribbon, -0.6);
  ellipse(ctx, x + 8, groundY - s * 0.98, 8, 5, ribbon, 0.6);
}

function snowLantern(ctx, x, groundY, lit, t) {
  if (lit) glow(ctx, x, groundY - 18, 46, 'rgba(255,205,110,0.6)');
  const balls = [[-20, -8, 11], [0, -10, 12], [20, -8, 11], [-13, -24, 10], [13, -24, 10], [0, -36, 10]];
  for (const [dx, dy, r] of balls) {
    circle(ctx, x + dx, groundY + dy, r, lit ? '#fdf3da' : '#eef3fb');
    ctx.strokeStyle = 'rgba(170,195,230,0.7)';
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.arc(x + dx, groundY + dy, r, 0, Math.PI * 2);
    ctx.stroke();
  }
  if (lit) {
    const flick = Math.sin(t * 11) * 1.6;
    ellipse(ctx, x, groundY - 18, 4.4, 7 + flick, '#ffb84a');
    ellipse(ctx, x, groundY - 16, 2.2, 4, '#fff3b0');
  }
}
