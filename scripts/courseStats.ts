// Dev helper: prints route stats (length, vertical, max / avg steepness). Run: npx tsx scripts/courseStats.ts
import { generateWorld } from '../src/world/terrainGen';
import { selectResort } from '../src/data/course';

const resort = selectResort(process.argv[3] ?? 'cortina');
console.log('resort', resort.name);

const t0 = performance.now();
const w = await generateWorld();
console.log('generated in', Math.round(performance.now() - t0), 'ms');
for (const r of w.routes) {
  let maxDeg = 0;
  let maxAt = 0;
  const win = 10; // 20 m window
  for (let i = win; i < r.n; i++) {
    const deg = (Math.atan((r.hs[i - win] - r.hs[i]) / (win * 2)) * 180) / Math.PI;
    if (deg > maxDeg) { maxDeg = deg; maxAt = i * 2; }
  }
  const drop = r.hs[0] - r.hs[r.n - 1];
  const avg = (Math.atan(drop / r.length) * 180) / Math.PI;
  console.log(`${r.def.id.padEnd(9)} len ${r.length.toFixed(0)} m  top ${r.hs[0].toFixed(0)}  bottom ${r.hs[r.n-1].toFixed(0)}  drop ${drop.toFixed(0)}  avg ${avg.toFixed(1)}°  max ${maxDeg.toFixed(1)}° @ ${maxAt} (t=${(maxAt/r.length).toFixed(2)})  gates ${r.gates.length}`);
  if (r.def.id === 'olimpia' || process.argv[2] === r.def.id) {
    const parts: string[] = [];
    for (let s = 0; s < r.length; s += 100) {
      const i = Math.round(s / 2), j = Math.min(r.n - 1, i + 50);
      const deg = (Math.atan((r.hs[i] - r.hs[j]) / ((j - i) * 2)) * 180) / Math.PI;
      parts.push(`${s}:${r.hs[i].toFixed(0)}(${deg.toFixed(0)}°)`);
    }
    console.log('  ', parts.join(' '));
  }
}
for (const p of w.pads) console.log('pad', p.x, p.z, p.h.toFixed(0));
