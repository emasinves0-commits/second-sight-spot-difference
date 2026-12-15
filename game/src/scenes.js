// The twelve twin paintings of the Gallery of Almosts. Each scene is a
// seeded crowd of named objects; Casimir the Twin repaints one panel with
// a handful of forgeries hidden inside the crowd.

export const PANEL_W = 596;
export const PANEL_H = 500;

const PALETTES = {
  harbor:   ['#e4572e', '#f2a541', '#2e86ab', '#f6f0e6', '#7fb069', '#bc4b51'],
  market:   ['#d1495b', '#eda83a', '#30638e', '#f4e9d8', '#7a9e43', '#8e5ea2'],
  observatory: ['#ffd166', '#ef476f', '#8ecae6', '#f1fa8c', '#cdb4db', '#90e0a8'],
  greenhouse: ['#2d936c', '#f2c14e', '#e4572e', '#f6f0e6', '#4d96ff', '#bc4b51'],
  station:  ['#c1666b', '#e4b363', '#4281a4', '#efe6dd', '#6a8e5f', '#7d5ba6'],
  bakery:   ['#e07a5f', '#f2cc8f', '#81b29a', '#f4f1de', '#bc4b51', '#5e8b7e'],
  lighthouse: ['#e63946', '#f4a261', '#2a9d8f', '#f6f0e6', '#e9c46a', '#457b9d'],
  caravan:  ['#d97742', '#e9c46a', '#9b5de5', '#f6f0e6', '#2a9d8f', '#bc4b51'],
  clocktower: ['#b56576', '#e8b04b', '#355070', '#f2e9e4', '#6d8ea0', '#eaac8b'],
  aquarium: ['#ff8fa3', '#ffd166', '#06d6a0', '#f6f0e6', '#4cc9f0', '#f72585'],
  vineyard: ['#7f4f24', '#dda15e', '#606c38', '#fefae0', '#bc4749', '#386641'],
  nightfair: ['#ff5d8f', '#ffd166', '#4cc9f0', '#f6f0e6', '#90e0a8', '#c77dff'],
};

// zone: [x0, x1, y0, y1] inside the panel; count: [min, max]; size: [min, max]
export const SCENES = [
  { id: 'harbor', name: 'Harbor at First Bell', painter: 'Odette Lume', diffs: 7, time: 150,
    sky: ['#f7c873', '#fde8c8'], far: '#8fb8c9', ground: '#2e6f8e', ground2: '#245a75', night: false,
    pools: [ ['boat', 5, 7, 0.9, 1.5, 40, 556, 300, 410], ['house', 6, 8, 0.8, 1.3, 30, 566, 205, 275],
             ['lamp', 4, 6, 0.8, 1.1, 30, 566, 255, 330], ['bird', 6, 9, 0.6, 1.0, 40, 556, 45, 150],
             ['cloud', 4, 6, 0.9, 1.6, 50, 546, 35, 110], ['barrel', 5, 8, 0.7, 1.1, 30, 566, 415, 470],
             ['flag', 4, 6, 0.7, 1.0, 40, 556, 150, 240], ['cat', 2, 3, 0.8, 1.1, 40, 556, 420, 465] ] },
  { id: 'market', name: 'Market of Paper Suns', painter: 'Bram Kett', diffs: 8, time: 160,
    sky: ['#8ecae6', '#eaf6fb'], far: '#b7a6c9', ground: '#c9a876', ground2: '#b08d5a', night: false,
    pools: [ ['stall', 5, 7, 1.0, 1.5, 50, 546, 250, 350], ['person', 7, 10, 0.8, 1.2, 30, 566, 360, 455],
             ['umbrella', 5, 7, 0.8, 1.2, 40, 556, 300, 410], ['crate', 6, 9, 0.7, 1.1, 30, 566, 420, 475],
             ['kite', 4, 6, 0.7, 1.1, 50, 546, 45, 140], ['lamp', 4, 5, 0.8, 1.1, 30, 566, 230, 320],
             ['bird', 5, 7, 0.6, 0.9, 40, 556, 50, 140], ['flower', 6, 9, 0.6, 1.0, 30, 566, 430, 480] ] },
  { id: 'observatory', name: 'The Observatory Roof', painter: 'Odette Lume', diffs: 9, time: 170,
    sky: ['#1b2350', '#3a4a8a'], far: '#2c3566', ground: '#232946', ground2: '#1a1f38', night: true,
    pools: [ ['star', 14, 20, 0.5, 1.1, 25, 571, 30, 230], ['tower', 3, 4, 1.1, 1.6, 60, 536, 230, 330],
             ['telescope', 3, 4, 0.9, 1.3, 50, 546, 330, 420], ['lamp', 5, 7, 0.8, 1.1, 30, 566, 360, 450],
             ['cat', 2, 4, 0.8, 1.1, 40, 556, 425, 470], ['flag', 4, 6, 0.7, 1.0, 40, 556, 190, 290],
             ['cloud', 3, 5, 0.9, 1.4, 50, 546, 60, 150], ['person', 3, 5, 0.8, 1.1, 40, 556, 380, 460] ] },
  { id: 'greenhouse', name: 'Greenhouse of Second Springs', painter: 'Mira Solace', diffs: 10, time: 180,
    sky: ['#bfe3c0', '#eef7e4'], far: '#7fb069', ground: '#5a7d4f', ground2: '#47663e', night: false,
    pools: [ ['tree', 6, 8, 1.0, 1.6, 40, 556, 210, 330], ['flower', 12, 16, 0.6, 1.1, 25, 571, 380, 480],
             ['mushroom', 5, 8, 0.7, 1.2, 30, 566, 400, 475], ['bird', 5, 7, 0.6, 1.0, 40, 556, 60, 170],
             ['butterfly', 6, 9, 0.6, 1.0, 40, 556, 150, 320], ['lamp', 3, 5, 0.8, 1.1, 30, 566, 300, 410],
             ['cat', 2, 3, 0.8, 1.1, 40, 556, 420, 470], ['cloud', 3, 5, 0.9, 1.4, 50, 546, 35, 100] ] },
  { id: 'station', name: 'Last Train to Veyra', painter: 'Bram Kett', diffs: 11, time: 190,
    sky: ['#e8a87c', '#f7e3c3'], far: '#9a7b9f', ground: '#6b5b73', ground2: '#55465e', night: false,
    pools: [ ['train', 2, 3, 1.3, 1.8, 110, 486, 300, 370], ['person', 8, 11, 0.8, 1.2, 30, 566, 385, 465],
             ['lamp', 5, 7, 0.9, 1.2, 30, 566, 250, 350], ['crate', 6, 8, 0.7, 1.1, 30, 566, 425, 478],
             ['sign', 4, 6, 0.8, 1.1, 40, 556, 210, 300], ['clock', 2, 3, 0.9, 1.2, 60, 536, 120, 210],
             ['bird', 5, 7, 0.6, 0.9, 40, 556, 45, 130], ['flag', 4, 5, 0.7, 1.0, 40, 556, 160, 250] ] },
  { id: 'bakery', name: 'Bakery Window, Sunday', painter: 'Mira Solace', diffs: 12, time: 200,
    sky: ['#f6d8b0', '#fdf0dc'], far: '#c98a6b', ground: '#a9714b', ground2: '#8a5a3b', night: false,
    pools: [ ['house', 5, 7, 0.9, 1.4, 40, 556, 200, 300], ['stall', 3, 5, 1.0, 1.4, 60, 536, 320, 410],
             ['person', 6, 9, 0.8, 1.2, 30, 566, 380, 460], ['lamp', 4, 6, 0.8, 1.1, 30, 566, 270, 360],
             ['cat', 3, 4, 0.8, 1.1, 40, 556, 425, 470], ['flower', 7, 10, 0.6, 1.0, 30, 566, 430, 482],
             ['sign', 4, 6, 0.8, 1.1, 40, 556, 230, 320], ['bird', 4, 6, 0.6, 0.9, 40, 556, 50, 140] ] },
  { id: 'lighthouse', name: 'The Lighthouse Keeper\u2019s Cat', painter: 'Odette Lume', diffs: 12, time: 200,
    sky: ['#f2a65a', '#fde2c0'], far: '#7d9bb3', ground: '#2f6690', ground2: '#24506f', night: false,
    pools: [ ['tower', 1, 1, 1.7, 1.9, 90, 150, 240, 300], ['boat', 5, 7, 0.9, 1.4, 220, 556, 320, 420],
             ['house', 4, 6, 0.8, 1.2, 240, 556, 235, 300], ['bird', 7, 10, 0.6, 1.0, 40, 556, 45, 160],
             ['cloud', 4, 6, 0.9, 1.5, 50, 546, 35, 110], ['barrel', 5, 7, 0.7, 1.1, 30, 566, 430, 478],
             ['lamp', 4, 6, 0.8, 1.1, 200, 566, 290, 380], ['cat', 2, 3, 0.8, 1.1, 40, 556, 430, 472] ] },
  { id: 'caravan', name: 'Caravan of the Salt Road', painter: 'Yusuf Anka', diffs: 13, time: 210,
    sky: ['#f4b860', '#fdebc8'], far: '#d99a5c', ground: '#e0aa6e', ground2: '#c78d4e', night: false,
    pools: [ ['tent', 5, 7, 1.0, 1.5, 50, 546, 270, 380], ['cactus', 6, 9, 0.8, 1.4, 30, 566, 300, 440],
             ['person', 6, 9, 0.8, 1.2, 30, 566, 380, 460], ['flag', 5, 7, 0.7, 1.1, 40, 556, 200, 320],
             ['barrel', 6, 8, 0.7, 1.1, 30, 566, 425, 478], ['bird', 5, 7, 0.6, 0.9, 40, 556, 50, 150],
             ['cloud', 3, 5, 0.9, 1.4, 50, 546, 35, 105], ['lamp', 4, 6, 0.8, 1.1, 40, 556, 330, 440] ] },
  { id: 'clocktower', name: 'Clocktower Square, Noon', painter: 'Bram Kett', diffs: 14, time: 220,
    sky: ['#a8c5e0', '#e8f1f8'], far: '#8a7ca8', ground: '#9c8b7a', ground2: '#7f6f5f', night: false,
    pools: [ ['tower', 1, 2, 1.5, 1.8, 250, 346, 210, 280], ['clock', 3, 4, 0.9, 1.3, 50, 546, 110, 220],
             ['house', 6, 8, 0.8, 1.3, 30, 566, 250, 340], ['person', 8, 11, 0.8, 1.2, 30, 566, 390, 465],
             ['lamp', 5, 7, 0.9, 1.2, 30, 566, 300, 400], ['bird', 6, 8, 0.6, 0.9, 40, 556, 45, 140],
             ['flag', 5, 7, 0.7, 1.0, 40, 556, 170, 280], ['tree', 4, 6, 0.9, 1.4, 30, 566, 300, 400] ] },
  { id: 'aquarium', name: 'Aquarium of Glass Eels', painter: 'Mira Solace', diffs: 15, time: 230,
    sky: ['#0f4c6e', '#1b7a9e'], far: '#0d3d59', ground: '#d9c08a', ground2: '#bfa06a', night: true,
    pools: [ ['fish', 12, 16, 0.7, 1.3, 40, 556, 70, 360], ['shell', 7, 10, 0.6, 1.1, 30, 566, 420, 480],
             ['starfish', 5, 8, 0.7, 1.1, 30, 566, 415, 478], ['plant', 8, 11, 0.9, 1.5, 30, 566, 330, 450],
             ['bubble', 10, 14, 0.4, 0.9, 30, 566, 50, 380], ['cat', 1, 2, 0.8, 1.0, 60, 536, 430, 468],
             ['lamp', 3, 4, 0.8, 1.0, 40, 556, 380, 460] ] },
  { id: 'vineyard', name: 'Vineyard After Rain', painter: 'Yusuf Anka', diffs: 16, time: 240,
    sky: ['#cfe0b8', '#f2f5e0'], far: '#8aa86b', ground: '#6d8a4a', ground2: '#58703a', night: false,
    pools: [ ['vine', 9, 12, 0.9, 1.4, 30, 566, 300, 450], ['house', 3, 4, 0.9, 1.3, 60, 536, 200, 285],
             ['barrel', 7, 10, 0.7, 1.1, 30, 566, 420, 480], ['person', 5, 8, 0.8, 1.2, 30, 566, 380, 460],
             ['tree', 5, 7, 1.0, 1.5, 30, 566, 220, 340], ['bird', 6, 8, 0.6, 0.9, 40, 556, 45, 140],
             ['flower', 8, 11, 0.6, 1.0, 30, 566, 435, 485], ['cloud', 4, 6, 0.9, 1.5, 50, 546, 35, 110] ] },
  { id: 'nightfair', name: 'Night Fair of the Twin Moon', painter: 'Casimir the Twin', diffs: 20, time: 270,
    sky: ['#241a4d', '#4a2f7a'], far: '#33235e', ground: '#2c2145', ground2: '#211838', night: true,
    pools: [ ['wheel', 1, 1, 1.8, 2.0, 430, 470, 190, 230], ['stall', 5, 7, 1.0, 1.4, 40, 420, 300, 400],
             ['balloon', 7, 10, 0.7, 1.2, 40, 556, 60, 220], ['person', 8, 11, 0.8, 1.2, 30, 566, 395, 468],
             ['lamp', 7, 9, 0.9, 1.2, 30, 566, 280, 400], ['star', 12, 16, 0.5, 1.0, 25, 571, 30, 180],
             ['flag', 6, 8, 0.7, 1.0, 40, 556, 200, 320], ['cat', 2, 4, 0.8, 1.1, 40, 556, 430, 472] ] },
];

export const TOTAL_DIFFS = SCENES.reduce((n, s) => n + s.diffs, 0);

export function paletteFor(scene) {
  return PALETTES[scene.id] || PALETTES.harbor;
}

// Build the crowd of objects for one painting. Deterministic per seed.
export function buildCrowd(scene, rng) {
  const pal = paletteFor(scene);
  const items = [];
  let uid = 0;
  for (const [kind, lo, hi, sLo, sHi, x0, x1, y0, y1] of scene.pools) {
    const count = rng.int(lo, hi);
    for (let i = 0; i < count; i++) {
      items.push({
        uid: uid++,
        kind,
        x: rng.range(x0, x1),
        y: rng.range(y0, y1),
        s: rng.range(sLo, sHi),
        color: rng.pick(pal),
        color2: rng.pick(pal),
        flip: rng.chance(0.5) ? -1 : 1,
        seed: rng.int(1, 99999),
      });
    }
  }
  items.sort((a, b) => a.y - b.y);
  return items;
}
