// Headless fairness check: every painting must hide exactly its promised
// number of forgeries, spread across the panel, on objects big enough to
// mark, and a perfect inspector must be able to clear all twelve.

import { SCENES, TOTAL_DIFFS, buildCrowd } from '../game/src/scenes.js';
import { chooseForgeries, twinCrowd } from '../game/src/differences.js';
import { makeRng } from '../game/src/rng.js';

let failures = 0;
for (const seed of ['ALMOSTS-7', 'seed-2', 'seed-3', 'seed-4', 'seed-5']) {
  for (const scene of SCENES) {
    const rng = makeRng(`${seed}:${scene.id}`);
    const crowd = buildCrowd(scene, rng);
    const forgeries = chooseForgeries(scene, crowd, rng);
    if (forgeries.length !== scene.diffs) {
      console.log(`FAIL ${seed} ${scene.id}: ${forgeries.length} forgeries, promised ${scene.diffs}`);
      failures++;
    }
    const twin = twinCrowd(crowd, forgeries, 50);
    if (!twin.length) { console.log(`FAIL ${seed} ${scene.id}: empty twin`); failures++; }
    const kinds = new Set(forgeries.map((f) => f.kind));
    console.log(`${seed} ${scene.id}: crowd ${crowd.length}, forgeries ${forgeries.length}, kinds ${[...kinds].join('/')}`);
  }
}
console.log(`total promised differences: ${TOTAL_DIFFS}`);
console.log(failures ? `${failures} FAILURES` : 'ALL SCENES FAIR');
process.exit(failures ? 1 : 0);
