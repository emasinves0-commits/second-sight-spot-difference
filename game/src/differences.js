// Casimir's six forgery kinds. The twist: every mark you make teaches
// him, so his Eye rises and the forgeries still hidden shrink toward the
// original — colour drifts back, shifts shorten, resizes settle. Finding
// fast is worth more than finding perfectly.

import { paletteFor } from './scenes.js';
import { blendHex } from './paint.js';

export const FORGERY_KINDS = [
  ['recolour', 'a colour swapped'],
  ['vanish', 'a thing unpainted'],
  ['shift', 'a thing nudged'],
  ['resize', 'a thing grown or shrunk'],
  ['mirror', 'a thing mirrored'],
  ['twin', 'a thing doubled'],
];

const FLIPPABLE = new Set(['bird', 'boat', 'cat', 'fish', 'flag', 'person', 'telescope', 'kite', 'sign']);

export function chooseForgeries(scene, crowd, rng) {
  const candidates = crowd.filter((e) => e.s >= 0.72 && e.kind !== 'bubble');
  const shuffled = rng.shuffle(candidates);
  const chosen = [];
  // Spread the forgeries wide first; crowded late paintings relax the
  // spacing in passes so the promised count always fits the panel.
  for (const spacing of [82, 66, 52, 40, 0]) {
    for (const e of shuffled) {
      if (chosen.length >= scene.diffs) break;
      if (chosen.some((c) => c.item.uid === e.uid)) continue;
      if (chosen.some((c) => Math.hypot(c.item.x - e.x, c.item.y - e.y) < spacing)) continue;
    let kind = rng.pick(FORGERY_KINDS)[0];
    if (kind === 'mirror' && !FLIPPABLE.has(e.kind)) kind = 'recolour';
    if (kind === 'twin' && (e.x > 500 || e.s > 1.35)) kind = 'shift';
    const pal = paletteFor(scene).filter((c) => c !== e.color);
    chosen.push({
      id: chosen.length,
      item: e,
      kind,
      altColor: rng.pick(pal),
      dx: rng.pick([-1, 1]) * rng.range(30, 44),
      dy: rng.range(-8, 8),
      scale: rng.pick([1.5, 0.6]),
      found: false,
      });
    }
    if (chosen.length >= scene.diffs) break;
  }
  return chosen;
}

// The twin panel's copy of the crowd, with every unfound forgery applied
// at a strength the Forger's Eye has not yet eaten.
export function twinCrowd(crowd, forgeries, eye) {
  const fade = 1 - Math.min(0.55, eye * 0.0055); // eye 0..100 -> strength 1..0.45
  const byUid = new Map(forgeries.map((f) => [f.item.uid, f]));
  const out = [];
  for (const e of crowd) {
    const f = byUid.get(e.uid);
    if (!f) { out.push(e); continue; }
    if (f.kind === 'vanish') continue;
    const copy = { ...e };
    if (f.kind === 'recolour') copy.color = blendHex(e.color, f.altColor, fade);
    if (f.kind === 'shift') { copy.x = e.x + f.dx * fade; copy.y = e.y + f.dy * fade; }
    if (f.kind === 'resize') copy.s = e.s * (1 + (f.scale - 1) * fade);
    if (f.kind === 'mirror') copy.flip = -e.flip;
    out.push(copy);
    if (f.kind === 'twin') {
      out.push({ ...e, uid: e.uid + 100000, x: e.x + 52 * fade + 14, color: blendHex(e.color, f.altColor, 0.35) });
    }
  }
  out.sort((a, b) => a.y - b.y);
  return out;
}

// Where a forgery sits in panel coordinates (either panel: the mark is
// accepted on the original or on the twin).
export function forgerySpot(f) {
  return { x: f.item.x, y: f.item.y };
}
