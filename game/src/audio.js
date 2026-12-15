// Small gallery sounds, synthesised: a chime that climbs with the
// streak, an ink thud, a lens shimmer, and the exposure fanfare.

let ctx = null;
function ac() {
  if (!ctx) {
    try { ctx = new (window.AudioContext || window.webkitAudioContext)(); } catch { return null; }
  }
  if (ctx.state === 'suspended') ctx.resume();
  return ctx;
}

function tone(freq, at, dur, type = 'sine', gain = 0.16) {
  const a = ac(); if (!a) return;
  const o = a.createOscillator(), g = a.createGain();
  o.type = type; o.frequency.value = freq;
  const t = a.currentTime + at;
  g.gain.setValueAtTime(0, t);
  g.gain.linearRampToValueAtTime(gain, t + 0.015);
  g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  o.connect(g).connect(a.destination);
  o.start(t); o.stop(t + dur + 0.05);
}

export const sfx = {
  found(streak) {
    const base = 523 * Math.pow(2, Math.min(12, streak) / 12);
    tone(base, 0, 0.35, 'triangle', 0.2);
    tone(base * 1.5, 0.07, 0.4, 'triangle', 0.16);
    tone(base * 2, 0.14, 0.5, 'sine', 0.12);
  },
  ink() { tone(110, 0, 0.3, 'sawtooth', 0.1); tone(73, 0.02, 0.4, 'sine', 0.18); },
  hint() { tone(1318, 0, 0.5, 'sine', 0.1); tone(1760, 0.12, 0.6, 'sine', 0.08); },
  bell() { tone(784, 0, 1.1, 'sine', 0.18); tone(1175, 0, 0.8, 'sine', 0.07); },
  fanfare() {
    [523, 659, 784, 1046].forEach((f, i) => tone(f, i * 0.13, 0.7, 'triangle', 0.18));
    tone(1318, 0.55, 1.1, 'triangle', 0.16);
  },
};
