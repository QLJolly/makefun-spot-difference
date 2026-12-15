// Scene 1 — Harbor Dusk. The gentle opener: five fair, findable differences
// in a sunset harbor with a lighthouse, three sailboats and a wooden dock.

import { circle, cloud, ellipse, fillRR, glow, groundShadow, label, line, poly, rr, skyGradient, sparkle, waveBand } from '../paint.js';
import { seeded } from '../rng.js';

export const harbor = {
  id: 'harbor',
  name: 'Harbor Dusk',
  tagline: 'The lighthouse keeper swears nothing changed.',
  time: 150,
  hints: 3,
  diffs: [
    { id: 'stripe', x: 74, y: 168, r: 36, label: 'the lighthouse stripes' },
    { id: 'gull', x: 368, y: 84, r: 34, label: 'a gull in the sky' },
    { id: 'sailstar', x: 292, y: 272, r: 36, label: 'the star on the big sail' },
    { id: 'lantern', x: 128, y: 384, r: 34, label: 'the dock lantern' },
    { id: 'buoy', x: 502, y: 408, r: 34, label: 'the buoy' },
  ],
  paint(ctx, W, H, changed, t) {
    const rng = seeded(1101);
    skyGradient(ctx, W, H, [[0, '#33477e'], [0.42, '#7d6aa8'], [0.62, '#e88ca0'], [0.72, '#ffd9a0'], [1, '#ffd9a0']]);

    // Early stars up top, sun sinking at the horizon.
    for (let i = 0; i < 26; i++) {
      const x = rng.range(6, W - 6);
      const y = rng.range(6, 120);
      sparkle(ctx, x, y, rng.range(2, 4.5), 'rgba(255,244,214,0.75)');
    }
    glow(ctx, 432, 292, 120, 'rgba(255,190,110,0.55)');
    circle(ctx, 432, 292, 36, '#ffdf9e');
    circle(ctx, 432, 292, 30, '#fff3cf');

    cloud(ctx, 150, 66, 1.05, 'rgba(255,205,190,0.85)');
    cloud(ctx, 330, 44, 0.8, 'rgba(255,215,200,0.8)');
    cloud(ctx, 492, 96, 0.9, 'rgba(250,190,185,0.8)');
    cloud(ctx, 238, 118, 0.62, 'rgba(255,220,205,0.75)');

    // Gulls: little white chevrons with a flap that matches on both panels.
    const gulls = [[318, 96], [368, 84], [404, 112], [120, 140], [452, 60]];
    for (const [gx, gy] of gulls) {
      if (gx === 368 && changed.has('gull')) continue;
      const flap = Math.sin(t * 3 + gx) * 3;
      ctx.strokeStyle = '#fff6ea';
      ctx.lineWidth = 2.6;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(gx - 11, gy + flap);
      ctx.quadraticCurveTo(gx - 4, gy - 5, gx, gy);
      ctx.quadraticCurveTo(gx + 4, gy - 5, gx + 11, gy + flap);
      ctx.stroke();
    }

    // Far shore with tiny houses on the right.
    poly(ctx, [[452, 300], [560, 286], [560, 306], [452, 306]], '#5d4a63');
    const houses = [[470, 272, '#8a5a6b'], [498, 264, '#6b5a8a'], [526, 270, '#96606a']];
    for (const [hx, hy, hc] of houses) {
      fillRR(ctx, hx, hy, 24, 30, 2, hc);
      poly(ctx, [[hx - 3, hy], [hx + 12, hy - 11], [hx + 27, hy]], '#43304d');
      fillRR(ctx, hx + 4, hy + 8, 6, 7, 1, '#ffd97a');
      fillRR(ctx, hx + 14, hy + 8, 6, 7, 1, '#ffd97a');
      fillRR(ctx, hx + 9, hy + 19, 6, 11, 1, '#3a2a40');
    }

    // Sea.
    const sea = ctx.createLinearGradient(0, 300, 0, H);
    sea.addColorStop(0, '#e9a37e');
    sea.addColorStop(0.25, '#7d7fae');
    sea.addColorStop(1, '#2e4a72');
    ctx.fillStyle = sea;
    ctx.fillRect(0, 300, W, H - 300);
    waveBand(ctx, W, 304, 2.5, 90, 312, 'rgba(255,220,180,0.5)', t * 0.7);
    // Sun glitter path.
    for (let i = 0; i < 34; i++) {
      const y = 308 + i * 4.6;
      const spread = 12 + i * 1.5;
      const x = 432 + Math.sin(i * 12.9898) * spread;
      const len = 8 + ((i * 37) % 16);
      line(ctx, x - len / 2, y, x + len / 2, y, 'rgba(255,214,150,0.65)', 2.2);
    }
    // Gentle wave strokes.
    ctx.strokeStyle = 'rgba(220,232,255,0.35)';
    ctx.lineWidth = 2;
    for (let i = 0; i < 22; i++) {
      const x = rng.range(10, W - 40);
      const y = rng.range(318, H - 14);
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.quadraticCurveTo(x + 9, y - 3.5, x + 18, y);
      ctx.stroke();
    }

    // Lighthouse on its rock, left.
    poly(ctx, [[28, 316], [52, 288], [104, 288], [126, 316], [118, 330], [38, 330]], '#4c3f58');
    poly(ctx, [[44, 300], [66, 290], [92, 292], [104, 306], [52, 308]], '#5f4f6e');
    const stripe = changed.has('stripe') ? '#2e8b8b' : '#d84a4a';
    // Tapered tower with three stripes.
    const tower = [[58, 292], [64, 132], [86, 132], [92, 292]];
    ctx.save();
    poly(ctx, tower, '#fdf6ec');
    ctx.clip();
    ctx.fillStyle = stripe;
    ctx.fillRect(52, 150, 48, 30);
    ctx.fillRect(52, 206, 48, 30);
    ctx.fillRect(52, 262, 48, 30);
    ctx.restore();
    ctx.strokeStyle = 'rgba(60,40,60,0.35)';
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.moveTo(58, 292); ctx.lineTo(64, 132); ctx.lineTo(86, 132); ctx.lineTo(92, 292);
    ctx.stroke();
    fillRR(ctx, 70, 232, 10, 16, 4, '#43304d'); // door
    circle(ctx, 75, 192, 5, '#ffd97a'); // window
    // Gallery and lamp room.
    fillRR(ctx, 58, 124, 34, 8, 2, '#43304d');
    fillRR(ctx, 64, 102, 22, 24, 3, '#ffe9a8');
    line(ctx, 75, 102, 75, 126, '#43304d', 2);
    poly(ctx, [[60, 104], [75, 86], [90, 104]], '#d84a4a');
    circle(ctx, 75, 84, 3.5, '#43304d');
    glow(ctx, 75, 114, 44, 'rgba(255,225,150,0.65)');
    // Light beam sweeping right.
    const beam = ctx.createLinearGradient(86, 114, 330, 150);
    beam.addColorStop(0, 'rgba(255,238,180,0.5)');
    beam.addColorStop(1, 'rgba(255,238,180,0)');
    ctx.fillStyle = beam;
    poly(ctx, [[86, 106], [336, 128], [336, 176], [86, 124]], beam);

    sailboat(ctx, 292, 336, 1.25, '#fdf6ec', '#d84a4a', !changed.has('sailstar'), t);
    sailboat(ctx, 458, 362, 0.82, '#ffe9c9', '#2e7d9b', false, t + 2);
    sailboat(ctx, 182, 324, 0.55, '#f6e3ee', '#7d5aa8', false, t + 4);

    // Buoy bobbing right of the dock.
    const bob = Math.sin(t * 1.8) * 3;
    const buoyColor = changed.has('buoy') ? '#f2c230' : '#d84a4a';
    poly(ctx, [[488, 420 + bob], [516, 420 + bob], [508, 398 + bob], [496, 398 + bob]], buoyColor);
    fillRR(ctx, 492, 406 + bob, 20, 7, 2, '#fdf6ec');
    line(ctx, 502, 398 + bob, 502, 386 + bob, '#43304d', 3);
    circle(ctx, 502, 383 + bob, 4.5, '#ffd97a');
    ellipse(ctx, 502, 424 + bob, 22, 4.5, 'rgba(255,255,255,0.35)');

    // Wooden dock across the foreground.
    poly(ctx, [[0, 470], [0, 428], [330, 408], [356, 470]], '#7a5230');
    ctx.strokeStyle = 'rgba(50,30,15,0.55)';
    ctx.lineWidth = 2;
    for (let i = 0; i < 9; i++) {
      const x = 12 + i * 38;
      line(ctx, x, 428 - i * 2.2, x + 16, 470, 'rgba(50,30,15,0.5)', 2);
    }
    line(ctx, 0, 444, 342, 426, 'rgba(50,30,15,0.45)', 2);
    for (const px of [36, 150, 268]) fillRR(ctx, px, 404 - px * 0.06, 10, 34, 3, '#5d3d22');

    // Crates and a barrel waiting for the morning boat.
    crate(ctx, 196, 402, 40);
    crate(ctx, 238, 408, 34);
    crate(ctx, 212, 370, 36);
    barrel(ctx, 292, 398);
    // Coiled rope.
    ctx.strokeStyle = '#c9a86a';
    ctx.lineWidth = 3.4;
    for (const r of [13, 9, 5]) {
      ctx.beginPath();
      ctx.ellipse(168, 438, r + 4, r * 0.55, 0, 0, Math.PI * 2);
      ctx.stroke();
    }

    // Dock lantern on its post: lit warm, or dark glass.
    line(ctx, 128, 436, 128, 392, '#43304d', 5);
    fillRR(ctx, 116, 368, 24, 30, 4, '#43304d');
    if (changed.has('lantern')) {
      fillRR(ctx, 120, 372, 16, 22, 3, '#5a6a7d');
    } else {
      fillRR(ctx, 120, 372, 16, 22, 3, '#ffdf8e');
      glow(ctx, 128, 383, 40, 'rgba(255,205,110,0.6)');
      circle(ctx, 128, 383, 5, '#fff6d8');
    }
    poly(ctx, [[113, 370], [128, 358], [143, 370]], '#2e2238');

    // A cat watching the boats from the dock edge.
    catSilhouette(ctx, 66, 430, '#33263e');
  },
};

function sailboat(ctx, x, y, s, sail, trim, withStar, t) {
  const bob = Math.sin(t * 1.4 + x) * 2.2;
  ctx.save();
  ctx.translate(x, y + bob);
  ctx.scale(s, s);
  ellipse(ctx, 0, 26, 46, 6, 'rgba(20,30,60,0.3)');
  // Hull.
  poly(ctx, [[-44, 8], [44, 8], [32, 26], [-30, 26]], trim);
  fillRR(ctx, -44, 2, 88, 8, 3, '#8a5a34');
  // Mast and sails.
  line(ctx, 0, 4, 0, -86, '#5d3d22', 3.4);
  poly(ctx, [[4, -82], [4, -2], [40, -2]], sail);
  poly(ctx, [[-4, -74], [-4, -2], [-34, -2]], sail);
  ctx.strokeStyle = 'rgba(90,60,40,0.35)';
  ctx.lineWidth = 1.4;
  ctx.beginPath();
  ctx.moveTo(4, -82); ctx.lineTo(40, -2); ctx.lineTo(4, -2);
  ctx.moveTo(-4, -74); ctx.lineTo(-34, -2); ctx.lineTo(-4, -2);
  ctx.stroke();
  if (withStar) sparkle(ctx, 0, -44, 11, '#f2a93b');
  // Pennant.
  poly(ctx, [[0, -86], [20, -80], [0, -74]], trim);
  ctx.restore();
}

function crate(ctx, x, y, s) {
  groundShadow(ctx, x + s / 2, y + s + 3, s * 0.55);
  fillRR(ctx, x, y, s, s, 3, '#b07a42');
  ctx.strokeStyle = '#7a4e24';
  ctx.lineWidth = 2.4;
  rr(ctx, x + 2, y + 2, s - 4, s - 4, 3);
  ctx.stroke();
  line(ctx, x + 3, y + 3, x + s - 3, y + s - 3, '#7a4e24', 2);
  line(ctx, x + s - 3, y + 3, x + 3, y + s - 3, '#7a4e24', 2);
}

function barrel(ctx, x, y) {
  groundShadow(ctx, x + 17, y + 46, 20);
  ctx.fillStyle = '#96683a';
  ctx.beginPath();
  ctx.moveTo(x + 3, y);
  ctx.quadraticCurveTo(x - 3, y + 22, x + 3, y + 44);
  ctx.lineTo(x + 31, y + 44);
  ctx.quadraticCurveTo(x + 37, y + 22, x + 31, y);
  ctx.closePath();
  ctx.fill();
  ellipse(ctx, x + 17, y + 1, 14, 4.5, '#c08b4e');
  ctx.strokeStyle = '#5d3d22';
  ctx.lineWidth = 3;
  for (const dy of [10, 34]) {
    ctx.beginPath();
    ctx.moveTo(x, y + dy);
    ctx.quadraticCurveTo(x + 17, y + dy + 4, x + 34, y + dy);
    ctx.stroke();
  }
}

function catSilhouette(ctx, x, y, color) {
  ctx.fillStyle = color;
  ellipse(ctx, x, y, 13, 10, color); // body
  circle(ctx, x + 11, y - 11, 8, color); // head
  poly(ctx, [[x + 5, y - 16], [x + 7, y - 24], [x + 11, y - 17]], color);
  poly(ctx, [[x + 13, y - 17], [x + 17, y - 24], [x + 18, y - 15]], color);
  ctx.strokeStyle = color;
  ctx.lineWidth = 4.4;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(x - 12, y + 4);
  ctx.quadraticCurveTo(x - 24, y + 2, x - 22, y - 12);
  ctx.stroke();
}
