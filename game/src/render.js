// The gallery wall: two framed twins, a number-dense inspector's HUD,
// markers that bloom on a find, and Casimir's Eye watching from the bar.

import { SCENES, PANEL_W, PANEL_H, TOTAL_DIFFS, buildCrowd } from './scenes.js';
import { twinCrowd, forgerySpot, FORGERY_KINDS } from './differences.js';
import { paintObject, objectRadius } from './paint.js';
import { remaining, foundCount } from './state.js';
import { makeRng } from './rng.js';

export const LEFT = { x: 24, y: 96 };
export const RIGHT = { x: 660, y: 96 };
const PAPER = '#f6ecd9';
const GOLD = '#e8b04b';
const ROSE = '#ff5d8f';

function rr(g, x, y, w, h, r) {
  g.beginPath(); g.roundRect(x, y, w, h, r);
}
function text(g, s, x, y, size, color, align = 'left', weight = 700, font = 'Georgia, serif') {
  g.fillStyle = color;
  g.font = `${weight} ${size}px ${font}`;
  g.textAlign = align; g.textBaseline = 'middle';
  g.fillText(s, x, y);
}

function backdrop(g, scene, seedText) {
  const sky = g.createLinearGradient(0, 0, 0, PANEL_H);
  sky.addColorStop(0, scene.sky[0]); sky.addColorStop(1, scene.sky[1]);
  g.fillStyle = sky; g.fillRect(0, 0, PANEL_W, PANEL_H);
  const rng = makeRng(`${seedText}:${scene.id}:wall`);
  // celestial body
  const sx = scene.night ? 492 : 96, sy = 74;
  const glow = g.createRadialGradient(sx, sy, 6, sx, sy, 90);
  glow.addColorStop(0, scene.night ? 'rgba(240,240,255,0.8)' : 'rgba(255,240,190,0.95)');
  glow.addColorStop(1, 'rgba(255,240,190,0)');
  g.fillStyle = glow; g.fillRect(sx - 95, sy - 95, 190, 190);
  g.beginPath(); g.arc(sx, sy, scene.night ? 27 : 34, 0, Math.PI * 2);
  g.fillStyle = scene.night ? '#f2f0e4' : '#ffd166'; g.fill();
  if (scene.night) {
    g.beginPath(); g.arc(sx + 13, sy - 7, 23, 0, Math.PI * 2);
    g.fillStyle = scene.sky[0]; g.globalAlpha = 0.85; g.fill(); g.globalAlpha = 1;
  }
  // far skyline / hills
  g.fillStyle = scene.far; g.globalAlpha = 0.75;
  g.beginPath(); g.moveTo(0, 300);
  let x = 0;
  while (x < PANEL_W) {
    const w = rng.range(46, 110), h = rng.range(120, 235);
    g.lineTo(x, h); g.lineTo(x + w * 0.5, h - rng.range(14, 44)); g.lineTo(x + w, h);
    x += w;
  }
  g.lineTo(PANEL_W, 300); g.closePath(); g.fill(); g.globalAlpha = 1;
  // ground bands
  const gr = g.createLinearGradient(0, 288, 0, PANEL_H);
  gr.addColorStop(0, scene.ground); gr.addColorStop(1, scene.ground2);
  g.fillStyle = gr; g.fillRect(0, 288, PANEL_W, PANEL_H - 288);
  g.fillStyle = 'rgba(255,255,255,0.10)';
  g.fillRect(0, 288, PANEL_W, 5);
  // texture flecks, identical on both twins
  for (let i = 0; i < 240; i++) {
    const fx = rng.range(0, PANEL_W), fy = rng.range(296, PANEL_H - 4);
    g.fillStyle = rng.chance(0.5) ? 'rgba(255,255,255,0.13)' : 'rgba(0,0,0,0.13)';
    g.fillRect(fx, fy, rng.range(2, 7), 2);
  }
  for (let i = 0; i < 60; i++) {
    g.fillStyle = 'rgba(255,255,255,0.20)';
    g.fillRect(rng.range(0, PANEL_W), rng.range(0, 250), 2, 2);
  }
}

function paintPanel(g, game, origin, isTwin, t) {
  g.save();
  // gilt frame
  rr(g, origin.x - 9, origin.y - 9, PANEL_W + 18, PANEL_H + 18, 10);
  g.fillStyle = '#8a6428'; g.fill();
  rr(g, origin.x - 5, origin.y - 5, PANEL_W + 10, PANEL_H + 10, 8);
  g.fillStyle = GOLD; g.fill();
  g.beginPath(); g.rect(origin.x, origin.y, PANEL_W, PANEL_H); g.clip();
  g.translate(origin.x, origin.y);
  backdrop(g, game.scene, game.seedText);
  const crowd = isTwin ? twinCrowd(game.crowd, game.forgeries, game.eye) : game.crowd;
  for (const e of crowd) paintObject(g, e);
  // markers on found forgeries, both panels
  for (const f of game.forgeries) {
    if (!f.found) continue;
    const spot = forgerySpot(f);
    const r = objectRadius(f.item) + 7 + Math.sin(t * 3 + f.id) * 1.6;
    g.beginPath(); g.arc(spot.x, spot.y, r, 0, Math.PI * 2);
    g.strokeStyle = ROSE; g.lineWidth = 4; g.stroke();
    g.beginPath(); g.arc(spot.x, spot.y, r + 5, 0, Math.PI * 2);
    g.strokeStyle = 'rgba(255,255,255,0.85)'; g.lineWidth = 2; g.stroke();
    g.beginPath(); g.arc(spot.x + r * 0.72, spot.y - r * 0.72, 11, 0, Math.PI * 2);
    g.fillStyle = ROSE; g.fill();
    text(g, String(f.id + 1), spot.x + r * 0.72, spot.y - r * 0.72 + 0.5, 12, '#fff', 'center', 800, 'Arial, sans-serif');
  }
  // hint ring
  if (game.hintSpot) {
    const p = 1 + Math.sin(t * 6) * 0.08;
    g.beginPath(); g.arc(game.hintSpot.x, game.hintSpot.y, 58 * p, 0, Math.PI * 2);
    g.strokeStyle = '#4cc9f0'; g.lineWidth = 4; g.setLineDash([12, 8]); g.stroke(); g.setLineDash([]);
    g.beginPath(); g.arc(game.hintSpot.x, game.hintSpot.y, 40 * p, 0, Math.PI * 2);
    g.strokeStyle = 'rgba(76,201,240,0.55)'; g.lineWidth = 3; g.stroke();
  }
  // ink blots
  for (const b of game.inkBlots) {
    g.beginPath(); g.arc(b.x, b.y, 17, 0, Math.PI * 2);
    g.fillStyle = 'rgba(30,20,50,0.55)'; g.fill();
    text(g, '✕', b.x, b.y + 1, 22, '#ff8fa3', 'center', 800, 'Arial, sans-serif');
  }
  // particles live in left-panel space; mirror them on the twin
  for (const p of game.particles) {
    g.globalAlpha = Math.max(0, p.life);
    g.beginPath(); g.arc(p.x, p.y, 4, 0, Math.PI * 2);
    g.fillStyle = p.hue; g.fill();
    g.globalAlpha = 1;
  }
  g.restore();
  const label = isTwin ? 'THE TWIN — Casimir\u2019s copy' : 'THE ORIGINAL';
  rr(g, origin.x + PANEL_W / 2 - 118, origin.y + 8, 236, 26, 13);
  g.fillStyle = 'rgba(24,17,42,0.82)'; g.fill();
  g.strokeStyle = isTwin ? ROSE : GOLD; g.lineWidth = 1.6; g.stroke();
  text(g, label, origin.x + PANEL_W / 2, origin.y + 21.5, 14,
    isTwin ? '#ffb3c9' : PAPER, 'center', 800, 'Arial, sans-serif');
}

function eyeMeter(g, game, x, y) {
  text(g, 'FORGER\u2019S EYE', x, y - 13, 11, '#cbb8e8', 'left', 800, 'Arial, sans-serif');
  rr(g, x, y - 4, 150, 12, 6); g.fillStyle = '#33284a'; g.fill();
  rr(g, x, y - 4, 150 * (game.eye / 100), 12, 6);
  g.fillStyle = game.eye > 66 ? '#ff5d5d' : game.eye > 36 ? '#f2a541' : '#90e0a8'; g.fill();
  // the eye itself
  const ex = x + 172, ey = y + 2;
  g.beginPath(); g.ellipse(ex, ey, 17, 10, 0, 0, Math.PI * 2);
  g.fillStyle = '#f6f0e6'; g.fill(); g.strokeStyle = GOLD; g.lineWidth = 2; g.stroke();
  g.beginPath(); g.arc(ex + Math.sin(performance.now() / 1400) * 5, ey, 5.5, 0, Math.PI * 2);
  g.fillStyle = '#7a1f3d'; g.fill();
  text(g, String(game.eye), ex + 30, ey + 0.5, 17, PAPER, 'left', 800, 'Arial, sans-serif');
}

function hud(g, game) {
  const grad = g.createLinearGradient(0, 0, 0, 76);
  grad.addColorStop(0, '#2a2145'); grad.addColorStop(1, '#1d1730');
  g.fillStyle = grad; g.fillRect(0, 0, 1280, 76);
  g.fillStyle = GOLD; g.fillRect(0, 76, 1280, 3);
  text(g, 'SECOND SIGHT', 24, 27, 27, PAPER, 'left', 900);
  text(g, `Painting ${game.sceneIndex + 1}/12 · ${game.scene.name}`, 24, 57, 15, '#cbb8e8', 'left', 600, 'Arial, sans-serif');
  // the remaining counter, impossible to miss
  rr(g, 516, 7, 248, 63, 12); g.fillStyle = '#3d1f3a'; g.fill();
  g.strokeStyle = ROSE; g.lineWidth = 2.5; g.stroke();
  text(g, String(remaining(game)), 592, 38, 46, '#fff', 'center', 900, 'Arial, sans-serif');
  text(g, 'STILL\nHIDDEN', 672, 38, 14, ROSE, 'left', 900, 'Arial, sans-serif');
  text(g, `found ${foundCount(game)}/${game.forgeries.length}`, 640, 66, 12, '#e8c8d8', 'center', 700, 'Arial, sans-serif');
  eyeMeter(g, game, 800, 30);
  const mm = Math.floor(game.timeLeft / 60), ss = Math.floor(game.timeLeft % 60);
  text(g, `${mm}:${String(ss).padStart(2, '0')}`, 1256, 27, 30,
    game.timeLeft < 30 ? '#ff5d5d' : PAPER, 'right', 900, 'Arial, sans-serif');
  text(g, `score ${game.score.toLocaleString('en-US')}`, 1256, 57, 16, GOLD, 'right', 800, 'Arial, sans-serif');
  // time bar
  rr(g, 800, 56, 230, 9, 4); g.fillStyle = '#33284a'; g.fill();
  rr(g, 800, 56, 230 * Math.max(0, game.timeLeft / game.scene.time), 9, 4);
  g.fillStyle = game.timeLeft < 30 ? '#ff5d5d' : '#4cc9f0'; g.fill();
}

function bottomBar(g, game) {
  g.fillStyle = '#1d1730'; g.fillRect(0, 612, 1280, 108);
  g.fillStyle = GOLD; g.fillRect(0, 612, 1280, 3);
  const combo = Math.min(5, 1 + Math.floor(game.streak / 3));
  const stats = [
    ['STREAK', `${game.streak}  ×${combo}`],
    ['BEST', String(game.bestStreak)],
    ['INK', String(game.sceneInk)],
    ['LENSES', String(game.hintsLeft)],
    ['EXPOSED', `${game.totalFound}/${TOTAL_DIFFS}`],
  ];
  stats.forEach(([label, value], i) => {
    const x = 24 + i * 128;
    text(g, label, x, 636, 11, '#9a8ab8', 'left', 800, 'Arial, sans-serif');
    text(g, value, x, 662, 25, PAPER, 'left', 900, 'Arial, sans-serif');
  });
  // forgery-kind ledger: which kinds are still out there
  const kinds = FORGERY_KINDS.map(([kind, label]) => {
    const total = game.forgeries.filter((f) => f.kind === kind).length;
    const left = game.forgeries.filter((f) => f.kind === kind && !f.found).length;
    return { label, total, left };
  }).filter((k) => k.total > 0);
  text(g, 'CASIMIR\u2019S TRICKS STILL HIDDEN', 676, 632, 11, '#9a8ab8', 'left', 800, 'Arial, sans-serif');
  kinds.forEach((k, i) => {
    const x = 676 + (i % 3) * 196, y = 654 + Math.floor(i / 3) * 26;
    text(g, `${k.left > 0 ? '●' : '○'} ${k.label} ×${k.left}`, x, y, 14,
      k.left > 0 ? PAPER : '#6f6390', 'left', 700, 'Arial, sans-serif');
  });
  text(g, game.message, 24, 700, 16, '#e8dcc0', 'left', 600, 'Georgia, serif');
  text(g, 'click either picture · H lens · P pause · arrows + Enter', 1256, 700, 13, '#9a8ab8', 'right', 600, 'Arial, sans-serif');
}

function lens(g, game) {
  if (!game.lens || game.screen !== 'play') return;
  const { x, y, panel } = game.lens;
  const origin = panel === 0 ? LEFT : RIGHT;
  const px = x - origin.x, py = y - origin.y;
  if (px < 0 || py < 0 || px > PANEL_W || py > PANEL_H) return;
  g.save();
  g.beginPath(); g.arc(x, y, 62, 0, Math.PI * 2); g.clip();
  g.translate(x, y); g.scale(1.7, 1.7); g.translate(-px, -py);
  backdrop(g, game.scene, game.seedText);
  const crowd = panel === 1 ? twinCrowd(game.crowd, game.forgeries, game.eye) : game.crowd;
  for (const e of crowd) paintObject(g, e);
  g.restore();
  g.beginPath(); g.arc(x, y, 62, 0, Math.PI * 2);
  g.strokeStyle = GOLD; g.lineWidth = 4; g.stroke();
  line2(g, x + 44, y + 44, x + 74, y + 78);
}
function line2(g, x0, y0, x1, y1) {
  g.beginPath(); g.moveTo(x0, y0); g.lineTo(x1, y1);
  g.strokeStyle = '#8a6428'; g.lineWidth = 9; g.lineCap = 'round'; g.stroke();
}

function overlay(g, title, lines, foot) {
  g.fillStyle = 'rgba(16,12,28,0.78)'; g.fillRect(0, 79, 1280, 533);
  rr(g, 340, 150, 600, 380, 18); g.fillStyle = '#241c3d'; g.fill();
  g.strokeStyle = GOLD; g.lineWidth = 3; g.stroke();
  text(g, title, 640, 212, 42, PAPER, 'center', 900);
  lines.forEach((ln, i) => text(g, ln, 640, 272 + i * 34, 19, '#e8dcc0', 'center', 600, 'Arial, sans-serif'));
  text(g, foot, 640, 488, 17, GOLD, 'center', 800, 'Arial, sans-serif');
}

function titleScreen(g, game, t) {
  const grad = g.createLinearGradient(0, 0, 0, 720);
  grad.addColorStop(0, '#2a2145'); grad.addColorStop(1, '#14101d');
  g.fillStyle = grad; g.fillRect(0, 0, 1280, 720);
  text(g, 'THE GALLERY OF ALMOSTS PRESENTS', 640, 52, 16, GOLD, 'center', 800, 'Arial, sans-serif');
  text(g, 'SECOND SIGHT', 640, 112, 76, PAPER, 'center', 900);
  text(g, 'the forger learns from every mark you make', 640, 162, 24, ROSE, 'center', 700);
  text(g, `12 twin paintings · ${TOTAL_DIFFS} differences · 6 forgery kinds · 14 lenses · one Eye that fades the rest`,
    640, 198, 17, '#cbb8e8', 'center', 700, 'Arial, sans-serif');
  // twelve little framed paintings
  SCENES.forEach((scene, i) => {
    const col = i % 6, row = Math.floor(i / 6);
    const x = 70 + col * 196, y = 232 + row * 168, w = 172, h = 118;
    rr(g, x - 4, y - 4, w + 8, h + 8, 6); g.fillStyle = GOLD; g.fill();
    g.save();
    g.beginPath(); g.rect(x, y, w, h); g.clip();
    g.translate(x, y); g.scale(w / PANEL_W, h / PANEL_H);
    backdrop(g, scene, game.seedText);
    const crowd = buildCrowd(scene, makeRng(`${game.seedText}:${scene.id}`));
    for (const e of crowd) paintObject(g, e);
    g.restore();
    const grade = game.grades[i];
    const short = ['Harbor', 'Paper Market', 'Observatory', 'Greenhouse', 'Last Train', 'Bakery',
      'Lighthouse', 'Salt Caravan', 'Clocktower', 'Aquarium', 'Vineyard', 'Night Fair'][i];
    text(g, `${i + 1}. ${short}${grade ? ` [${grade}]` : ''}`,
      x + w / 2, y + h + 18, 13, grade ? GOLD : '#e8dcc0', 'center', 800, 'Arial, sans-serif');
    text(g, `${scene.diffs} hidden`, x + w / 2, y + h + 34, 11.5, '#9a8ab8', 'center', 700, 'Arial, sans-serif');
  });
  const pulse = 0.75 + Math.sin(t * 3) * 0.25;
  g.globalAlpha = pulse;
  text(g, 'CLICK OR PRESS ENTER TO INSPECT', 640, 656, 24, PAPER, 'center', 900, 'Arial, sans-serif');
  g.globalAlpha = 1;
  text(g, 'Inspector, Casimir the Twin repaints one panel of every pair. Mark each difference on either picture —',
    640, 688, 15, '#9a8ab8', 'center', 600, 'Arial, sans-serif');
  text(g, 'but every mark teaches him: his Eye rises and the forgeries still hidden fade toward the original.',
    640, 708, 15, '#9a8ab8', 'center', 600, 'Arial, sans-serif');
}

export function draw(g, game, t) {
  g.fillStyle = '#14101d'; g.fillRect(0, 0, 1280, 720);
  if (game.screen === 'title') { titleScreen(g, game, t); return; }
  hud(g, game);
  paintPanel(g, game, LEFT, false, t);
  paintPanel(g, game, RIGHT, true, t);
  bottomBar(g, game);
  lens(g, game);
  if (game.screen === 'paused') {
    overlay(g, 'PAUSED', ['Odette dims the gallery lamps.', 'Casimir waits. He is patient.'], 'P OR CLICK TO RESUME');
  } else if (game.screen === 'sceneDone') {
    const next = SCENES[game.sceneIndex + 1];
    overlay(g, `GRADE ${game.lastGrade}`, [
      `${game.scene.name}: ${foundCount(game)}/${game.forgeries.length} forgeries marked`,
      `scene score ${game.sceneScore.toLocaleString('en-US')} · ink ${game.sceneInk} · lenses used ${game.sceneHints}`,
      `campaign ${game.score.toLocaleString('en-US')} · exposed ${game.totalFound}/${TOTAL_DIFFS}`,
      `next: ${next.name} — ${next.diffs} hidden, Eye starts at ${(game.sceneIndex + 1) * 3}`,
    ], 'CLICK OR ENTER FOR THE NEXT PAINTING');
  } else if (game.screen === 'campaignDone') {
    overlay(g, 'THE TWIN EXPOSED', [
      `final score ${game.score.toLocaleString('en-US')} · exposed ${game.totalFound}/${TOTAL_DIFFS} forgeries`,
      `best streak ${game.bestStreak} · ink ${game.totalInk} · lenses left ${game.hintsLeft}`,
      `grades: ${game.grades.map((x) => x || '—').join(' ')}`,
      'Casimir bows. Somewhere, a thirteenth painting is drying.',
    ], 'CLICK OR ENTER TO WALK THE GALLERY AGAIN');
  }
}
