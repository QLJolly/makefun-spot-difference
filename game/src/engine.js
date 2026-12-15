// Game rules and state: levels, the countdown, scoring with combo streaks,
// hints, markers, particles and the win/lose judgement. Rendering and input
// live in their own files and only read this state.

import { SCENES } from './scenes/index.js';
import { playFound, playHint, playLose, playTick, playWin, playWrong } from './audio.js';

export const PANEL_W = 560;
export const PANEL_H = 470;
// Scene origins on the 1280x720 board; each scene sits inside a postcard
// frame drawn around it by the renderer.
export const PANELS = [
  { x: 52, y: 104 },
  { x: 668, y: 104 },
];

const WRONG_TIME_PENALTY = 5;
const HINT_COST = 150;

export class Game {
  constructor() {
    this.screen = 'title'; // title | map | play | win | lose
    this.levelIndex = 0;
    this.stars = SCENES.map(() => 0);
    this.unlocked = 1;
    this.totalScore = 0;
    this.paused = false;
    this.time = 0; // animation clock, seconds
    this.frozen = false; // screenshot mode holds the clock still
    this.reticle = { panel: 0, x: PANEL_W / 2, y: PANEL_H / 2, visible: false };
    this.resetLevel(0);
  }

  get scene() {
    return SCENES[this.levelIndex];
  }

  get remaining() {
    return this.scene.diffs.length - this.found.size;
  }

  resetLevel(index) {
    this.levelIndex = index;
    const scene = this.scene;
    this.found = new Set();
    this.score = 0;
    this.combo = 0;
    this.bestCombo = 0;
    this.mistakes = 0;
    this.hintsLeft = scene.hints;
    this.hintsUsed = 0;
    this.timeLeft = scene.time;
    this.lastTickSecond = Math.ceil(scene.time);
    this.particles = [];
    this.popups = [];
    this.wrongMarks = [];
    this.markerBorn = new Map(); // diff id -> time found, for the pop-in
    this.hintPulse = null; // {x, y, born}
    this.shake = 0;
    this.message = scene.tagline;
    this.messageUntil = this.time + 4;
    this.paused = false;
  }

  startLevel(index) {
    this.resetLevel(index);
    this.screen = 'play';
  }

  // Advance timers and effects by dt seconds.
  update(dt) {
    if (!this.frozen) this.time += dt;
    if (this.screen !== 'play' || this.paused || this.frozen) {
      this.updateEffects(dt);
      return;
    }
    this.timeLeft -= dt;
    const second = Math.ceil(this.timeLeft);
    if (second !== this.lastTickSecond) {
      this.lastTickSecond = second;
      if (second <= 10 && second > 0) playTick();
    }
    if (this.timeLeft <= 0) {
      this.timeLeft = 0;
      this.screen = 'lose';
      playLose();
    }
    this.updateEffects(dt);
  }

  updateEffects(dt) {
    const step = this.frozen ? 0 : dt;
    for (const p of this.particles) {
      p.x += p.vx * step;
      p.y += p.vy * step;
      p.vy += 130 * step;
      p.life -= step;
    }
    this.particles = this.particles.filter((p) => p.life > 0);
    for (const p of this.popups) {
      p.y -= 34 * step;
      p.life -= step;
    }
    this.popups = this.popups.filter((p) => p.life > 0);
    this.wrongMarks = this.wrongMarks.filter((m) => this.time - m.born < 0.7);
    if (this.hintPulse && this.time - this.hintPulse.born > 2.6) this.hintPulse = null;
    this.shake = Math.max(0, this.shake - dt * 3.2);
  }

  // A guess at panel-local coordinates. Returns 'found' | 'wrong' | 'again'.
  guess(panel, x, y) {
    if (this.screen !== 'play' || this.paused) return 'again';
    const hit = this.scene.diffs.find(
      (d) => !this.found.has(d.id) && Math.hypot(d.x - x, d.y - y) <= d.r,
    );
    if (!hit) {
      const already = this.scene.diffs.some(
        (d) => this.found.has(d.id) && Math.hypot(d.x - x, d.y - y) <= d.r,
      );
      if (already) return 'again';
      this.mistakes += 1;
      this.combo = 0;
      this.timeLeft = Math.max(0, this.timeLeft - WRONG_TIME_PENALTY);
      this.wrongMarks.push({ panel, x, y, born: this.time });
      this.shake = 1;
      this.say(`Not there — ${WRONG_TIME_PENALTY} seconds gone.`);
      playWrong();
      return 'wrong';
    }
    this.found.add(hit.id);
    this.markerBorn.set(hit.id, this.time);
    this.combo += 1;
    this.bestCombo = Math.max(this.bestCombo, this.combo);
    const points = 100 + (this.combo - 1) * 25;
    this.score += points;
    for (const p of PANELS) this.burst(p.x + hit.x, p.y + hit.y);
    this.popups.push({
      x: PANELS[panel].x + hit.x,
      y: PANELS[panel].y + hit.y - 30,
      text: `+${points}`,
      life: 1.15,
    });
    playFound(this.combo);
    if (this.remaining === 0) this.winLevel();
    else this.say(`Found ${hit.label}! ${this.remaining} to go.`);
    return 'found';
  }

  burst(x, y) {
    const colors = ['#ffd94a', '#e86a8a', '#7dd87d', '#5db8e8', '#fdf6ec'];
    for (let i = 0; i < 22; i++) {
      const a = (i / 22) * Math.PI * 2 + Math.random() * 0.4;
      const speed = 60 + Math.random() * 130;
      this.particles.push({
        x, y,
        vx: Math.cos(a) * speed,
        vy: Math.sin(a) * speed - 60,
        life: 0.55 + Math.random() * 0.45,
        size: 2.4 + Math.random() * 3.4,
        color: colors[i % colors.length],
      });
    }
  }

  // Spend a hint: pulse a ring around one unfound difference.
  useHint() {
    if (this.screen !== 'play' || this.paused) return false;
    if (this.hintsLeft <= 0) {
      this.say('No hints left — trust your eyes.');
      return false;
    }
    const open = this.scene.diffs.filter((d) => !this.found.has(d.id));
    if (open.length === 0) return false;
    const target = open[Math.floor(Math.random() * open.length)];
    this.hintsLeft -= 1;
    this.hintsUsed += 1;
    this.score = Math.max(0, this.score - HINT_COST);
    this.combo = 0;
    this.hintPulse = { x: target.x, y: target.y, born: this.time };
    this.say('A hint, for a price. Look where it pulses.');
    playHint();
    return true;
  }

  winLevel() {
    const timeBonus = Math.round(this.timeLeft) * 5;
    this.score += timeBonus;
    this.timeBonus = timeBonus;
    const accuracy = this.found.size / Math.max(1, this.found.size + this.mistakes);
    let stars = 1;
    if (this.mistakes <= 2 && this.hintsUsed === 0) stars = 3;
    else if (accuracy >= 0.7 && this.hintsUsed <= 1) stars = 2;
    this.earnedStars = stars;
    this.stars[this.levelIndex] = Math.max(this.stars[this.levelIndex], stars);
    this.unlocked = Math.max(this.unlocked, Math.min(SCENES.length, this.levelIndex + 2));
    this.totalScore += this.score;
    this.winAt = this.time;
    this.screen = 'win';
    playWin();
    for (let i = 0; i < 90; i++) {
      this.particles.push({
        x: 140 + Math.random() * 1000,
        y: -10 - Math.random() * 160,
        vx: (Math.random() - 0.5) * 60,
        vy: 90 + Math.random() * 130,
        life: 2.2 + Math.random() * 1.4,
        size: 3 + Math.random() * 4,
        color: ['#ffd94a', '#e86a8a', '#7dd87d', '#5db8e8', '#f28a4a'][i % 5],
      });
    }
  }

  say(text) {
    this.message = text;
    this.messageUntil = this.time + 3.4;
  }

  get messageVisible() {
    return this.frozen || this.time < this.messageUntil;
  }
}
