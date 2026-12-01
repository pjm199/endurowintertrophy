// Generates public/brand/topo.svg – a tileable-looking topographic contour texture.
// Deterministic (seeded) so builds are reproducible. Run: node scripts/generate-topo.mjs
import fs from 'node:fs';
let seed = 20160;
const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
const W = 1600, H = 1000;
const peaks = [
  { x: 380, y: 300, r: 26, n: 15 },
  { x: 1180, y: 640, r: 22, n: 17 },
  { x: 1450, y: 120, r: 30, n: 7 },
  { x: 120, y: 900, r: 28, n: 8 },
];
const paths = [];
for (const p of peaks) {
  const phases = Array.from({ length: 5 }, () => rnd() * Math.PI * 2);
  const amps = [0.16, 0.09, 0.06, 0.04, 0.03].map((a) => a * (0.7 + rnd() * 0.6));
  for (let k = 1; k <= p.n; k++) {
    const base = p.r * k * (1 + k * 0.035);
    const pts = [];
    const N = 36;
    for (let i = 0; i < N; i++) {
      const t = (i / N) * Math.PI * 2;
      let f = 1;
      amps.forEach((a, j) => (f += a * Math.sin((j + 2) * t + phases[j] + k * 0.12)));
      pts.push([p.x + Math.cos(t) * base * f * 1.25, p.y + Math.sin(t) * base * f * 0.85]);
    }
    // Catmull-Rom → cubic Bézier, closed
    let d = `M${pts[0][0].toFixed(0)} ${pts[0][1].toFixed(0)}`;
    for (let i = 0; i < N; i++) {
      const p0 = pts[(i - 1 + N) % N], p1 = pts[i], p2 = pts[(i + 1) % N], p3 = pts[(i + 2) % N];
      const c1 = [p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6];
      const c2 = [p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6];
      d += `C${c1[0].toFixed(0)} ${c1[1].toFixed(0)} ${c2[0].toFixed(0)} ${c2[1].toFixed(0)} ${p2[0].toFixed(0)} ${p2[1].toFixed(0)}`;
    }
    const major = k % 5 === 0;
    paths.push(`<path d="${d}Z" stroke-width="${major ? 1.6 : 0.8}"/>`);
  }
}
const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMidYMid slice" fill="none" stroke="currentColor">${paths.join('')}</svg>`;
fs.mkdirSync('public/brand', { recursive: true });
fs.writeFileSync('public/brand/topo.svg', svg.replaceAll('currentColor', '#ffffff'));
fs.writeFileSync('public/brand/topo-dark.svg', svg.replaceAll('currentColor', '#0d0f11'));
console.log('topo.svg', (svg.length / 1024).toFixed(0), 'KB');
