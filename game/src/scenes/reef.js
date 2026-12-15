// Scene 6 — Coral Reef. The finale: nine quiet differences among the
// turtle, the fish school and a chest that may or may not be open.

import { circle, ellipse, fillRR, glow, label, line, poly, skyGradient, sparkle } from '../paint.js';
import { seeded } from '../rng.js';

export const reef = {
  id: 'reef',
  name: 'Coral Reef',
  tagline: 'The turtle has seen every version of this reef.',
  time: 140,
  hints: 3,
  diffs: [
    { id: 'jelly', x: 424, y: 108, r: 30, label: 'the jellyfish' },
    { id: 'schoolfish', x: 146, y: 138, r: 30, label: 'one fish in the school' },
    { id: 'turtle', x: 302, y: 182, r: 36, label: 'the turtle shell' },
    { id: 'seahorse', x: 502, y: 248, r: 28, label: 'the seahorse' },
    { id: 'clownfish', x: 358, y: 366, r: 28, label: 'the clownfish home' },
    { id: 'anchor', x: 176, y: 400, r: 32, label: 'the old anchor' },
    { id: 'coral', x: 256, y: 404, r: 32, label: 'the branching coral' },
    { id: 'chest', x: 456, y: 394, r: 34, label: 'the treasure chest' },
    { id: 'starfish', x: 92, y: 424, r: 28, label: 'the starfish' },
  ],
  paint(ctx, W, H, changed, t) {
    const rng = seeded(6606);
    skyGradient(ctx, W, H, [[0, '#7fd4e8'], [0.4, '#3f9ec2'], [0.75, '#22739e'], [1, '#175a82']]);
    // Light rays from the surface.
    ctx.save();
    ctx.globalAlpha = 0.16;
    ctx.fillStyle = '#eafcff';
    for (let i = 0; i < 6; i++) {
      const x = 40 + i * 92 + Math.sin(t * 0.5 + i) * 8;
      poly(ctx, [[x, 0], [x + 34, 0], [x + 84, 330], [x + 26, 330]], '#eafcff');
    }
    ctx.restore();
    // Surface shimmer.
    ctx.strokeStyle = 'rgba(240,252,255,0.8)';
    ctx.lineWidth = 3;
    ctx.beginPath();
    for (let x = 0; x <= W; x += 10) {
      const y = 12 + Math.sin(x * 0.05 + t * 2) * 3.4;
      if (x === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
    }
    ctx.stroke();

    // Distant rock silhouettes.
    poly(ctx, [[0, 470], [0, 330], [70, 290], [130, 350], [150, 470]], 'rgba(20,70,105,0.55)');
    poly(ctx, [[560, 470], [560, 310], [492, 272], [438, 344], [424, 470]], 'rgba(20,70,105,0.5)');

    // Sandy floor.
    ctx.fillStyle = '#eed9a8';
    ctx.beginPath();
    ctx.ellipse(W / 2, 528, 380, 104, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#f6e6bc';
    ctx.beginPath();
    ctx.ellipse(W / 2, 514, 320, 88, 0, 0, Math.PI * 2);
    ctx.fill();
    for (let i = 0; i < 30; i++) {
      ellipse(ctx, rng.range(8, W - 8), rng.range(428, 464), rng.range(3, 7), 2.2, 'rgba(200,170,110,0.6)');
    }
    // Shells on the sand.
    shell(ctx, 330, 448, '#f2b8c8');
    shell(ctx, 140, 456, '#fdf0dc');
    shell(ctx, 516, 452, '#e8a0b8');

    // Seaweed forests at the edges.
    for (const [sx, sh] of [[36, 150], [58, 110], [524, 140], [500, 96], [84, 84]]) {
      seaweed(ctx, sx, 452, sh, t);
    }

    // Coral garden along the floor.
    branchingCoral(ctx, 256, 448, changed.has('coral') ? '#a86ae8' : '#f28aa8');
    brainCoral(ctx, 120, 446, '#e8a04a');
    fanCoral(ctx, 392, 450, '#e86a8a');
    anemone(ctx, 358, 414, t);
    if (!changed.has('clownfish')) clownfish(ctx, 358, 366, t);
    else clownfish(ctx, 318, 326, t);

    // Starfish on the sand.
    starfish(ctx, 92, 424, changed.has('starfish') ? '#5db8e8' : '#f28a4a');

    // Old anchor half-buried.
    anchor(ctx, 176, 428, !changed.has('anchor'));

    // Treasure chest, lid open with gems or shut.
    treasureChest(ctx, 456, 436, !changed.has('chest'), t);

    // Fish school sweeping left.
    fishSchool(ctx, changed.has('schoolfish'), t);

    // The turtle, center stage.
    turtle(ctx, 302, 182, changed.has('turtle'), t);

    // Jellyfish drifting top right.
    jellyfish(ctx, 424, 108, changed.has('jelly'), t);
    jellyfish(ctx, 84, 84, false, t + 3, 0.62);

    // Seahorse by the seaweed (or gone).
    if (!changed.has('seahorse')) seahorse(ctx, 502, 248, t);

    // Bubbles rising everywhere.
    for (let i = 0; i < 26; i++) {
      const bx = (i * 67) % W + Math.sin(t * 1.8 + i * 2.1) * 6;
      const by = H - ((i * 89 + t * (18 + (i % 4) * 8)) % (H + 30));
      ctx.strokeStyle = 'rgba(230,250,255,0.75)';
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.arc(bx, by, 2.4 + (i % 3) * 1.7, 0, Math.PI * 2);
      ctx.stroke();
      circle(ctx, bx - 1.4, by - 1.6, 1.1, 'rgba(255,255,255,0.9)');
    }
  },
};

function turtle(ctx, x, y, shellChanged, t) {
  const swim = Math.sin(t * 1.6) * 5;
  ctx.save();
  ctx.translate(x, y + swim);
  ctx.rotate(Math.sin(t * 1.6) * 0.04);
  // Flippers.
  ellipse(ctx, -52, 26, 26, 11, '#4a9a7d', 0.7 + Math.sin(t * 2.4) * 0.16);
  ellipse(ctx, 48, 28, 24, 10, '#4a9a7d', -0.6 - Math.sin(t * 2.4) * 0.16);
  ellipse(ctx, -58, -18, 20, 9, '#57aa8a', -0.5);
  // Shell.
  ellipse(ctx, 0, 0, 66, 44, '#3f8a6e');
  ellipse(ctx, 0, -6, 56, 36, '#4a9a7d');
  // Shell plates: hex-ish patches, one recolored in the twin.
  const plates = [[-30, -16], [0, -24], [30, -16], [-34, 8], [-2, 2], [30, 8], [0, 22]];
  plates.forEach(([px, py], i) => {
    const color = shellChanged && i === 1 ? '#e8a04a' : '#35755c';
    ctx.fillStyle = color;
    ctx.beginPath();
    for (let k = 0; k < 6; k++) {
      const a = (k / 6) * Math.PI * 2 + 0.5;
      const vx = px + Math.cos(a) * 15;
      const vy = py + Math.sin(a) * 12;
      if (k === 0) ctx.moveTo(vx, vy); else ctx.lineTo(vx, vy);
    }
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = 'rgba(240,230,190,0.65)';
    ctx.lineWidth = 2;
    ctx.stroke();
  });
  ellipse(ctx, 0, 34, 48, 12, '#e8dcb0');
  // Head with a sleepy smile.
  circle(ctx, 76, -8, 19, '#57aa8a');
  circle(ctx, 82, -13, 3.4, '#1d3a30');
  circle(ctx, 83.2, -14.2, 1.3, '#fff');
  ctx.strokeStyle = '#1d3a30';
  ctx.lineWidth = 2.2;
  ctx.beginPath();
  ctx.arc(84, -4, 6, Math.PI * 0.1, Math.PI * 0.75);
  ctx.stroke();
  circle(ctx, 70, -2, 4.6, 'rgba(242,160,180,0.75)');
  // A tiny fish riding along.
  clownfishShape(ctx, -18, -52, 0.62, 1);
  ctx.restore();
}

function fishSchool(ctx, oneChanged, t) {
  const spots = [
    [96, 118], [128, 104], [146, 138], [178, 120], [112, 156], [168, 158], [206, 140], [84, 176], [140, 182],
  ];
  spots.forEach(([fx, fy], i) => {
    const bob = Math.sin(t * 2.6 + i * 1.3) * 4;
    const color = oneChanged && fx === 146 ? '#e84a6e' : '#f2c230';
    fishShape(ctx, fx, fy + bob, 1, color, -1);
  });
}

function fishShape(ctx, x, y, s, color, dir) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(dir * s, s);
  ellipse(ctx, 0, 0, 15, 8.5, color);
  poly(ctx, [[-13, 0], [-24, -9], [-24, 9]], color);
  poly(ctx, [[-2, -7], [6, -13], [9, -6]], 'rgba(0,0,0,0.18)');
  circle(ctx, 8, -2, 2.4, '#26303e');
  ctx.strokeStyle = 'rgba(0,0,0,0.2)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(3, 0, 7, -Math.PI / 2.4, Math.PI / 2.4);
  ctx.stroke();
  ctx.restore();
}

function clownfish(ctx, x, y, t) {
  clownfishShape(ctx, x + Math.sin(t * 2) * 5, y + Math.cos(t * 2.6) * 4, 1, 1);
}

function clownfishShape(ctx, x, y, s, dir) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(dir * s, s);
  ellipse(ctx, 0, 0, 16, 10, '#f28a2a');
  poly(ctx, [[-14, 0], [-26, -10], [-26, 10]], '#f28a2a');
  for (const [bx, bw] of [[6, 6], [-6, 5]]) {
    ctx.save();
    ctx.beginPath();
    ctx.ellipse(0, 0, 16, 10, 0, 0, Math.PI * 2);
    ctx.clip();
    fillRR(ctx, bx - bw / 2, -11, bw, 22, 2, '#fdf6ec');
    ctx.restore();
  }
  circle(ctx, 10, -3, 2.6, '#26303e');
  ctx.restore();
}

function jellyfish(ctx, x, y, changed, t, s = 1) {
  const pulse = 1 + Math.sin(t * 2.2 + x) * 0.07;
  const drift = Math.sin(t * 0.7 + x) * 8;
  ctx.save();
  ctx.translate(x + drift, y + Math.cos(t * 0.9 + x) * 6);
  ctx.scale(s * pulse, s / pulse);
  const body = changed ? '#8ac2e8' : '#e8a0d8';
  ctx.fillStyle = body;
  ctx.beginPath();
  ctx.ellipse(0, 0, 30, 24, 0, Math.PI, Math.PI * 2);
  ctx.quadraticCurveTo(30, 12, 18, 10);
  ctx.quadraticCurveTo(9, 16, 0, 10);
  ctx.quadraticCurveTo(-9, 16, -18, 10);
  ctx.quadraticCurveTo(-30, 12, -30, 0);
  ctx.fill();
  ellipse(ctx, -9, -12, 10, 7, 'rgba(255,255,255,0.5)', -0.5);
  circle(ctx, -8, -2, 2.6, '#5a3a6e');
  circle(ctx, 8, -2, 2.6, '#5a3a6e');
  ctx.strokeStyle = '#5a3a6e';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(0, 2, 5, Math.PI * 0.15, Math.PI * 0.85);
  ctx.stroke();
  // Tentacles.
  ctx.strokeStyle = body;
  ctx.lineWidth = 3.4;
  ctx.lineCap = 'round';
  for (let i = 0; i < 6; i++) {
    const tx = -22 + i * 9;
    ctx.beginPath();
    ctx.moveTo(tx, 10);
    ctx.quadraticCurveTo(tx + Math.sin(t * 3 + i * 1.8) * 7, 30, tx + Math.sin(t * 3 + i * 1.8 + 1) * 9, 52);
    ctx.stroke();
  }
  ctx.restore();
}

function seahorse(ctx, x, y, t) {
  const bob = Math.sin(t * 1.8) * 5;
  ctx.save();
  ctx.translate(x, y + bob);
  ctx.strokeStyle = '#f2a93b';
  ctx.lineWidth = 11;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(0, -26);
  ctx.quadraticCurveTo(16, -8, 8, 12);
  ctx.quadraticCurveTo(2, 28, -12, 30);
  ctx.stroke();
  // Belly ridges.
  ctx.strokeStyle = 'rgba(180,110,30,0.8)';
  ctx.lineWidth = 2.4;
  for (let i = 0; i < 5; i++) {
    const ry = -16 + i * 11;
    ctx.beginPath();
    ctx.moveTo(2, ry);
    ctx.quadraticCurveTo(12, ry + 3, 10, ry + 8);
    ctx.stroke();
  }
  // Head with snout and coronet.
  circle(ctx, 2, -32, 11, '#f2a93b');
  fillRR(ctx, 8, -36, 17, 7, 3.4, '#f2a93b');
  for (const dx of [-6, 0, 6]) poly(ctx, [[dx - 3, -40], [dx, -50], [dx + 3, -40]], '#e88a2a');
  circle(ctx, 5, -34, 2.6, '#43304d');
  // Dorsal fin fluttering.
  const flutter = Math.sin(t * 14) * 0.3;
  ellipse(ctx, -12, -6, 12, 6, 'rgba(242,200,110,0.85)', -0.7 + flutter);
  // Curled tail.
  ctx.strokeStyle = '#f2a93b';
  ctx.lineWidth = 7;
  ctx.beginPath();
  ctx.arc(-14, 34, 9, Math.PI * 0.4, Math.PI * 1.9);
  ctx.stroke();
  ctx.restore();
}

function branchingCoral(ctx, x, groundY, color) {
  ctx.strokeStyle = color;
  ctx.lineCap = 'round';
  const branch = (bx, by, angle, len, width, depth) => {
    if (depth === 0 || len < 7) {
      circle(ctx, bx, by, width * 0.72, color);
      return;
    }
    const ex = bx + Math.sin(angle) * len;
    const ey = by - Math.cos(angle) * len;
    ctx.lineWidth = width;
    ctx.beginPath();
    ctx.moveTo(bx, by);
    ctx.lineTo(ex, ey);
    ctx.stroke();
    branch(ex, ey, angle - 0.42, len * 0.74, width * 0.72, depth - 1);
    branch(ex, ey, angle + 0.38, len * 0.78, width * 0.72, depth - 1);
    if (depth > 2) branch(ex, ey, angle + 0.04, len * 0.66, width * 0.6, depth - 2);
  };
  branch(x, groundY, 0, 34, 11, 4);
  branch(x - 26, groundY, -0.3, 24, 8, 3);
  branch(x + 28, groundY, 0.32, 26, 8, 3);
}

function brainCoral(ctx, x, groundY, color) {
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.ellipse(x, groundY, 40, 26, 0, Math.PI, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = 'rgba(150,90,30,0.75)';
  ctx.lineWidth = 2.6;
  for (let i = 0; i < 5; i++) {
    ctx.beginPath();
    ctx.ellipse(x, groundY, 34 - i * 6.4, 21 - i * 4, 0, Math.PI * 1.08, Math.PI * 1.92);
    ctx.stroke();
  }
}

function fanCoral(ctx, x, groundY, color) {
  ctx.save();
  ctx.translate(x, groundY);
  ctx.strokeStyle = color;
  ctx.lineWidth = 2;
  for (let i = 0; i < 13; i++) {
    const a = -Math.PI / 2 + (i - 6) * 0.17;
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.quadraticCurveTo(Math.cos(a) * 26, Math.sin(a) * 30, Math.cos(a) * 46, Math.sin(a) * 54);
    ctx.stroke();
  }
  ctx.strokeStyle = 'rgba(232,106,138,0.55)';
  for (const r of [18, 30, 42]) {
    ctx.beginPath();
    ctx.ellipse(0, 0, r, r * 1.14, 0, Math.PI * 1.18, Math.PI * 1.82);
    ctx.stroke();
  }
  ctx.restore();
}

function anemone(ctx, x, groundY, t) {
  ellipse(ctx, x, groundY, 30, 12, '#c24a8e');
  ctx.strokeStyle = '#e86ab8';
  ctx.lineWidth = 4.4;
  ctx.lineCap = 'round';
  for (let i = 0; i < 15; i++) {
    const ax = x - 26 + i * 3.8;
    const sway = Math.sin(t * 2.4 + i * 1.2) * 4;
    ctx.beginPath();
    ctx.moveTo(ax, groundY - 4);
    ctx.quadraticCurveTo(ax + sway, groundY - 22, ax + sway * 1.6, groundY - 34 - (i % 3) * 5);
    ctx.stroke();
    circle(ctx, ax + sway * 1.6, groundY - 36 - (i % 3) * 5, 3, '#f2a0d8');
  }
}

function starfish(ctx, x, y, color) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(0.4);
  ctx.fillStyle = color;
  ctx.beginPath();
  for (let i = 0; i < 10; i++) {
    const r = i % 2 === 0 ? 24 : 10.5;
    const a = (i / 10) * Math.PI * 2 - Math.PI / 2;
    const px = Math.cos(a) * r;
    const py = Math.sin(a) * r * 0.82;
    if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
  }
  ctx.closePath();
  ctx.fill();
  for (let i = 0; i < 5; i++) {
    const a = (i / 5) * Math.PI * 2 - Math.PI / 2;
    circle(ctx, Math.cos(a) * 13, Math.sin(a) * 10.5, 2.6, 'rgba(255,246,236,0.9)');
  }
  circle(ctx, 0, 0, 3.4, 'rgba(255,246,236,0.9)');
  ctx.restore();
}

function anchor(ctx, x, groundY, withRing) {
  ctx.save();
  ctx.translate(x, groundY);
  ctx.rotate(0.32);
  ctx.strokeStyle = '#4a5a6e';
  ctx.lineWidth = 9;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(0, -58);
  ctx.lineTo(0, 6);
  ctx.stroke();
  line(ctx, -26, -44, 26, -44, '#4a5a6e', 7);
  ctx.beginPath();
  ctx.arc(0, -6, 34, Math.PI * 0.08, Math.PI * 0.92);
  ctx.stroke();
  poly(ctx, [[-40, -16], [-24, -26], [-28, -4]], '#4a5a6e');
  poly(ctx, [[40, -16], [24, -26], [28, -4]], '#4a5a6e');
  if (withRing) {
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.arc(0, -68, 10, 0, Math.PI * 2);
    ctx.stroke();
  }
  // Barnacles and a strand of weed.
  for (const [bx, by] of [[-4, -30], [5, -18], [-16, 2]]) circle(ctx, bx, by, 3.4, '#d9e2ea');
  ctx.restore();
  seaweed(ctx, x + 34, groundY + 14, 44, 0);
}

function treasureChest(ctx, x, groundY, open, t) {
  ellipse(ctx, x, groundY + 4, 52, 9, 'rgba(120,90,40,0.35)');
  if (open) {
    glow(ctx, x, groundY - 44, 58, 'rgba(255,225,140,0.55)');
    // Lid swung back.
    ctx.save();
    ctx.translate(x - 40, groundY - 38);
    ctx.rotate(-0.9);
    fillRR(ctx, 0, -26, 80, 28, 12, '#7d4a2a');
    fillRR(ctx, 34, -26, 12, 28, 3, '#c9a86a');
    ctx.restore();
    // Gold and gems spilling out.
    ellipse(ctx, x, groundY - 40, 38, 13, '#f2c230');
    for (const [dx, dy, c] of [[-24, -44, '#e84a6e'], [-6, -50, '#5db8e8'], [14, -46, '#7dd87d'], [28, -40, '#c28ae8'], [2, -42, '#fdf6ec']]) {
      sparkle(ctx, x + dx, groundY + dy, 6.5, c, t * 0.6 + dx);
    }
    for (let i = 0; i < 9; i++) circle(ctx, x - 30 + i * 7.5, groundY - 38 + (i % 2) * 4, 4.4, '#ffd94a');
  } else {
    fillRR(ctx, x - 40, groundY - 64, 80, 28, 13, '#7d4a2a');
    fillRR(ctx, x - 6, groundY - 64, 12, 28, 3, '#c9a86a');
  }
  // Body with iron bands.
  fillRR(ctx, x - 42, groundY - 38, 84, 40, 6, '#96603a');
  for (const dx of [-30, 0, 30]) fillRR(ctx, x + dx - 5, groundY - 38, 10, 40, 3, '#5a6a7d');
  fillRR(ctx, x - 42, groundY - 38, 84, 8, 4, '#7d4a2a');
  // Lock plate.
  fillRR(ctx, x - 10, groundY - 44, 20, 22, 5, '#c9a86a');
  circle(ctx, x, groundY - 36, 4.4, '#5d3a2a');
  fillRR(ctx, x - 2, groundY - 36, 4, 8, 2, '#5d3a2a');
  // Coins on the sand.
  for (const dx of [-52, -44, 48]) circle(ctx, x + dx, groundY + 2, 5, '#ffd94a');
}

function seaweed(ctx, x, groundY, h, t) {
  ctx.strokeStyle = '#2e8a5e';
  ctx.lineCap = 'round';
  for (let i = 0; i < 3; i++) {
    ctx.lineWidth = 6 - i;
    ctx.beginPath();
    ctx.moveTo(x + (i - 1) * 9, groundY);
    ctx.bezierCurveTo(
      x + (i - 1) * 9 + Math.sin(t * 1.4 + i + x) * 10, groundY - h * 0.4,
      x + (i - 1) * 9 - Math.sin(t * 1.4 + i + x) * 12, groundY - h * 0.72,
      x + (i - 1) * 9 + Math.sin(t * 1.4 + i + x + 1) * 13, groundY - h,
    );
    ctx.stroke();
  }
}

function shell(ctx, x, y, color) {
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.ellipse(x, y, 13, 9, 0, Math.PI, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = 'rgba(180,120,130,0.7)';
  ctx.lineWidth = 1.8;
  for (let i = -2; i <= 2; i++) {
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x + i * 5.4, y - 8.4);
    ctx.stroke();
  }
}
