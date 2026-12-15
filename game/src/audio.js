// Tiny synthesized sound effects with WebAudio: no audio files, everything
// is a few oscillators shaped into chimes, a soft thud and a win arpeggio.

let ctx = null;
let muted = false;

function ensure() {
  if (typeof window === 'undefined') return null;
  if (!ctx) {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return null;
    ctx = new AC();
  }
  if (ctx.state === 'suspended') ctx.resume();
  return ctx;
}

export function setMuted(value) {
  muted = value;
}

export function isMuted() {
  return muted;
}

// One shaped tone: frequency glides from f1 to f2 over dur seconds.
function tone(f1, f2, dur, type = 'sine', gain = 0.16, delay = 0) {
  if (muted) return;
  const ac = ensure();
  if (!ac) return;
  const start = ac.currentTime + delay;
  const osc = ac.createOscillator();
  const env = ac.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(f1, start);
  osc.frequency.exponentialRampToValueAtTime(Math.max(40, f2), start + dur);
  env.gain.setValueAtTime(0, start);
  env.gain.linearRampToValueAtTime(gain, start + 0.012);
  env.gain.exponentialRampToValueAtTime(0.0001, start + dur);
  osc.connect(env).connect(ac.destination);
  osc.start(start);
  osc.stop(start + dur + 0.05);
}

// A bright two-note chime that rises with the combo streak.
export function playFound(combo) {
  const base = 660 * Math.pow(2, Math.min(combo, 8) / 12);
  tone(base, base, 0.16, 'sine', 0.18);
  tone(base * 1.5, base * 1.5, 0.24, 'sine', 0.16, 0.07);
  tone(base * 2, base * 2, 0.3, 'triangle', 0.08, 0.13);
}

// A soft low thud for a wrong guess.
export function playWrong() {
  tone(180, 90, 0.22, 'triangle', 0.2);
  tone(120, 70, 0.26, 'sine', 0.14, 0.02);
}

// A gentle shimmer when a hint is spent.
export function playHint() {
  tone(1180, 1560, 0.3, 'sine', 0.1);
  tone(1560, 1980, 0.36, 'sine', 0.08, 0.1);
}

// The last-seconds tick.
export function playTick() {
  tone(980, 980, 0.06, 'square', 0.045);
}

// A little postcard-stamp arpeggio for finishing a scene.
export function playWin() {
  const notes = [523.25, 659.25, 783.99, 1046.5, 1318.5];
  notes.forEach((f, i) => tone(f, f, 0.42, 'triangle', 0.15, i * 0.11));
  tone(261.63, 261.63, 0.9, 'sine', 0.1, 0);
}

// A descending sigh when time runs out.
export function playLose() {
  tone(392, 370, 0.3, 'triangle', 0.14);
  tone(330, 262, 0.5, 'triangle', 0.14, 0.24);
}

// UI clicks: paper-soft.
export function playClick() {
  tone(840, 620, 0.07, 'triangle', 0.09);
}
