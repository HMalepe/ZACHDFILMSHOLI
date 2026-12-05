// ---------- props for "how a baby is made": cells, sperm, egg, tube, uterus, layers, heart, embryo, ruler ----------
function softBG(ctx, a = '#ffe3ec', b = '#ffc2d4', t = 0, rays = true) {
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, a); g.addColorStop(1, b); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  if (rays) { ctx.save(); ctx.translate(540, 760); ctx.rotate(t * .07); for (let i = 0; i < 14; i++) { ctx.rotate(TAU / 14); path(ctx, [[0, 0], [-120, 1700], [120, 1700]]); ctx.fillStyle = 'rgba(255,255,255,.16)'; ctx.fill(); } ctx.restore(); }
}
// floating specks in body fluid
function specks(ctx, t, n = 26, col = 'rgba(255,255,255,.55)', seed = 9) {
  const R = rng(seed); ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0);
  for (let i = 0; i < n; i++) { const x = R() * W, y = ((R() * H) - t * (20 + R() * 30)) % H; const r = 4 + R() * 9; circle(ctx, x, y < 0 ? y + H : y, r); ctx.fillStyle = col; ctx.fill(); }
  ctx.restore();
}
// a cartoon cell: membrane, cytoplasm, nucleus, shine; face optional
function drawCell(ctx, x, y, r, o = {}) {
  const fill = o.fill || '#ffd9a8', nuc = o.nuc || '#e0739a', wob = o.wob || 0, t = o.t || 0;
  ctx.save(); ctx.translate(x, y); if (o.rot) ctx.rotate(o.rot);
  const pts = []; const N = 40;
  for (let i = 0; i < N; i++) { const a = i / N * TAU; const rr = r * (1 + wob * .04 * Math.sin(a * 3 + t * 4) + wob * .03 * Math.sin(a * 5 - t * 3)); pts.push([Math.cos(a) * rr * (o.sx || 1), Math.sin(a) * rr * (o.sy || 1)]); }
  ctx.beginPath(); pts.forEach((p, i) => i ? ctx.lineTo(...p) : ctx.moveTo(...p)); ctx.closePath();
  fillStroke(ctx, fill, Math.max(3, r * .07));
  if (o.hollow) { ellipse(ctx, r * .12, r * .05, r * .62, r * .58); fillStroke(ctx, o.hollow, Math.max(2, r * .035)); }
  else if (nuc) { circle(ctx, r * .12, r * .06, r * .34); fillStroke(ctx, nuc, Math.max(2, r * .05)); circle(ctx, r * .2, -r * .02, r * .09); ctx.fillStyle = 'rgba(255,255,255,.5)'; ctx.fill(); }
  ellipse(ctx, -r * .42, -r * .45, r * .2, r * .1, -.6); ctx.fillStyle = 'rgba(255,255,255,.7)'; ctx.fill();
  if (o.face) {
    const f = o.face, ex = r * .22, ey = -r * .1, er = r * .1;
    for (const s of [-1, 1]) { ellipse(ctx, s * ex - r * .05, ey, er, er * (f.blink ? .15 : 1)); fillStroke(ctx, '#fff', r * .025); circle(ctx, s * ex - r * .05 + (f.look || 0) * er * .4, ey, er * .45); ctx.fillStyle = INK; ctx.fill(); }
    ctx.beginPath(); if (f.mouth === 'o') { ellipse(ctx, -r * .05, r * .22, r * .06, r * .08); fillStroke(ctx, '#5a1e24', r * .025); } else { ctx.arc(-r * .05, r * .12, r * .14, .4, Math.PI - .4); ctx.lineWidth = r * .035; ctx.strokeStyle = INK; ctx.lineCap = 'round'; ctx.stroke(); }
  }
  ctx.restore();
}
// cluster of n cells packed in a ball (cleavage stages)
function drawCluster(ctx, x, y, R, n, t, fill = '#ffd9a8') {
  const pos = { 1: [[0, 0, 1]], 2: [[-.5, 0, .55], [.5, 0, .55]], 4: [[-.45, -.45, .5], [.45, -.45, .5], [-.45, .45, .5], [.45, .45, .5]],
    8: [[-.5, -.5, .42], [0, -.62, .4], [.5, -.5, .42], [-.6, 0, .4], [.6, 0, .4], [-.5, .5, .42], [0, .6, .4], [.5, .5, .42]] }[n];
  pos.forEach(([px, py, pr], i) => drawCell(ctx, x + px * R, y + py * R, pr * R, { fill, nuc: '#e0739a', wob: 1, t: t + i }));
}
function drawSperm(ctx, x, y, s, ang, t) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(ang); ctx.scale(s, s);
  ctx.beginPath(); for (let i = 0; i <= 40; i++) { const u = i / 40; const px = -40 - u * 230, py = Math.sin(u * 9 - t * 18) * 22 * u; i ? ctx.lineTo(px, py) : ctx.moveTo(px, py); }
  ctx.lineWidth = 9; ctx.strokeStyle = INK; ctx.lineCap = 'round'; ctx.stroke(); ctx.lineWidth = 4; ctx.strokeStyle = '#fff'; ctx.stroke();
  ellipse(ctx, 0, 0, 46, 32); fillStroke(ctx, '#eef6ff', 7);
  circle(ctx, 12, -6, 7); ctx.fillStyle = INK; ctx.fill(); circle(ctx, 14, -8, 2.5); ctx.fillStyle = '#fff'; ctx.fill();
  ctx.restore();
}
function drawEgg(ctx, x, y, r, t, glow = 0) {
  if (glow > 0) { const g = ctx.createRadialGradient(x, y, r * .8, x, y, r * 1.8); g.addColorStop(0, `rgba(255,240,150,${.6 * glow})`); g.addColorStop(1, 'rgba(255,240,150,0)'); ctx.fillStyle = g; ctx.fillRect(x - r * 2, y - r * 2, r * 4, r * 4); }
  for (let i = 0; i < 26; i++) { const a = i / 26 * TAU + t * .15; circle(ctx, x + Math.cos(a) * r * 1.18, y + Math.sin(a) * r * 1.18, r * .09); fillStroke(ctx, '#ffe6a8', 3); }
  circle(ctx, x, y, r * 1.06); fillStroke(ctx, 'rgba(255,255,255,.55)', 4);
  drawCell(ctx, x, y, r, { fill: '#fff0c8', nuc: '#f08aa8', wob: .6, t });
}
// a soft pink tube crossing the frame (fallopian tube)
function drawTube(ctx, t) {
  ctx.save(); ctx.lineCap = 'round';
  const curve = () => { ctx.beginPath(); ctx.moveTo(-100, 1250); ctx.bezierCurveTo(250, 700, 700, 1300, 1200, 600); };
  curve(); ctx.lineWidth = 520; ctx.strokeStyle = INK; ctx.stroke();
  curve(); ctx.lineWidth = 500; ctx.strokeStyle = '#f59bb5'; ctx.stroke();
  curve(); ctx.lineWidth = 400; ctx.strokeStyle = '#ffd0dd'; ctx.stroke();
  for (let i = 0; i < 9; i++) { const u = i / 8; ctx.save(); ctx.globalAlpha = .35; curve(); ctx.setLineDash([30, 90]); ctx.lineDashOffset = -t * 60 - i * 40; ctx.lineWidth = 300 - i * 25; ctx.strokeStyle = '#f7a8bf'; ctx.stroke(); ctx.restore(); }
  ctx.restore();
}
// uterus wall: thick, lumpy, layered
function drawWall(ctx, y, t, dent = 0, dx = 540) {
  ctx.save();
  const top = x => y + Math.sin(x * .012 + 1) * 26 + Math.sin(x * .031) * 12 - dent * 140 * Math.exp(-(((x - dx) / 170) ** 2)) * -1;
  ctx.beginPath(); ctx.moveTo(-50, H + 50); for (let x = -50; x <= W + 50; x += 20) ctx.lineTo(x, top(x)); ctx.lineTo(W + 50, H + 50); ctx.closePath();
  fillStroke(ctx, '#e8587e', 9);
  ctx.beginPath(); ctx.moveTo(-50, H + 50); for (let x = -50; x <= W + 50; x += 20) ctx.lineTo(x, top(x) + 70); ctx.lineTo(W + 50, H + 50); ctx.closePath(); ctx.fillStyle = '#c93d66'; ctx.fill();
  for (let i = 0; i < 12; i++) { const x = 40 + i * 92, yy = top(x) + 160 + (i % 3) * 60; ellipse(ctx, x, yy, 30, 12, .3); ctx.fillStyle = 'rgba(255,170,190,.55)'; ctx.fill(); }
  ctx.restore();
  return top;
}
// germ layer band with label
function layerBand(ctx, y, h, col, k, label, lab2) {
  ctx.save(); ctx.translate(540, y); ctx.scale(k, 1);
  rrect(ctx, -440, -h / 2, 880, h, 50); fillStroke(ctx, col, 9);
  ctx.restore();
}
// cartoon icons for what each layer becomes
function iconBrain(ctx, x, y, s) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ellipse(ctx, 0, 0, 60, 46); fillStroke(ctx, '#ffb3c6', 6); for (const [a, b, c, d] of [[-40, -10, -10, -30], [-30, 20, 0, 0], [10, -35, 20, 0], [30, 10, 50, -10]]) { ctx.beginPath(); ctx.moveTo(a, b); ctx.quadraticCurveTo(c, d, a + 25, b + 10); ctx.lineWidth = 5; ctx.strokeStyle = INK; ctx.stroke(); } ctx.restore(); }
function iconHand(ctx, x, y, s) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); rrect(ctx, -34, -20, 68, 70, 22); fillStroke(ctx, '#ffd2a8', 6); for (let i = 0; i < 4; i++) { rrect(ctx, -32 + i * 17, -68, 15, 56, 8); fillStroke(ctx, '#ffd2a8', 5); } rrect(ctx, 30, -8, 40, 16, 8); fillStroke(ctx, '#ffd2a8', 5); ctx.restore(); }
function iconBone(ctx, x, y, s) { ctx.save(); ctx.translate(x, y); ctx.rotate(-.5); ctx.scale(s, s); ctx.beginPath(); ctx.roundRect(-55, -13, 110, 26, 10); for (const sx of [-1, 1]) for (const sy of [-1, 1]) { ctx.moveTo(sx * 60 + 18, sy * 14); ctx.arc(sx * 60, sy * 14, 18, 0, TAU); } fillStroke(ctx, '#fffaf0', 6); ctx.restore(); }
function iconMuscle(ctx, x, y, s) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.beginPath(); ctx.moveTo(-60, 30); ctx.quadraticCurveTo(-50, -50, 10, -40); ctx.quadraticCurveTo(70, -30, 55, 30); ctx.quadraticCurveTo(0, 50, -60, 30); fillStroke(ctx, '#e8504a', 6); ctx.beginPath(); ctx.moveTo(-20, -20); ctx.quadraticCurveTo(10, 0, 30, 20); ctx.lineWidth = 4; ctx.strokeStyle = 'rgba(255,255,255,.6)'; ctx.stroke(); ctx.restore(); }
function iconBlood(ctx, x, y, s) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.beginPath(); ctx.moveTo(0, -60); ctx.quadraticCurveTo(45, 0, 0, 40); ctx.quadraticCurveTo(-45, 0, 0, -60); fillStroke(ctx, '#d8282e', 6); ellipse(ctx, -10, 0, 8, 14, .3); ctx.fillStyle = 'rgba(255,255,255,.5)'; ctx.fill(); ctx.restore(); }
function iconGut(ctx, x, y, s) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.beginPath(); ctx.moveTo(-50, -40); ctx.bezierCurveTo(50, -60, 60, -10, -10, -5); ctx.bezierCurveTo(-70, 0, -40, 50, 50, 40); ctx.lineWidth = 30; ctx.strokeStyle = INK; ctx.lineCap = 'round'; ctx.stroke(); ctx.lineWidth = 20; ctx.strokeStyle = '#f2a65a'; ctx.stroke(); ctx.restore(); }
function iconLungs(ctx, x, y, s) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); for (const sd of [-1, 1]) { ctx.beginPath(); ctx.moveTo(sd * 8, -40); ctx.quadraticCurveTo(sd * 60, -50, sd * 55, 30); ctx.quadraticCurveTo(sd * 30, 50, sd * 8, 30); ctx.closePath(); fillStroke(ctx, '#f48fb1', 6); } line(ctx, 0, -70, 0, -30, 10); ctx.restore(); }
function drawHeart(ctx, x, y, s, fill = '#e8344a') {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ctx.beginPath(); ctx.moveTo(0, 30); ctx.bezierCurveTo(-70, -20, -45, -80, 0, -45); ctx.bezierCurveTo(45, -80, 70, -20, 0, 30); ctx.closePath(); fillStroke(ctx, fill, 6);
  ellipse(ctx, -24, -38, 12, 7, -.6); ctx.fillStyle = 'rgba(255,255,255,.6)'; ctx.fill(); ctx.restore();
}
// curled embryo (week 8 silhouette, cartoon): big head, C-shaped body, limb buds, closed eye
function drawEmbryo(ctx, x, y, s, t, o = {}) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.rotate(o.rot || 0);
  const skin = o.skin || '#ffc4b0';
  // body C
  ctx.beginPath(); ctx.moveTo(-20, -40); ctx.bezierCurveTo(90, -30, 110, 120, 20, 150); ctx.bezierCurveTo(-30, 165, -60, 120, -40, 90); ctx.bezierCurveTo(-10, 80, 20, 60, -20, 20); ctx.closePath(); fillStroke(ctx, skin, 7);
  // arm and leg buds
  ctx.beginPath(); ctx.ellipse(15, 55, 34, 14, -.8, 0, TAU); fillStroke(ctx, skin, 6);
  ctx.beginPath(); ctx.ellipse(-10, 125, 36, 15, .4, 0, TAU); fillStroke(ctx, skin, 6);
  // head
  circle(ctx, -40, -60, 78); fillStroke(ctx, skin, 7);
  ellipse(ctx, -70, -50, 14, 8); ctx.fillStyle = 'rgba(240,120,120,.35)'; ctx.fill();
  ctx.beginPath(); ctx.arc(-62, -72, 14, .2, Math.PI - .2); ctx.lineWidth = 6; ctx.strokeStyle = INK; ctx.lineCap = 'round'; ctx.stroke();
  // heart glow
  if (o.beat) { const b = o.beat; circle(ctx, 30, 20, 16 + 8 * b); ctx.fillStyle = `rgba(232,52,74,${.5 + .5 * b})`; ctx.fill(); }
  ctx.restore();
}
function drawRuler(ctx, x, y, len, k = 1) {
  ctx.save(); ctx.translate(x, y);
  rrect(ctx, 0, 0, len * k, 110, 14); fillStroke(ctx, '#ffd84a', 8);
  for (let i = 0; i <= 30; i++) { const xx = 20 + i * (len - 40) / 30; if (xx > len * k - 10) break; const h = i % 10 === 0 ? 55 : i % 5 === 0 ? 38 : 24; line(ctx, xx, 0, xx, h, 5); if (i % 10 === 0) text(ctx, String(i / 10), xx, 80, 34, INK, INK, 0, 'Poppins', 700); }
  ctx.restore();
}
function badge(ctx, x, y, str, k = 1, col = '#ffe14d', size = 92, rot = -.04) {
  if (k <= 0) return; ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(k, k);
  ctx.font = `700 ${size}px Poppins`; const w = ctx.measureText(str).width + size * .9;
  rrect(ctx, -w / 2, -size * .72, w, size * 1.44, size * .5); fillStroke(ctx, col, 9);
  text(ctx, str, 0, 4, size, INK, INK, 0, 'Poppins', 700); ctx.restore();
}
function bigX(ctx, x, y, r, k) { if (k <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(k, k); for (const a of [.785, -.785]) { ctx.save(); ctx.rotate(a); rrect(ctx, -r, -r * .16, r * 2, r * .32, r * .16); fillStroke(ctx, '#e8344a', 9); ctx.restore(); } ctx.restore(); }
