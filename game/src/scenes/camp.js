// Scene 3 — Forest Camp. A moonlit clearing, a glowing tent and an owl who
// notices everything; seven differences hide in the dark.

import { circle, ellipse, fillRR, glow, groundShadow, label, leaf, line, poly, skyGradient, sparkle } from '../paint.js';
import { seeded } from '../rng.js';

export const camp = {
  id: 'camp',
  name: 'Forest Camp',
  tagline: 'The owl saw who moved things. The owl says nothing.',
  time: 150,
  hints: 3,
  diffs: [
    { id: 'bigstar', x: 452, y: 68, r: 32, label: 'the bright star by the moon' },
    { id: 'owlscarf', x: 98, y: 196, r: 32, label: 'the owl on the branch' },
    { id: 'tentdoor', x: 186, y: 352, r: 36, label: 'the tent door' },
    { id: 'mallow', x: 316, y: 366, r: 32, label: 'the marshmallow stick' },
    { id: 'jar', x: 252, y: 398, r: 30, label: 'the firefly jar' },
    { id: 'pack', x: 404, y: 394, r: 34, label: 'the backpack' },
    { id: 'shroom', x: 478, y: 414, r: 32, label: 'the toadstools' },
  ],
  paint(ctx, W, H, changed, t) {
    const rng = seeded(3303);
    skyGradient(ctx, W, H, [[0, '#141c3a'], [0.45, '#24355e'], [0.75, '#3a4a72'], [1, '#3a4a72']]);
    for (let i = 0; i < 90; i++) {
      const x = rng.range(4, W - 4);
      const y = rng.range(4, 240);
      const tw = 0.55 + 0.45 * Math.sin(t * 2 + i * 1.7);
      sparkle(ctx, x, y, rng.range(1.6, 3.6), `rgba(255,246,220,${0.75 * tw})`);
    }
    // Crescent moon.
    glow(ctx, 496, 66, 74, 'rgba(255,240,200,0.4)');
    circle(ctx, 496, 66, 30, '#fdf3cf');
    circle(ctx, 482, 58, 26, '#1a2447');
    if (!changed.has('bigstar')) sparkle(ctx, 452, 68, 11, '#ffeeb8', t * 0.4);
    sparkle(ctx, 128, 52, 7, '#ffeeb8');
    sparkle(ctx, 300, 36, 6, '#ffeeb8');

    // Pine ridges, far to near.
    pineRidge(ctx, W, 268, 46, '#22355c', 7);
    pineRidge(ctx, W, 312, 62, '#1a2c4a', 11);
    // Clearing floor.
    ctx.fillStyle = '#1e3a34';
    ctx.beginPath();
    ctx.ellipse(W / 2, 520, 380, 150, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#265044';
    ctx.beginPath();
    ctx.ellipse(W / 2, 500, 330, 128, 0, 0, Math.PI * 2);
    ctx.fill();
    // Grass tufts and tiny night flowers.
    for (let i = 0; i < 40; i++) {
      const x = rng.range(8, W - 8);
      const y = rng.range(392, 462);
      ctx.strokeStyle = 'rgba(110,190,140,0.65)';
      ctx.lineWidth = 1.8;
      for (const dx of [-3, 0, 3]) {
        ctx.beginPath();
        ctx.moveTo(x, y);
        ctx.quadraticCurveTo(x + dx, y - 6, x + dx * 1.6, y - 10);
        ctx.stroke();
      }
      if (i % 6 === 0) circle(ctx, x + 6, y - 4, 2.4, '#e8b8d8');
    }

    // Big framing pines at both edges.
    bigPine(ctx, 34, 470, 1.25, '#14263e');
    bigPine(ctx, 530, 470, 1.1, '#14263e');
    bigPine(ctx, 492, 440, 0.7, '#1a3050');

    // Owl on a branch, left.
    ctx.strokeStyle = '#3a2a20';
    ctx.lineWidth = 9;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(18, 232);
    ctx.quadraticCurveTo(80, 218, 142, 226);
    ctx.stroke();
    leaf(ctx, 132, 220, 20, -0.5, '#2e6e4e');
    leaf(ctx, 118, 228, 16, 0.7, '#357a56');
    owl(ctx, 98, 196, !changed.has('owlscarf'), t);

    // Tent with a warm doorway.
    tent(ctx, 186, 392, changed.has('tentdoor'));

    // Campfire with logs, stones and a kettle tripod.
    campfire(ctx, 322, 414, t);
    if (!changed.has('mallow')) {
      line(ctx, 352, 398, 330, 372, '#8a6a44', 3);
      fillRR(ctx, 322, 360, 15, 13, 5, '#fdf6ec');
      fillRR(ctx, 322, 368, 15, 5, 2, '#e8b06a');
    }

    // Log bench with the firefly jar.
    fillRR(ctx, 216, 416, 86, 20, 9, '#6e4a2e');
    ellipse(ctx, 220, 426, 8, 10, '#a87a4e');
    ellipse(ctx, 220, 426, 4.5, 6, '#c49a68');
    ctx.strokeStyle = 'rgba(60,38,20,0.6)';
    ctx.lineWidth = 2;
    line(ctx, 236, 422, 292, 422, 'rgba(60,38,20,0.55)', 2);
    fireflyJar(ctx, 252, 416, !changed.has('jar'), t);

    // Backpack and enamel mug.
    backpack(ctx, 404, 430, changed.has('pack') ? '#c24a5a' : '#3f7d9b');
    fillRR(ctx, 438, 420, 16, 14, 3, '#e86a4a');
    ctx.strokeStyle = '#e86a4a';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.arc(457, 427, 5.5, -Math.PI / 2, Math.PI / 2);
    ctx.stroke();

    // Toadstool cluster, right.
    toadstool(ctx, 466, 432, 1, true);
    toadstool(ctx, 492, 438, 0.72, !changed.has('shroom'));
    toadstool(ctx, 446, 440, 0.55, true);

    // Fireflies drifting (same paths on both panels).
    for (let i = 0; i < 16; i++) {
      const fx = 60 + ((i * 97) % 440) + Math.sin(t * 0.9 + i * 2.3) * 14;
      const fy = 300 + ((i * 53) % 130) + Math.cos(t * 1.1 + i * 1.9) * 10;
      const a = 0.35 + 0.65 * Math.abs(Math.sin(t * 1.6 + i * 2.7));
      glow(ctx, fx, fy, 11, `rgba(255,240,160,${0.5 * a})`);
      circle(ctx, fx, fy, 2.2, `rgba(255,248,200,${a})`);
    }
  },
};

function pineRidge(ctx, W, baseY, treeH, color, seed) {
  const rng = seeded(seed * 977);
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.moveTo(0, baseY + 40);
  let x = -10;
  while (x < W + 20) {
    const w = rng.range(34, 58);
    const h = treeH * rng.range(0.75, 1.25);
    ctx.lineTo(x + w / 2, baseY - h);
    ctx.lineTo(x + w, baseY + 6);
    x += w * 0.82;
  }
  ctx.lineTo(W, baseY + 40);
  ctx.closePath();
  ctx.fill();
}

function bigPine(ctx, x, groundY, s, color) {
  ctx.save();
  ctx.translate(x, groundY);
  ctx.scale(s, s);
  fillRR(ctx, -6, -70, 12, 70, 4, '#3a2a20');
  ctx.fillStyle = color;
  for (let i = 0; i < 4; i++) {
    const w = 96 - i * 19;
    const y = -52 - i * 52;
    poly(ctx, [[-w / 2, y], [w / 2, y], [0, y - 74]], color);
  }
  ctx.restore();
}

function owl(ctx, x, y, withScarf, t) {
  const blink = Math.sin(t * 0.7) > 0.96;
  ellipse(ctx, x, y + 8, 21, 26, '#8a6a8e');
  ellipse(ctx, x, y + 16, 13, 17, '#e8d8ee');
  ctx.strokeStyle = 'rgba(90,60,110,0.6)';
  ctx.lineWidth = 2;
  for (const dy of [8, 16, 24]) {
    ctx.beginPath();
    ctx.arc(x, y + dy, 8, Math.PI * 0.2, Math.PI * 0.8);
    ctx.stroke();
  }
  poly(ctx, [[x - 18, y - 14], [x - 14, y - 30], [x - 4, y - 18]], '#8a6a8e');
  poly(ctx, [[x + 18, y - 14], [x + 14, y - 30], [x + 4, y - 18]], '#8a6a8e');
  circle(ctx, x - 9, y - 8, 10, '#fdf6ec');
  circle(ctx, x + 9, y - 8, 10, '#fdf6ec');
  if (blink) {
    line(ctx, x - 14, y - 8, x - 4, y - 8, '#33263e', 2.6);
    line(ctx, x + 4, y - 8, x + 14, y - 8, '#33263e', 2.6);
  } else {
    circle(ctx, x - 9, y - 8, 4.6, '#33263e');
    circle(ctx, x + 9, y - 8, 4.6, '#33263e');
    circle(ctx, x - 10.5, y - 9.5, 1.6, '#fff');
    circle(ctx, x + 7.5, y - 9.5, 1.6, '#fff');
  }
  poly(ctx, [[x - 4, y - 1], [x + 4, y - 1], [x, y + 5]], '#f2a93b');
  ellipse(ctx, x - 22, y + 10, 8, 16, '#75587e', 0.35);
  ellipse(ctx, x + 22, y + 10, 8, 16, '#75587e', -0.35);
  line(ctx, x - 8, y + 33, x - 8, y + 38, '#f2a93b', 3.4);
  line(ctx, x + 8, y + 33, x + 8, y + 38, '#f2a93b', 3.4);
  if (withScarf) {
    fillRR(ctx, x - 17, y + 2, 34, 10, 5, '#d84a4a');
    fillRR(ctx, x + 8, y + 10, 10, 22, 4, '#d84a4a');
    fillRR(ctx, x + 8, y + 26, 10, 5, 2, '#fdf6ec');
    fillRR(ctx, x - 17, y + 5, 34, 3.4, 2, '#fdf6ec');
  }
}

function tent(ctx, x, groundY, doorClosed) {
  groundShadow(ctx, x, groundY + 6, 104, 0.3);
  // Guy ropes and pegs.
  line(ctx, x - 78, groundY - 66, x - 116, groundY + 2, 'rgba(230,220,200,0.7)', 2);
  line(ctx, x + 78, groundY - 66, x + 116, groundY + 2, 'rgba(230,220,200,0.7)', 2);
  // Body: two-tone canvas with a ridge pole.
  poly(ctx, [[x - 92, groundY], [x, groundY - 118], [x + 92, groundY]], '#e07840');
  poly(ctx, [[x, groundY - 118], [x + 92, groundY], [x + 30, groundY]], '#c95f30');
  ctx.strokeStyle = 'rgba(120,55,25,0.55)';
  ctx.lineWidth = 2.4;
  ctx.beginPath();
  ctx.moveTo(x - 92, groundY);
  ctx.lineTo(x, groundY - 118);
  ctx.lineTo(x + 92, groundY);
  ctx.stroke();
  line(ctx, x, groundY - 126, x, groundY - 108, '#6e4a2e', 5);
  // Bunting across the front.
  const colors = ['#f2c230', '#e86a8a', '#8ac2e8', '#a8d88a'];
  for (let i = 0; i < 7; i++) {
    const bx = x - 66 + i * 22;
    const by = groundY - 84 + Math.abs(i - 3) * 3.4;
    poly(ctx, [[bx, by], [bx + 16, by], [bx + 8, by + 14]], colors[i % 4]);
  }
  // Door: glowing open triangle, or zipped shut.
  if (doorClosed) {
    poly(ctx, [[x - 30, groundY], [x, groundY - 74], [x + 30, groundY]], '#b8542c');
    line(ctx, x, groundY - 74, x, groundY, '#7d3a1e', 3);
  } else {
    poly(ctx, [[x - 30, groundY], [x, groundY - 74], [x + 30, groundY]], '#ffd97a');
    poly(ctx, [[x - 30, groundY], [x, groundY - 74], [x - 6, groundY]], '#f2b84a');
    glow(ctx, x, groundY - 30, 52, 'rgba(255,205,110,0.5)');
    // Sleeping bag hint inside.
    ellipse(ctx, x + 4, groundY - 8, 17, 7, '#3f7d9b');
  }
  // Welcome mat.
  fillRR(ctx, x - 34, groundY + 2, 68, 10, 4, '#8a5a7d');
}

function campfire(ctx, x, y, t) {
  glow(ctx, x, y - 26, 96, 'rgba(255,170,80,0.42)');
  // Stone ring.
  for (let i = 0; i < 9; i++) {
    const a = (i / 9) * Math.PI * 2;
    ellipse(ctx, x + Math.cos(a) * 42, y + 12 + Math.sin(a) * 9, 10, 7, '#7d8698');
  }
  // Logs.
  ctx.save();
  ctx.translate(x, y + 10);
  for (const rot of [-0.5, 0.15, 0.7]) {
    ctx.save();
    ctx.rotate(rot);
    fillRR(ctx, -30, -5, 60, 11, 5, '#6e4a2e');
    ellipse(ctx, -30, 0, 5, 5.5, '#c49a68');
    ctx.restore();
  }
  ctx.restore();
  // Flames, flickering in sync on both panels.
  const flick = Math.sin(t * 9) * 3 + Math.sin(t * 23) * 1.6;
  flame(ctx, x, y + 8, 34, 62 + flick, '#e86a2a');
  flame(ctx, x - 12, y + 8, 22, 44 + flick * 0.7, '#f28a3a');
  flame(ctx, x + 13, y + 8, 20, 40 - flick * 0.6, '#f2a93b');
  flame(ctx, x, y + 8, 16, 36 + flick * 0.5, '#ffd97a');
  // Sparks rising.
  for (let i = 0; i < 10; i++) {
    const rise = ((t * 26 + i * 17) % 74);
    const sx = x + Math.sin(i * 7.3 + t * 2) * 13;
    circle(ctx, sx, y - 12 - rise, 2.1, `rgba(255,200,110,${0.9 - rise / 90})`);
  }
}

function flame(ctx, x, baseY, w, h, color) {
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.moveTo(x - w / 2, baseY);
  ctx.quadraticCurveTo(x - w / 2, baseY - h * 0.55, x, baseY - h);
  ctx.quadraticCurveTo(x + w / 2, baseY - h * 0.55, x + w / 2, baseY);
  ctx.quadraticCurveTo(x, baseY + 6, x - w / 2, baseY);
  ctx.fill();
}

function fireflyJar(ctx, x, baseY, lit, t) {
  fillRR(ctx, x - 14, baseY - 34, 28, 34, 6, 'rgba(200,230,240,0.28)');
  ctx.strokeStyle = 'rgba(220,240,250,0.75)';
  ctx.lineWidth = 2;
  ctx.strokeRect(x - 14, baseY - 34, 28, 34);
  fillRR(ctx, x - 15, baseY - 40, 30, 8, 3, '#b84a5a');
  if (lit) {
    glow(ctx, x, baseY - 17, 34, 'rgba(255,240,160,0.55)');
    for (let i = 0; i < 5; i++) {
      const fx = x + Math.sin(t * 2.2 + i * 2.5) * 8;
      const fy = baseY - 17 + Math.cos(t * 1.8 + i * 1.9) * 9;
      circle(ctx, fx, fy, 2.6, '#fff3b0');
    }
  } else {
    circle(ctx, x - 5, baseY - 8, 2.4, '#8a9a7d');
    circle(ctx, x + 6, baseY - 12, 2.4, '#8a9a7d');
  }
}

function backpack(ctx, x, groundY, color) {
  groundShadow(ctx, x, groundY + 4, 30, 0.3);
  fillRR(ctx, x - 24, groundY - 52, 48, 54, 14, color);
  fillRR(ctx, x - 24, groundY - 52, 48, 16, 8, 'rgba(0,0,0,0.16)');
  fillRR(ctx, x - 15, groundY - 30, 30, 26, 8, 'rgba(255,255,255,0.22)');
  line(ctx, x - 15, groundY - 22, x + 15, groundY - 22, 'rgba(0,0,0,0.25)', 2.4);
  ctx.strokeStyle = 'rgba(0,0,0,0.35)';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.arc(x, groundY - 52, 10, Math.PI, Math.PI * 2);
  ctx.stroke();
  circle(ctx, x, groundY - 40, 4, '#f2c230');
  // Rolled sleeping mat on top.
  fillRR(ctx, x - 26, groundY - 66, 52, 15, 7, '#e86a8a');
  ellipse(ctx, x - 26, groundY - 58, 6, 7.5, '#c24a6e');
  line(ctx, x - 8, groundY - 66, x - 8, groundY - 51, '#8a3a52', 3);
  line(ctx, x + 10, groundY - 66, x + 10, groundY - 51, '#8a3a52', 3);
}

function toadstool(ctx, x, groundY, s, spotted) {
  ctx.save();
  ctx.translate(x, groundY);
  ctx.scale(s, s);
  fillRR(ctx, -6, -22, 12, 22, 5, '#fdf0dc');
  ctx.fillStyle = '#d84a4a';
  ctx.beginPath();
  ctx.ellipse(0, -20, 24, 15, 0, Math.PI, Math.PI * 2);
  ctx.fill();
  ellipse(ctx, 0, -20, 24, 5, '#b83a3a');
  if (spotted) {
    for (const [dx, dy, r] of [[-11, -28, 3.6], [2, -33, 4.4], [13, -27, 3.2], [-2, -24, 2.6]]) {
      circle(ctx, dx, dy, r, '#fdf6ec');
    }
  }
  ctx.restore();
}
