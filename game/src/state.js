// One campaign through the gallery: twelve paintings, one forger who
// learns, and a ledger that remembers every mark.

import { SCENES, buildCrowd } from './scenes.js';
import { chooseForgeries, forgerySpot } from './differences.js';
import { objectRadius } from './paint.js';
import { makeRng } from './rng.js';

export function newCampaign(seedText) {
  return {
    seedText,
    screen: 'title', // title | play | paused | sceneDone | campaignDone
    sceneIndex: 0,
    score: 0,
    streak: 0,
    bestStreak: 0,
    totalFound: 0,
    totalInk: 0,
    hintsLeft: 14,
    grades: [],
    message: '',
    messageAt: 0,
    particles: [],
    inkBlots: [],
    hintSpot: null,
    hintUntil: 0,
    lens: null,
    cursor: { x: 298, y: 250, panel: 0 },
    scene: null,
    crowd: [],
    forgeries: [],
    eye: 0,
    timeLeft: 0,
    sceneScore: 0,
    sceneInk: 0,
    sceneHints: 0,
    lastGrade: '',
    startedAt: 0,
  };
}

export function openScene(game, index) {
  const scene = SCENES[index];
  const rng = makeRng(`${game.seedText}:${scene.id}`);
  game.sceneIndex = index;
  game.scene = scene;
  game.crowd = buildCrowd(scene, rng);
  game.forgeries = chooseForgeries(scene, game.crowd, rng);
  game.eye = index * 3;
  game.timeLeft = scene.time;
  game.sceneScore = 0;
  game.sceneInk = 0;
  game.sceneHints = 0;
  game.hintSpot = null;
  game.inkBlots = [];
  game.screen = 'play';
  game.message = `${scene.name} — by ${scene.painter}. Casimir has been here.`;
  return game;
}

export function remaining(game) {
  return game.forgeries.filter((f) => !f.found).length;
}

export function foundCount(game) {
  return game.forgeries.length - remaining(game);
}

// A mark at panel coordinates. Returns 'found' | 'ink' | 'again'.
export function markAt(game, px, py, now) {
  let best = null, bestD = 1e9;
  for (const f of game.forgeries) {
    const spot = forgerySpot(f);
    const d = Math.hypot(spot.x - px, spot.y - py);
    const reach = objectRadius(f.item) + 10;
    if (d < reach && d < bestD) { best = f; bestD = d; }
  }
  if (best && !best.found) {
    best.found = true;
    game.streak += 1;
    game.bestStreak = Math.max(game.bestStreak, game.streak);
    const combo = Math.min(5, 1 + Math.floor(game.streak / 3));
    const points = 100 * combo + Math.round(game.timeLeft / 6);
    game.score += points;
    game.sceneScore += points;
    game.totalFound += 1;
    game.eye = Math.min(100, game.eye + 4);
    game.message = `Marked! +${points} — but Casimir watched. His Eye is ${game.eye}.`;
    game.messageAt = now;
    burst(game, px, py);
    if (remaining(game) === 0) finishScene(game, true);
    return 'found';
  }
  if (best && best.found) return 'again';
  game.streak = 0;
  game.sceneInk += 1;
  game.totalInk += 1;
  game.score = Math.max(0, game.score - 120);
  game.sceneScore -= 120;
  game.timeLeft = Math.max(0, game.timeLeft - 5);
  game.inkBlots.push({ x: px, y: py, at: now });
  game.message = 'Ink on the canvas. −120, −5s. Casimir smiles.';
  game.messageAt = now;
  return 'ink';
}

export function useHint(game, now) {
  const left = game.forgeries.filter((f) => !f.found);
  if (!left.length || game.hintsLeft <= 0) return false;
  const f = left[Math.floor(Math.random() * left.length)];
  game.hintSpot = forgerySpot(f);
  game.hintUntil = now + 2600;
  game.hintsLeft -= 1;
  game.sceneHints += 1;
  game.eye = Math.min(100, game.eye + 6);
  game.score = Math.max(0, game.score - 200);
  game.sceneScore -= 200;
  game.message = `Odette\u2019s lens circles one forgery. −200, and the Eye learns (+6).`;
  game.messageAt = now;
  return true;
}

export function gradeFor(game, cleared) {
  if (!cleared) return '—';
  const ratio = game.sceneScore / (game.forgeries.length * 190);
  if (game.sceneInk === 0 && game.sceneHints === 0 && ratio > 0.72) return 'S';
  if (ratio > 0.62) return 'A';
  if (ratio > 0.45) return 'B';
  return 'C';
}

export function finishScene(game, cleared) {
  const bonus = cleared ? Math.round(game.timeLeft) * 4 : 0;
  game.score += bonus;
  game.sceneScore += bonus;
  game.lastGrade = gradeFor(game, cleared);
  game.grades[game.sceneIndex] = game.lastGrade;
  game.screen = game.sceneIndex >= SCENES.length - 1 ? 'campaignDone' : 'sceneDone';
  game.message = cleared
    ? `Twin exposed. Time bonus +${bonus}. Grade ${game.lastGrade}.`
    : 'The bell. Casimir keeps this one.';
}

function burst(game, x, y) {
  for (let i = 0; i < 22; i++) {
    const a = (i / 22) * Math.PI * 2;
    game.particles.push({
      x, y, vx: Math.cos(a) * (40 + (i % 5) * 22), vy: Math.sin(a) * (40 + (i % 5) * 22) - 30,
      life: 0.9, hue: ['#ffd166', '#ff5d8f', '#4cc9f0', '#90e0a8'][i % 4],
    });
  }
}

export function tick(game, dt, now) {
  if (game.screen === 'play') {
    game.timeLeft -= dt;
    if (game.timeLeft <= 0) { game.timeLeft = 0; finishScene(game, false); }
  }
  for (const p of game.particles) {
    p.x += p.vx * dt; p.y += p.vy * dt; p.vy += 260 * dt; p.life -= dt;
  }
  game.particles = game.particles.filter((p) => p.life > 0);
  game.inkBlots = game.inkBlots.filter((b) => now - b.at < 1800);
  if (game.hintSpot && now > game.hintUntil) game.hintSpot = null;
}
