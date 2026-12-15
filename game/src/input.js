// Mouse marks, a magnifier lens, and a keyboard inspector's cursor.

import { LEFT, RIGHT } from './render.js';
import { PANEL_W, PANEL_H } from './scenes.js';

export function panelAt(x, y) {
  for (const [panel, o] of [[0, LEFT], [1, RIGHT]]) {
    if (x >= o.x && x <= o.x + PANEL_W && y >= o.y && y <= o.y + PANEL_H) {
      return { panel, px: x - o.x, py: y - o.y };
    }
  }
  return null;
}

export function bindInput(canvas, game, actions) {
  const toStage = (ev) => {
    const r = canvas.getBoundingClientRect();
    return {
      x: ((ev.clientX - r.left) / r.width) * 1280,
      y: ((ev.clientY - r.top) / r.height) * 720,
    };
  };
  canvas.addEventListener('mousemove', (ev) => {
    const { x, y } = toStage(ev);
    const hit = panelAt(x, y);
    game.lens = hit ? { x, y, panel: hit.panel } : null;
    if (hit) game.cursor = { x: hit.px, y: hit.py, panel: hit.panel };
  });
  canvas.addEventListener('mouseleave', () => { game.lens = null; });
  canvas.addEventListener('click', (ev) => {
    const { x, y } = toStage(ev);
    actions.click(x, y);
  });
  window.addEventListener('keydown', (ev) => {
    const k = ev.key.toLowerCase();
    if (k === 'h') actions.hint();
    else if (k === 'p' || k === 'escape') actions.pause();
    else if (k === 'enter' || k === ' ') { ev.preventDefault(); actions.confirm(); }
    else if (k.startsWith('arrow')) {
      ev.preventDefault();
      const step = ev.shiftKey ? 42 : 14;
      if (k === 'arrowleft') game.cursor.x -= step;
      if (k === 'arrowright') game.cursor.x += step;
      if (k === 'arrowup') game.cursor.y -= step;
      if (k === 'arrowdown') game.cursor.y += step;
      game.cursor.x = Math.max(0, Math.min(PANEL_W, game.cursor.x));
      game.cursor.y = Math.max(0, Math.min(PANEL_H, game.cursor.y));
      const o = game.cursor.panel === 0 ? LEFT : RIGHT;
      game.lens = { x: o.x + game.cursor.x, y: o.y + game.cursor.y, panel: game.cursor.panel };
    } else if (k === 'tab') {
      ev.preventDefault();
      game.cursor.panel = 1 - game.cursor.panel;
    }
  });
}
