// Code-drawn signal / network overlay (transparent PNG frames) for the brain explainer ending.
//   node net.js geom.json OUTDIR DURATION   -> OUTDIR/f0000.png ... at 30 fps, 1920x1080
// Draws in the accent violet: a pulse running down the axon, messenger dots crossing the synapse,
// a network of nodes lighting up inside the brain, then arcs linking regions ("working together").
const { chromium } = require('playwright');
const fs = require('fs');
const [geomFile, OUT, DUR] = [process.argv[2], process.argv[3], +process.argv[4]];
const G = JSON.parse(fs.readFileSync(geomFile, 'utf8'));
fs.mkdirSync(OUT, { recursive: true });
const html = `<html><body style="margin:0;background:transparent"><canvas id=c width=1920 height=1080></canvas><script>
const G = ${JSON.stringify(G)};
const c = document.getElementById('c'), x = c.getContext('2d');
const V = '109,63,216';
const ease = t => t < 0 ? 0 : t > 1 ? 1 : t * t * (3 - 2 * t);
function along(p, u) { // point at fraction u along polyline p
  let L = 0, seg = []; for (let i = 1; i < p.length; i++) { const d = Math.hypot(p[i][0]-p[i-1][0], p[i][1]-p[i-1][1]); seg.push(d); L += d; }
  let k = u * L; for (let i = 0; i < seg.length; i++) { if (k <= seg[i]) { const f = k / seg[i]; return [p[i][0] + (p[i+1][0]-p[i][0]) * f, p[i][1] + (p[i+1][1]-p[i][1]) * f]; } k -= seg[i]; }
  return p[p.length - 1];
}
function glow(px, py, r, a) {
  const g = x.createRadialGradient(px, py, 0, px, py, r * 3);
  g.addColorStop(0, 'rgba(' + V + ',' + a + ')'); g.addColorStop(1, 'rgba(' + V + ',0)');
  x.fillStyle = g; x.beginPath(); x.arc(px, py, r * 3, 0, 7); x.fill();
  x.fillStyle = 'rgba(255,255,255,' + a + ')'; x.beginPath(); x.arc(px, py, r * .45, 0, 7); x.fill();
}
// seeded random
let s = 7; const rnd = () => (s = (s * 16807) % 2147483647) / 2147483647;
const nodes = []; while (nodes.length < 26) { const a = rnd() * 6.283, r = Math.sqrt(rnd());
  const px = G.brain.cx + Math.cos(a) * r * G.brain.rx, py = G.brain.cy + Math.sin(a) * r * G.brain.ry; nodes.push([px, py, rnd()]); }
const edges = []; nodes.forEach((n, i) => { const d = nodes.map((m, j) => [Math.hypot(m[0]-n[0], m[1]-n[1]), j]).sort((a, b) => a[0]-b[0]);
  for (const [, j] of d.slice(1, 3)) if (!edges.some(e => e[0] === j && e[1] === i)) edges.push([i, j]); });
window.draw = t => {
  x.clearRect(0, 0, 1920, 1080);
  // 1) pulses down the axon, repeating, plus messenger dots crossing the gap
  const P = G.axon, k0 = G.t.signal;
  for (let r = 0; r < 6; r++) { const u = (t - k0 - r * 1.1) / 0.9; if (u > 0 && u < 1) glow(...along(P, ease(u)), 10, .95 * (1 - u * .3)); }
  for (let r = 0; r < 6; r++) for (let d = 0; d < 5; d++) {
    const u = (t - k0 - 0.9 - r * 1.1 - d * .08) / 0.55; if (u > 0 && u < 1) {
      const a = G.gap[0], b = G.gap[1], j = (d - 2) * 7; glow(a[0] + (b[0]-a[0]) * u + j, a[1] + (b[1]-a[1]) * u + j * .4, 5, .9 * (1 - u)); } }
  // 2) network inside the brain: edges draw on, nodes flash in waves
  const nt = t - G.t.network; if (nt > 0) {
    const fade = 1 - ease((t - G.t.regions - 1.5) / 1.5) * .55;
    edges.forEach(([i, j], e) => { const u = ease((nt - e * .03) / .8); if (u <= 0) return;
      const a = nodes[i], b = nodes[j]; x.strokeStyle = 'rgba(' + V + ',' + (.55 * fade) + ')'; x.lineWidth = 3;
      x.beginPath(); x.moveTo(a[0], a[1]); x.lineTo(a[0] + (b[0]-a[0]) * u, a[1] + (b[1]-a[1]) * u); x.stroke();
      const w = (nt * .9 + a[2]) % 1; if (u >= 1 && w < .35) glow(a[0] + (b[0]-a[0]) * (w / .35), a[1] + (b[1]-a[1]) * (w / .35), 5, .8 * fade); });
    nodes.forEach((n, i) => { const on = ease((nt - i * .04) / .3); if (on <= 0) return;
      const fl = .5 + .5 * Math.sin(nt * 6 + n[2] * 12); x.fillStyle = 'rgba(' + V + ',' + (on * fade) + ')';
      x.beginPath(); x.arc(n[0], n[1], 7 + fl * 3, 0, 7); x.fill(); glow(n[0], n[1], 6, .35 * on * fl * fade); });
    // link the brain network to the neuron
    const u = ease((nt - 1.2) / 1.2); if (u > 0) { const a = G.link[0], b = G.link[1];
      x.setLineDash([10, 12]); x.strokeStyle = 'rgba(' + V + ',' + (.8 * fade) + ')'; x.lineWidth = 4;
      x.beginPath(); x.moveTo(a[0], a[1]); x.lineTo(a[0] + (b[0]-a[0]) * u, a[1] + (b[1]-a[1]) * u); x.stroke(); x.setLineDash([]); }
  }
  // 3) regions working together: arcs between region anchors, drawn on one after another
  const rt = t - G.t.regions; if (rt > 0) G.arcs.forEach(([a, b, bend], i) => {
    const u = ease((rt - i * .45) / .9); if (u <= 0) return;
    const mx = (a[0] + b[0]) / 2, my = (a[1] + b[1]) / 2 - bend; x.strokeStyle = 'rgba(' + V + ',.95)'; x.lineWidth = 6; x.lineCap = 'round';
    x.beginPath(); const N = 40; for (let q = 0; q <= N * u; q++) { const f = q / N;
      const px = (1-f)*(1-f)*a[0] + 2*(1-f)*f*mx + f*f*b[0], py = (1-f)*(1-f)*a[1] + 2*(1-f)*f*my + f*f*b[1]; q ? x.lineTo(px, py) : x.moveTo(px, py); } x.stroke();
    if (u >= 1) { glow(a[0], a[1], 9, .8); glow(b[0], b[1], 9, .8); }
    const w = ((rt - i * .45 - .9) * .7) % 1; if (u >= 1 && w >= 0) { const f = w;
      glow((1-f)*(1-f)*a[0] + 2*(1-f)*f*mx + f*f*b[0], (1-f)*(1-f)*a[1] + 2*(1-f)*f*my + f*f*b[1], 8, .9); } });
};
</script></body></html>`;
(async () => {
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1920, height: 1080 } });
  await p.setContent(html);
  const N = Math.round(DUR * 30);
  for (let i = 0; i < N; i++) {
    await p.evaluate(t => window.draw(t), i / 30);
    await (await p.$('#c')).screenshot({ path: `${OUT}/f${String(i).padStart(4, '0')}.png`, omitBackground: true });
  }
  await b.close(); console.log('frames', N);
})();
