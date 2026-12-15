// Staged screenshot scenes: the real game, played forward by its own
// rules to a moment worth judging — markers down, several still hidden,
// the remaining counter loud.

import { openScene, markAt, useHint } from './state.js';
import { forgerySpot } from './differences.js';

export function stageShot(game, name) {
  const now = performance.now();
  if (name === 'gallery') {
    game.grades = ['S', 'A', 'A', 'B'];
    game.screen = 'title';
    return;
  }
  if (name === 'deep') {
    openScene(game, 8); // Clocktower Square, 14 hidden
    game.score = 18450; game.totalFound = 63; game.bestStreak = 11; game.hintsLeft = 9;
    findFirst(game, 8, now);
    game.timeLeft = 96; game.streak = 8;
    game.message = 'Eight marked in the square — and the Eye is learning your rhythm.';
    return;
  }
  if (name === 'hint') {
    openScene(game, 11); // Night Fair, 20 hidden
    game.score = 41200; game.totalFound = 118; game.bestStreak = 14; game.hintsLeft = 4;
    findFirst(game, 13, now);
    game.timeLeft = 121; game.streak = 6;
    useHint(game, now);
    game.hintUntil = now + 60000;
    const spot = game.hintSpot;
    game.lens = { x: 660 + spot.x, y: 96 + spot.y, panel: 1 };
    game.message = 'Odette\u2019s lens circles one forgery in the Night Fair.';
    return;
  }
  // cover: the hunt, mid-swing
  openScene(game, 0);
  game.score = 2350; game.bestStreak = 4;
  findFirst(game, 4, now);
  game.timeLeft = 104; game.streak = 4;
  game.message = 'Four marked at the harbor. Three still hide — and Casimir watched every mark.';
}

function findFirst(game, n, now) {
  // Spread the marks across the panel so the rings read as a hunt.
  const sorted = game.forgeries.slice().sort((a, b) => forgerySpot(a).x - forgerySpot(b).x);
  const picks = [];
  for (let i = 0; i < n; i++) picks.push(sorted[Math.floor((i * sorted.length) / n)]);
  for (const f of picks) {
    const spot = forgerySpot(f);
    markAt(game, spot.x, spot.y, now);
  }
  game.particles = [];
  game.inkBlots = [];
}
