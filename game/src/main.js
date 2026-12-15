// SECOND SIGHT — boot, loop, and the inspector's actions.

import { newCampaign, openScene, markAt, useHint, tick, remaining } from './state.js';
import { draw } from './render.js';
import { bindInput, panelAt } from './input.js';
import { stageShot } from './shots.js';
import { sfx } from './audio.js';
import { SCENES } from './scenes.js';

const canvas = document.getElementById('stage');
const g = canvas.getContext('2d');
const params = new URLSearchParams(location.search);
const game = newCampaign(params.get('seed') || 'ALMOSTS-7');
openScene(game, 0);
game.screen = 'title';
if (params.get('shot')) stageShot(game, params.get('shot'));

function advance() {
  if (game.screen === 'title') { openScene(game, 0); return; }
  if (game.screen === 'sceneDone') { openScene(game, game.sceneIndex + 1); return; }
  if (game.screen === 'campaignDone') {
    const fresh = newCampaign(game.seedText + '·' + Math.floor(Math.random() * 9999));
    Object.assign(game, fresh);
    openScene(game, 0);
  }
}

const actions = {
  click(x, y) {
    if (game.screen !== 'play') {
      if (game.screen === 'paused') { game.screen = 'play'; return; }
      advance();
      return;
    }
    const hit = panelAt(x, y);
    if (!hit) return;
    const before = remaining(game);
    const result = markAt(game, hit.px, hit.py, performance.now());
    if (result === 'found') {
      sfx.found(game.streak);
      if (before === 1) sfx.fanfare();
    } else if (result === 'ink') sfx.ink();
  },
  hint() {
    if (game.screen === 'play' && useHint(game, performance.now())) sfx.hint();
  },
  pause() {
    if (game.screen === 'play') game.screen = 'paused';
    else if (game.screen === 'paused') game.screen = 'play';
  },
  confirm() {
    if (game.screen !== 'play') { actions.click(0, 0); return; }
    const o = game.cursor.panel === 0 ? { x: 24, y: 96 } : { x: 660, y: 96 };
    actions.click(o.x + game.cursor.x, o.y + game.cursor.y);
  },
};
bindInput(canvas, game, actions);

let last = performance.now();
function frame(now) {
  const dt = Math.min(0.05, (now - last) / 1000);
  last = now;
  const wasPlaying = game.screen === 'play';
  tick(game, dt, now);
  if (wasPlaying && game.screen !== 'play' && remaining(game) > 0) sfx.bell();
  draw(g, game, now / 1000);
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);

// A handle for the maker's own play-tests.
window.__secondSight = { game, openScene, SCENES };
