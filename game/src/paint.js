// Painting one object of a twin picture. Every kind is drawn from shapes
// in a 44-unit box centred on the object, so a forgery that recolours,
// moves, resizes or mirrors it reads at a glance.

import { makeRng } from './rng.js';

const INK = 'rgba(38,28,48,0.55)';

function shade(hex, f) {
  const n = parseInt(hex.slice(1), 16);
  const r = Math.min(255, Math.max(0, Math.round(((n >> 16) & 255) * f)));
  const g = Math.min(255, Math.max(0, Math.round(((n >> 8) & 255) * f)));
  const b = Math.min(255, Math.max(0, Math.round((n & 255) * f)));
  return `rgb(${r},${g},${b})`;
}

export function blendHex(a, b, t) {
  const na = parseInt(a.slice(1), 16), nb = parseInt(b.slice(1), 16);
  const mix = (sh) => Math.round(((na >> sh) & 255) * (1 - t) + ((nb >> sh) & 255) * t);
  return `rgb(${mix(16)},${mix(8)},${mix(0)})`;
}

function poly(g, pts, fill) {
  g.beginPath();
  g.moveTo(pts[0][0], pts[0][1]);
  for (let i = 1; i < pts.length; i++) g.lineTo(pts[i][0], pts[i][1]);
  g.closePath();
  g.fillStyle = fill; g.fill();
  g.strokeStyle = INK; g.lineWidth = 1.4; g.stroke();
}
function circ(g, x, y, r, fill) {
  g.beginPath(); g.arc(x, y, r, 0, Math.PI * 2);
  g.fillStyle = fill; g.fill();
  g.strokeStyle = INK; g.lineWidth = 1.3; g.stroke();
}
function rect(g, x, y, w, h, fill) {
  g.fillStyle = fill; g.fillRect(x, y, w, h);
  g.strokeStyle = INK; g.lineWidth = 1.3; g.strokeRect(x, y, w, h);
}
function line(g, x0, y0, x1, y1, col, w = 2) {
  g.beginPath(); g.moveTo(x0, y0); g.lineTo(x1, y1);
  g.strokeStyle = col; g.lineWidth = w; g.lineCap = 'round'; g.stroke();
}

const PAINTERS = {
  house(g, e) {
    rect(g, -17, -4, 34, 24, e.color);
    poly(g, [[-21, -4], [0, -22], [21, -4]], shade(e.color2, 0.85));
    rect(g, -5, 6, 10, 14, shade(e.color, 0.62));
    rect(g, -14, 2, 8, 8, '#ffe9a8'); rect(g, 7, 2, 8, 8, '#ffe9a8');
    line(g, -10, 2, -10, 10, INK, 1); line(g, 11, 2, 11, 10, INK, 1);
    rect(g, 10, -20, 6, 10, shade(e.color2, 0.7));
  },
  tower(g, e) {
    poly(g, [[-13, 22], [-9, -26], [9, -26], [13, 22]], e.color);
    poly(g, [[-13, -8], [13, -8], [11, 2], [-11, 2]], e.color2);
    poly(g, [[-11, 10], [11, 10], [12, 19], [-12, 19]], e.color2);
    rect(g, -12, -34, 24, 9, shade(e.color, 0.75));
    circ(g, 0, -30, 4.5, '#fff3b0');
    rect(g, -4, 12, 8, 10, shade(e.color, 0.6));
  },
  tree(g, e) {
    rect(g, -3, 2, 6, 20, '#7a5230');
    circ(g, 0, -12, 15, e.color); circ(g, -12, -3, 10, shade(e.color, 0.88));
    circ(g, 12, -3, 10, shade(e.color, 1.1));
    const r = makeRng(e.seed);
    for (let i = 0; i < 6; i++) circ(g, r.range(-13, 13), r.range(-22, 2), 2.4, e.color2);
  },
  pine(g, e) {
    rect(g, -3, 10, 6, 12, '#6b4423');
    poly(g, [[-16, 12], [0, -10], [16, 12]], e.color);
    poly(g, [[-12, -2], [0, -24], [12, -2]], shade(e.color, 1.12));
  },
  lamp(g, e) {
    line(g, 0, 22, 0, -14, '#3d3550', 3.4);
    line(g, -8, 22, 8, 22, '#3d3550', 3);
    const glow = g.createRadialGradient(0, -19, 2, 0, -19, 20);
    glow.addColorStop(0, 'rgba(255,230,150,0.75)');
    glow.addColorStop(1, 'rgba(255,230,150,0)');
    g.fillStyle = glow; g.beginPath(); g.arc(0, -19, 20, 0, Math.PI * 2); g.fill();
    poly(g, [[-7, -12], [7, -12], [4, -27], [-4, -27]], e.color);
    circ(g, 0, -19, 4, '#fff3b0');
  },
  boat(g, e) {
    poly(g, [[-24, 8], [24, 8], [16, 20], [-15, 20]], e.color);
    line(g, 0, 8, 0, -26, '#5b4636', 3);
    poly(g, [[2, -26], [2, 4], [19, 4]], e.color2);
    poly(g, [[-2, -20], [-2, 4], [-15, 4]], shade(e.color2, 0.85));
    poly(g, [[0, -26], [10, -22], [0, -18]], '#e4572e');
    circ(g, -10, 13, 3, '#f6f0e6'); circ(g, 2, 13, 3, '#f6f0e6'); circ(g, 13, 13, 3, '#f6f0e6');
  },
  cloud(g, e) {
    g.fillStyle = blendHex(e.color, '#ffffff', 0.68);
    for (const [x, y, r] of [[-14, 2, 10], [0, -4, 14], [15, 2, 10], [0, 5, 12]]) {
      g.beginPath(); g.arc(x, y, r, 0, Math.PI * 2); g.fill();
    }
    g.strokeStyle = INK; g.lineWidth = 1.2;
    g.beginPath(); g.arc(0, -4, 14, Math.PI * 1.05, Math.PI * 1.95); g.stroke();
  },
  star(g, e) {
    const pts = [];
    for (let i = 0; i < 10; i++) {
      const a = -Math.PI / 2 + (i * Math.PI) / 5;
      const r = i % 2 ? 5 : 12;
      pts.push([Math.cos(a) * r, Math.sin(a) * r]);
    }
    poly(g, pts, e.color);
  },
  bird(g, e) {
    g.beginPath(); g.ellipse(0, 2, 13, 8, 0, 0, Math.PI * 2);
    g.fillStyle = e.color; g.fill(); g.strokeStyle = INK; g.stroke();
    circ(g, 11, -4, 6, shade(e.color, 1.08));
    poly(g, [[16, -5], [24, -3], [16, -1]], '#f2a541');
    circ(g, 12.5, -5.5, 1.6, '#241c30');
    poly(g, [[-11, 0], [-22, -6], [-19, 6]], e.color2);
    g.beginPath(); g.ellipse(-2, 1, 8, 5, -0.4, 0, Math.PI * 2);
    g.fillStyle = shade(e.color, 0.82); g.fill();
  },
  balloon(g, e) {
    g.beginPath(); g.ellipse(0, -8, 14, 17, 0, 0, Math.PI * 2);
    g.fillStyle = e.color; g.fill(); g.strokeStyle = INK; g.stroke();
    g.beginPath(); g.ellipse(0, -8, 6, 17, 0, 0, Math.PI * 2);
    g.fillStyle = e.color2; g.fill();
    line(g, -8, 6, -5, 16, INK, 1.2); line(g, 8, 6, 5, 16, INK, 1.2);
    rect(g, -6, 16, 12, 8, '#8a5a3b');
  },
  flag(g, e) {
    line(g, -8, 22, -8, -24, '#4a3f35', 3);
    poly(g, [[-8, -24], [16, -18], [-8, -11]], e.color);
    circ(g, -8, -25, 3, e.color2);
  },
  barrel(g, e) {
    g.beginPath(); g.ellipse(0, 0, 13, 17, 0, 0, Math.PI * 2);
    g.fillStyle = e.color; g.fill(); g.strokeStyle = INK; g.stroke();
    line(g, -12.4, -8, 12.4, -8, shade(e.color, 0.6), 3);
    line(g, -12.4, 8, 12.4, 8, shade(e.color, 0.6), 3);
    line(g, -5, -16, -5, 16, 'rgba(0,0,0,0.18)', 2);
    line(g, 5, -16, 5, 16, 'rgba(0,0,0,0.18)', 2);
  },
  crate(g, e) {
    rect(g, -15, -13, 30, 27, e.color);
    line(g, -15, -13, 15, 14, shade(e.color, 0.65), 3);
    line(g, 15, -13, -15, 14, shade(e.color, 0.65), 3);
    rect(g, -15, -13, 30, 6, e.color2);
  },
  flower(g, e) {
    line(g, 0, 18, 0, -2, '#3f7a3a', 3);
    poly(g, [[0, 10], [-11, 4], [0, 2]], '#4d9a47');
    for (let i = 0; i < 6; i++) {
      const a = (i * Math.PI) / 3;
      circ(g, Math.cos(a) * 8, -9 + Math.sin(a) * 8, 6, e.color);
    }
    circ(g, 0, -9, 5, e.color2);
  },
  person(g, e) {
    circ(g, 0, -17, 7, '#f2c49b');
    poly(g, [[-9, -19], [9, -19], [5, -26], [-5, -26]], e.color2);
    poly(g, [[-8, 16], [-5, -10], [5, -10], [8, 16]], e.color);
    line(g, -5, -6, -14, 6, shade(e.color, 0.85), 4.5);
    line(g, 5, -6, 14, 4, shade(e.color, 0.85), 4.5);
    line(g, -4, 16, -5, 24, '#3d3550', 4.5);
    line(g, 4, 16, 6, 24, '#3d3550', 4.5);
  },
  cat(g, e) {
    g.beginPath(); g.ellipse(0, 8, 14, 9, 0, 0, Math.PI * 2);
    g.fillStyle = e.color; g.fill(); g.strokeStyle = INK; g.stroke();
    circ(g, 12, -2, 8, e.color);
    poly(g, [[6, -8], [8, -17], [12, -9]], e.color);
    poly(g, [[13, -9], [18, -16], [19, -7]], e.color);
    circ(g, 10, -3, 1.5, '#241c30'); circ(g, 15, -3, 1.5, '#241c30');
    g.beginPath(); g.moveTo(-13, 6); g.quadraticCurveTo(-24, -4, -18, -14);
    g.strokeStyle = shade(e.color, 0.85); g.lineWidth = 4.5; g.stroke();
    line(g, -6, 15, -6, 20, shade(e.color, 0.8), 4);
    line(g, 7, 15, 7, 20, shade(e.color, 0.8), 4);
  },
  sign(g, e) {
    line(g, 0, 22, 0, -8, '#5b4636', 4);
    rect(g, -19, -24, 38, 17, e.color);
    const r = makeRng(e.seed);
    for (let i = 0; i < 3; i++) line(g, -13, -19 + i * 5, r.range(2, 13), -19 + i * 5, shade(e.color, 0.45), 2.4);
    circ(g, -15, -20.5, 1.8, e.color2); circ(g, 15, -20.5, 1.8, e.color2);
  },
  clock(g, e) {
    circ(g, 0, 0, 17, '#f6f0e6');
    g.beginPath(); g.arc(0, 0, 17, 0, Math.PI * 2);
    g.strokeStyle = e.color; g.lineWidth = 4.5; g.stroke();
    const r = makeRng(e.seed);
    const a1 = r.range(0, Math.PI * 2), a2 = r.range(0, Math.PI * 2);
    line(g, 0, 0, Math.cos(a1) * 9, Math.sin(a1) * 9, '#2b2340', 3.4);
    line(g, 0, 0, Math.cos(a2) * 13, Math.sin(a2) * 13, e.color2, 2.4);
    circ(g, 0, 0, 2.6, '#2b2340');
    for (let i = 0; i < 4; i++) {
      const a = (i * Math.PI) / 2;
      circ(g, Math.cos(a) * 13.5, Math.sin(a) * 13.5, 1.7, e.color);
    }
  },
  umbrella(g, e) {
    g.beginPath(); g.arc(0, 2, 21, Math.PI, 0); g.closePath();
    g.fillStyle = e.color; g.fill(); g.strokeStyle = INK; g.stroke();
    for (const dx of [-14, -7, 0, 7, 14]) line(g, 0, -19, dx * 1.45, 2, shade(e.color, 0.75), 1.6);
    line(g, 0, -19, 0, 18, '#4a3f35', 3);
    g.beginPath(); g.arc(4, 18, 4.5, 0, Math.PI); g.strokeStyle = '#4a3f35'; g.lineWidth = 3; g.stroke();
    circ(g, 0, -21, 3, e.color2);
  },
  stall(g, e) {
    rect(g, -22, -2, 44, 24, shade(e.color, 0.8));
    for (let i = 0; i < 5; i++) {
      poly(g, [[-26 + i * 10.4, -6], [-20.8 + i * 10.4, -22], [-15.6 + i * 10.4, -6]],
        i % 2 ? '#f6f0e6' : e.color);
    }
    line(g, -22, -6, -22, 22, '#5b4636', 3.4); line(g, 22, -6, 22, 22, '#5b4636', 3.4);
    const r = makeRng(e.seed);
    for (let i = 0; i < 7; i++) circ(g, -17 + i * 5.6, 6 + (i % 2) * 6, 3.6, r.pick([e.color2, '#f2a541', '#7fb069']));
    rect(g, -22, 14, 44, 4, shade(e.color, 0.6));
  },
  tent(g, e) {
    poly(g, [[-26, 20], [0, -24], [26, 20]], e.color);
    poly(g, [[-9, 20], [0, -6], [9, 20]], shade(e.color, 0.55));
    poly(g, [[0, -24], [13, -19], [0, -14]], e.color2);
    line(g, -26, 20, 26, 20, shade(e.color, 0.7), 3);
  },
  cactus(g, e) {
    g.fillStyle = e.color; g.strokeStyle = INK;
    const arm = (x, y, w, h) => { g.beginPath(); g.roundRect(x, y, w, h, w / 2); g.fill(); g.stroke(); };
    arm(-6, -26, 12, 48);
    arm(-19, -12, 8, 20); arm(11, -18, 8, 24);
    circ(g, 0, -28, 5, e.color2);
    for (const y of [-16, -4, 8]) { circ(g, -2, y, 1.4, shade(e.color, 0.6)); circ(g, 3, y + 5, 1.4, shade(e.color, 0.6)); }
  },
  mushroom(g, e) {
    poly(g, [[-6, 20], [-4, -2], [4, -2], [6, 20]], '#f2e6d0');
    g.beginPath(); g.arc(0, -2, 19, Math.PI, 0); g.closePath();
    g.fillStyle = e.color; g.fill(); g.strokeStyle = INK; g.stroke();
    circ(g, -9, -11, 3.6, '#f6f0e6'); circ(g, 4, -16, 4.4, '#f6f0e6'); circ(g, 11, -8, 3, '#f6f0e6');
  },
  butterfly(g, e) {
    g.beginPath(); g.ellipse(-10, -6, 11, 7, -0.6, 0, Math.PI * 2);
    g.fillStyle = e.color; g.fill(); g.strokeStyle = INK; g.stroke();
    g.beginPath(); g.ellipse(10, -6, 11, 7, 0.6, 0, Math.PI * 2);
    g.fillStyle = e.color; g.fill(); g.stroke();
    g.beginPath(); g.ellipse(-8, 6, 8, 5.5, 0.5, 0, Math.PI * 2);
    g.fillStyle = e.color2; g.fill(); g.stroke();
    g.beginPath(); g.ellipse(8, 6, 8, 5.5, -0.5, 0, Math.PI * 2);
    g.fillStyle = e.color2; g.fill(); g.stroke();
    g.beginPath(); g.ellipse(0, 0, 3, 11, 0, 0, Math.PI * 2);
    g.fillStyle = '#33284a'; g.fill();
    line(g, 0, -10, -7, -19, '#33284a', 1.8); line(g, 0, -10, 7, -19, '#33284a', 1.8);
  },
  telescope(g, e) {
    line(g, -4, 22, 2, 2, '#4a3f35', 3.4); line(g, 12, 22, 3, 2, '#4a3f35', 3.4);
    line(g, 3, 2, 3, 22, '#4a3f35', 3);
    g.save(); g.translate(0, -6); g.rotate(-0.62);
    rect(g, -22, -6, 40, 12, e.color);
    rect(g, 12, -8, 10, 16, e.color2);
    rect(g, -27, -4, 6, 8, shade(e.color, 0.65));
    g.restore();
  },
  train(g, e) {
    rect(g, -38, -14, 62, 26, e.color);
    rect(g, 24, -24, 18, 36, shade(e.color, 0.82));
    rect(g, 28, -20, 11, 11, '#ffe9a8');
    for (let i = 0; i < 4; i++) rect(g, -33 + i * 15, -9, 10, 10, '#ffe9a8');
    rect(g, -34, -24, 9, 11, shade(e.color2, 0.8));
    circ(g, -28, 17, 7, '#33284a'); circ(g, -6, 17, 7, '#33284a');
    circ(g, 18, 17, 7, '#33284a'); circ(g, 34, 17, 6, '#33284a');
    circ(g, -28, 17, 2.6, e.color2); circ(g, 18, 17, 2.6, e.color2);
    poly(g, [[42, 12], [52, 20], [42, 20]], e.color2);
  },
  fish(g, e) {
    g.beginPath(); g.ellipse(0, 0, 19, 10, 0, 0, Math.PI * 2);
    g.fillStyle = e.color; g.fill(); g.strokeStyle = INK; g.stroke();
    poly(g, [[-17, 0], [-29, -11], [-29, 11]], e.color2);
    poly(g, [[-2, -8], [6, -17], [10, -7]], e.color2);
    circ(g, 11, -2, 2.6, '#1d1730');
    g.beginPath(); g.arc(5, 0, 7, -1.1, 1.1); g.strokeStyle = shade(e.color, 0.65); g.lineWidth = 2.2; g.stroke();
    line(g, -6, -7, -6, 7, shade(e.color, 0.8), 3);
  },
  shell(g, e) {
    g.beginPath(); g.arc(0, 8, 17, Math.PI, 0); g.closePath();
    g.fillStyle = e.color; g.fill(); g.strokeStyle = INK; g.stroke();
    for (let i = -3; i <= 3; i++) line(g, 0, 8, i * 5.2, 8 - Math.sqrt(289 - (i * 5.2) ** 2), shade(e.color, 0.7), 1.8);
    circ(g, 0, 9, 4, e.color2);
  },
  starfish(g, e) {
    const pts = [];
    for (let i = 0; i < 10; i++) {
      const a = -Math.PI / 2 + (i * Math.PI) / 5;
      const r = i % 2 ? 8 : 18;
      pts.push([Math.cos(a) * r, Math.sin(a) * r]);
    }
    poly(g, pts, e.color);
    circ(g, 0, 0, 3.4, e.color2);
    for (let i = 0; i < 5; i++) {
      const a = -Math.PI / 2 + (i * 2 * Math.PI) / 5;
      circ(g, Math.cos(a) * 10, Math.sin(a) * 10, 2, shade(e.color, 0.75));
    }
  },
  plant(g, e) {
    for (let i = -2; i <= 2; i++) {
      g.beginPath(); g.moveTo(i * 4, 22);
      g.quadraticCurveTo(i * 9, 0, i * 7 + (i % 2 ? 5 : -5), -22 - Math.abs(i) * -3);
      g.strokeStyle = i % 2 ? shade(e.color, 0.85) : e.color;
      g.lineWidth = 4.6; g.lineCap = 'round'; g.stroke();
    }
    circ(g, -12, -16, 3.4, e.color2); circ(g, 13, -20, 3.4, e.color2);
  },
  bubble(g, e) {
    g.beginPath(); g.arc(0, 0, 10, 0, Math.PI * 2);
    g.fillStyle = 'rgba(220,245,255,0.28)'; g.fill();
    g.strokeStyle = 'rgba(240,252,255,0.85)'; g.lineWidth = 1.8; g.stroke();
    g.beginPath(); g.arc(-3.5, -3.5, 3.4, Math.PI * 0.9, Math.PI * 1.7);
    g.strokeStyle = '#ffffff'; g.lineWidth = 2.2; g.stroke();
  },
  vine(g, e) {
    line(g, -18, 22, -18, -14, '#5b4636', 3.4); line(g, 18, 22, 18, -14, '#5b4636', 3.4);
    line(g, -20, -12, 20, -12, '#5b4636', 2.6);
    const r = makeRng(e.seed);
    for (let i = 0; i < 9; i++) circ(g, r.range(-18, 18), r.range(-16, 4), r.range(6, 10), i % 2 ? e.color : shade(e.color, 1.14));
    for (let i = 0; i < 4; i++) {
      const x = -13 + i * 9;
      circ(g, x, 10, 3.6, e.color2); circ(g, x + 4, 14, 3.6, e.color2); circ(g, x + 2, 18, 3.6, shade(e.color2, 0.85));
    }
  },
  kite(g, e) {
    poly(g, [[0, -22], [15, -4], [0, 18], [-15, -4]], e.color);
    poly(g, [[0, -22], [15, -4], [0, -4]], e.color2);
    line(g, -15, -4, 15, -4, shade(e.color, 0.7), 1.8);
    g.beginPath(); g.moveTo(0, 18); g.quadraticCurveTo(10, 28, 2, 36);
    g.strokeStyle = INK; g.lineWidth = 1.6; g.stroke();
    poly(g, [[4, 26], [12, 29], [5, 32]], e.color2);
  },
  wheel(g, e) {
    g.beginPath(); g.arc(0, -6, 34, 0, Math.PI * 2);
    g.strokeStyle = e.color; g.lineWidth = 4; g.stroke();
    for (let i = 0; i < 8; i++) {
      const a = (i * Math.PI) / 4;
      const x = Math.cos(a) * 34, y = -6 + Math.sin(a) * 34;
      line(g, 0, -6, x, y, shade(e.color, 0.8), 2.2);
      circ(g, x, y + 5, 6, i % 2 ? e.color2 : '#ffd166');
    }
    circ(g, 0, -6, 6, e.color2);
    line(g, -18, 36, 0, -6, '#4a3f5e', 4); line(g, 18, 36, 0, -6, '#4a3f5e', 4);
  },
};

export function paintObject(g, e) {
  const fn = PAINTERS[e.kind] || PAINTERS.star;
  g.save();
  g.translate(e.x, e.y);
  g.scale(e.s * e.flip, e.s);
  fn(g, e);
  g.restore();
}

// Radius a click may land in and still count as marking this object.
export function objectRadius(e) {
  const big = { train: 52, wheel: 44, stall: 30, boat: 28, tent: 28, tower: 30 };
  return Math.max(24, (big[e.kind] || 21) * e.s);
}
