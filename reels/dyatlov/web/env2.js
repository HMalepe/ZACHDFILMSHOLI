// ---------- props for "campfire stories: Dyatlov Pass" ----------
function nightSky(ctx, t, o = {}) {
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, o.top || '#060b1f'); g.addColorStop(.6, o.mid || '#16234a'); g.addColorStop(1, o.bot || '#2a3a68'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  const R = rng(o.seed || 21);
  for (let i = 0; i < 140; i++) { const x = R() * W, y = R() * H * .7, r = .8 + R() * 2.4, tw = .5 + .5 * Math.sin(t * (1 + R() * 3) + i); circle(ctx, x, y, r); ctx.fillStyle = `rgba(255,255,255,${.25 + .6 * tw * R()})`; ctx.fill(); }
  if (o.moon !== false) { const mx = o.mx || 820, my = o.my || 300; const mg = ctx.createRadialGradient(mx, my, 40, mx, my, 260); mg.addColorStop(0, 'rgba(200,220,255,.35)'); mg.addColorStop(1, 'rgba(200,220,255,0)'); ctx.fillStyle = mg; ctx.fillRect(mx - 300, my - 300, 600, 600); circle(ctx, mx, my, 70); fillStroke(ctx, '#eef2ff', 7); circle(ctx, mx + 22, my - 14, 14); ctx.fillStyle = 'rgba(150,160,200,.35)'; ctx.fill(); circle(ctx, mx - 20, my + 22, 9); ctx.fill(); }
}
function daySky(ctx, t) {
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#3ea6ee'); g.addColorStop(1, '#d3f0fb'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
}
// snowy ridge line: returns y(x)
function ridge(ctx, base, amp, seed, fill, snowCap = true, stroke = 7) {
  const R = rng(seed); const pk = []; for (let i = 0; i < 7; i++) pk.push([-100 + i * 220 + R() * 80, base - amp * (.4 + R() * .6)]);
  const y = x => { let best = base; for (const [px, py] of pk) best = Math.min(best, py + Math.abs(x - px) * .75); return best; };
  ctx.beginPath(); ctx.moveTo(-60, H + 60); for (let x = -60; x <= W + 60; x += 10) ctx.lineTo(x, y(x)); ctx.lineTo(W + 60, H + 60); ctx.closePath(); fillStroke(ctx, fill, stroke);
  if (snowCap) { ctx.save(); ctx.beginPath(); ctx.moveTo(-60, H + 60); for (let x = -60; x <= W + 60; x += 10) ctx.lineTo(x, y(x)); ctx.lineTo(W + 60, H + 60); ctx.closePath(); ctx.clip(); for (const [px, py] of pk) { path(ctx, [[px - 90, py + 70], [px, py - 5], [px + 90, py + 70], [px + 40, py + 55], [px, py + 80], [px - 45, py + 52]]); ctx.fillStyle = 'rgba(235,242,255,.85)'; ctx.fill(); } ctx.restore(); }
  return y;
}
function snowGround(ctx, y0, col = '#c9d6ee', shade = '#8fa3c9') {
  ctx.beginPath(); ctx.moveTo(-60, y0); for (let x = -60; x <= W + 60; x += 20) ctx.lineTo(x, y0 + Math.sin(x * .01) * 18); ctx.lineTo(W + 60, H + 60); ctx.lineTo(-60, H + 60); ctx.closePath(); fillStroke(ctx, col, 7);
  for (let i = 0; i < 10; i++) { ellipse(ctx, 60 + i * 110, y0 + 120 + (i % 3) * 140, 70, 12); ctx.fillStyle = shade; ctx.globalAlpha = .35; ctx.fill(); ctx.globalAlpha = 1; }
}
function snowfall(ctx, t, n = 70, wind = 1, seed = 5, a = .8) {
  const R = rng(seed); ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0);
  for (let i = 0; i < n; i++) { const sp = 60 + R() * 120; const x = ((R() * W + t * sp * wind * 1.2) % (W + 40)) - 20, y = (R() * H + t * sp) % H; circle(ctx, x, y, 2 + R() * 4); ctx.fillStyle = `rgba(255,255,255,${a * (.4 + R() * .6)})`; ctx.fill(); }
  ctx.restore();
}
function campfire(ctx, x, y, s, t, power = 1) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  if (power > 0) { const g = ctx.createRadialGradient(0, -40, 10, 0, -40, 520); g.addColorStop(0, `rgba(255,170,60,${.55 * power})`); g.addColorStop(1, 'rgba(255,120,30,0)'); ctx.fillStyle = g; ctx.fillRect(-560, -580, 1120, 1120); }
  for (const a of [-.35, .35, 0]) { ctx.save(); ctx.rotate(a); rrect(ctx, -110, -14, 220, 28, 14); fillStroke(ctx, '#6b3d22', 6); ctx.restore(); }
  for (let i = 0; i < 5; i++) { circle(ctx, -60 + i * 30, 12, 12); fillStroke(ctx, i % 2 ? '#8a8a96' : '#6f6f7a', 4); }
  if (power > 0) {
    const fl = (k, h, w, col) => { const f = 1 + .12 * Math.sin(t * 11 + k * 2) + .08 * Math.sin(t * 17 + k); ctx.beginPath(); ctx.moveTo(-w, 0); ctx.bezierCurveTo(-w, -h * .5 * f, -w * .2, -h * .7 * f, Math.sin(t * 7 + k) * 10, -h * f); ctx.bezierCurveTo(w * .2, -h * .7 * f, w, -h * .5 * f, w, 0); ctx.closePath(); };
    ctx.save(); ctx.scale(power, power);
    fl(0, 190, 75, 0); fillStroke(ctx, '#ff7a1a', 6); fl(1, 130, 50, 0); ctx.fillStyle = '#ffc23a'; ctx.fill(); fl(2, 70, 26, 0); ctx.fillStyle = '#fff2b0'; ctx.fill();
    ctx.restore();
    const R = rng(3); for (let i = 0; i < 10; i++) { const ph = (t * (.6 + R() * .5) + R()) % 1; circle(ctx, (R() - .5) * 120 + Math.sin(t * 3 + i) * 20, -80 - ph * 420, 5 * (1 - ph)); ctx.fillStyle = `rgba(255,200,90,${1 - ph})`; ctx.fill(); }
  } else { for (let i = 0; i < 6; i++) { circle(ctx, -40 + i * 16, -6, 8); ctx.fillStyle = `rgba(255,90,30,${.5 + .5 * Math.sin(t * 4 + i)})`; ctx.fill(); } }
  ctx.restore();
}
// a tiny skier with skis and a pack
function skier(ctx, x, y, s, t, o = {}) {
  const ph = t * 5 + (o.ph || 0); const sw = Math.sin(ph) * .35;
  drawStick(ctx, { x, y, s, hat: 'none', belt: false, cols: o.cols || PAL.red, flip: o.flip || 1, sil: o.sil, face: o.face || { eyes: 'normal', mouth: 'flat' }, legs: { L: [sw, -.15], R: [-sw, -.15] }, arms: { L: [.5 - sw, -.4], R: [.5 + sw, -.4] }, lean: .06 * (o.flip || 1), shadow: !o.sil });
  ctx.save(); ctx.translate(x, y); ctx.scale((o.flip || 1) * s, s);
  rrect(ctx, -.26, -.01, .52, .03, .015); fillStroke(ctx, o.sil || '#d8312b', .012, o.sil || INK);
  rrect(ctx, -.17, -.66, .14, .22, .04); fillStroke(ctx, o.sil || '#4a6b3a', .014, o.sil || INK);
  ctx.restore();
}
function tent(ctx, x, y, s, o = {}) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  path(ctx, [[-260, 0], [0, -230], [260, 0]]); fillStroke(ctx, '#d9b26a', 9);
  path(ctx, [[0, -230], [260, 0], [330, -20], [80, -240]]); fillStroke(ctx, '#b8904c', 9);
  line(ctx, 0, -230, 0, 0, 6, 'rgba(34,28,34,.6)');
  if (o.cut) {
    const k = clamp(o.cut);
    ctx.save(); path(ctx, [[-30, -200], [-120, -40], [-90, -30], [-20, -160]]); ctx.globalAlpha = k; ctx.fillStyle = '#120c14'; ctx.fill(); ctx.restore();
    ctx.beginPath(); ctx.moveTo(-30, -200); ctx.lineTo(-30 - 90 * k, -200 + 160 * k); ctx.lineWidth = 7; ctx.strokeStyle = INK; ctx.stroke();
  }
  if (o.boots) for (let i = 0; i < 3; i++) { const bx = 40 + i * 60, by = -12; ctx.save(); ctx.translate(bx, by); rrect(ctx, -22, -40, 30, 44, 8); fillStroke(ctx, '#3b2a22', 5); rrect(ctx, -24, -6, 50, 14, 6); fillStroke(ctx, '#3b2a22', 5); ctx.restore(); }
  if (o.snow) { ctx.beginPath(); ctx.moveTo(-260, 0); ctx.quadraticCurveTo(-130, -40, 0, -230); ctx.lineTo(20, -210); ctx.quadraticCurveTo(-100, -20, -240, 8); ctx.closePath(); ctx.fillStyle = 'rgba(240,246,255,.9)'; ctx.fill(); }
  ctx.restore();
}
function footprint(ctx, x, y, kind, s = 1, rot = 0, a = 1) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s); ctx.globalAlpha = a;
  ctx.fillStyle = 'rgba(70,90,140,.55)';
  if (kind === 'sock') { ellipse(ctx, 0, 0, 20, 42); ctx.fill(); }
  else if (kind === 'shoe') { ctx.beginPath(); ctx.roundRect(-20, -48, 40, 96, 20); ctx.fill(); ctx.fillStyle = 'rgba(40,55,95,.5)'; for (let i = 0; i < 5; i++) ctx.fillRect(-14, -36 + i * 16, 28, 5); }
  else { ellipse(ctx, 0, 6, 18, 34); ctx.fill(); for (let i = 0; i < 5; i++) { circle(ctx, -16 + i * 8, -34 + Math.abs(i - 1) * 2, 6 - i * .6); ctx.fill(); } }
  ctx.restore();
}
function cedar(ctx, x, y, s, t, col = '#1f4a3a') {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  rrect(ctx, -22, -120, 44, 130, 10); fillStroke(ctx, '#5a3a24', 7);
  for (let i = 0; i < 5; i++) { const w = 230 - i * 38, yy = -110 - i * 95, sw = Math.sin(t * 1.3 + i) * 4; path(ctx, [[-w + sw, yy], [sw, yy - 170], [w + sw, yy]]); fillStroke(ctx, col, 7); path(ctx, [[-w * .6 + sw, yy - 10], [sw, yy - 120], [-w * .1 + sw, yy - 20]]); ctx.fillStyle = 'rgba(230,240,255,.55)'; ctx.fill(); }
  ctx.restore();
}
function candle(ctx, x, y, s, t, k = 1) {
  if (k <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(s * k, s * k);
  const g = ctx.createRadialGradient(0, -70, 4, 0, -70, 110); g.addColorStop(0, 'rgba(255,200,90,.5)'); g.addColorStop(1, 'rgba(255,200,90,0)'); ctx.fillStyle = g; ctx.fillRect(-120, -190, 240, 240);
  rrect(ctx, -16, -60, 32, 60, 6); fillStroke(ctx, '#f4efe2', 5);
  const f = 1 + .15 * Math.sin(t * 12 + x); ctx.beginPath(); ctx.moveTo(0, -95 * f); ctx.quadraticCurveTo(14, -72, 0, -62); ctx.quadraticCurveTo(-14, -72, 0, -95 * f); fillStroke(ctx, '#ffc23a', 3);
  ctx.restore();
}
function caseFile(ctx, x, y, s, t, o = {}) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(o.rot || -.04); ctx.scale(s, s);
  rrect(ctx, -330, -430, 660, 860, 18); fillStroke(ctx, '#c9a66b', 9);
  rrect(ctx, -300, -400, 600, 800, 10); fillStroke(ctx, '#f6f0e0', 6);
  text(ctx, o.title || 'CASE FILE', 0, -330, 52, INK, INK, 0, 'Poppins', 700);
  ctx.fillStyle = 'rgba(34,28,34,.28)'; for (let i = 0; i < 11; i++) { const w = 460 - (i * 37 % 160); ctx.fillRect(-230, -250 + i * 46, w, 14); }
  if (o.stamp) { const k = o.stamp; ctx.save(); ctx.translate(0, 230); ctx.rotate(-.18); ctx.scale(1 + (1 - k) * .6, 1 + (1 - k) * .6); ctx.globalAlpha = clamp(k * 1.4); rrect(ctx, -270, -80, 540, 160, 20); ctx.lineWidth = 12; ctx.strokeStyle = o.stampCol || '#c8231f'; ctx.stroke(); const lines = o.stampText.split('\n'); lines.forEach((ln, i) => text(ctx, ln, 0, (i - (lines.length - 1) / 2) * 58, 50, o.stampCol || '#c8231f', INK, 0, 'Poppins', 700)); ctx.restore(); }
  ctx.restore();
}
function clockIcon(ctx, x, y, r, t, spin = 1) {
  circle(ctx, x, y, r); fillStroke(ctx, '#fff', r * .09);
  for (let i = 0; i < 12; i++) { const a = i / 12 * TAU; line(ctx, x + Math.cos(a) * r * .78, y + Math.sin(a) * r * .78, x + Math.cos(a) * r * .9, y + Math.sin(a) * r * .9, r * .05); }
  const a1 = t * spin * 6, a2 = t * spin * .5; line(ctx, x, y, x + Math.sin(a1) * r * .7, y - Math.cos(a1) * r * .7, r * .06); line(ctx, x, y, x + Math.sin(a2) * r * .45, y - Math.cos(a2) * r * .45, r * .09);
}
function windArrow(ctx, x, y, len, t, a = 1) {
  ctx.save(); ctx.globalAlpha = a; const off = (t * 300) % 80;
  ctx.beginPath(); for (let i = 0; i <= 30; i++) { const u = i / 30; const px = x + u * len, py = y + Math.sin(u * 6 + t * 4) * 14; i ? ctx.lineTo(px, py) : ctx.moveTo(px, py); }
  ctx.lineWidth = 12; ctx.strokeStyle = INK; ctx.lineCap = 'round'; ctx.setLineDash([60, 20]); ctx.lineDashOffset = -off; ctx.stroke(); ctx.lineWidth = 6; ctx.strokeStyle = '#fff'; ctx.stroke(); ctx.setLineDash([]);
  path(ctx, [[x + len, y - 24], [x + len + 40, y], [x + len, y + 24]]); fillStroke(ctx, '#fff', 6);
  ctx.restore();
}
function badge(ctx, x, y, str, k = 1, col = '#ffe14d', size = 92, rot = -.04) {
  if (k <= 0) return; ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(k, k);
  ctx.font = `700 ${size}px Poppins`; const w = ctx.measureText(str).width + size * .9;
  rrect(ctx, -w / 2, -size * .72, w, size * 1.44, size * .5); fillStroke(ctx, col, 9);
  text(ctx, str, 0, 4, size, INK, INK, 0, 'Poppins', 700); ctx.restore();
}
function nightTint(ctx, a = .35) { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalCompositeOperation = 'multiply'; ctx.fillStyle = `rgba(60,80,150,${a})`; ctx.fillRect(0, 0, W, H); ctx.restore(); }
function bigQ(ctx, x, y, s, k) { if (k <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(k, k); text(ctx, '?', 0, 0, 320 * s, '#ffe14d', INK, 30 * s, 'Poppins', 700); ctx.restore(); }
