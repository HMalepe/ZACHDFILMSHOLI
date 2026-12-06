// ---------- props for "why is 2 to the power of 0 equal to 1?": power stairs, tiles, chalkboard, power machine ----------
function softBG(ctx, a = '#ffe3ec', b = '#ffc2d4', t = 0, rays = true) {
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, a); g.addColorStop(1, b); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  if (rays) { ctx.save(); ctx.translate(540, 760); ctx.rotate(t * .07); for (let i = 0; i < 14; i++) { ctx.rotate(TAU / 14); path(ctx, [[0, 0], [-120, 1700], [120, 1700]]); ctx.fillStyle = 'rgba(255,255,255,.16)'; ctx.fill(); } ctx.restore(); }
}
function badge(ctx, x, y, str, k = 1, col = '#ffe14d', size = 92, rot = -.04) {
  if (k <= 0) return; ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(k, k);
  ctx.font = `700 ${size}px Poppins`; const w = ctx.measureText(str).width + size * .9;
  rrect(ctx, -w / 2, -size * .72, w, size * 1.44, size * .5); fillStroke(ctx, col, 9);
  text(ctx, str, 0, 4, size, INK, INK, 0, 'Poppins', 700); ctx.restore();
}
function bigX(ctx, x, y, r, k) { if (k <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(k, k); for (const a of [.785, -.785]) { ctx.save(); ctx.rotate(a); rrect(ctx, -r, -r * .16, r * 2, r * .32, r * .16); fillStroke(ctx, '#e8344a', 9); ctx.restore(); } ctx.restore(); }

// "base^exp = rhs" drawn with a real raised exponent, centred on x. Any part can be '' to skip it.
function powEq(ctx, base, exp, rhs, x, y, size, o = {}) {
  const fill = o.fill || '#fff', expFill = o.expFill || '#ffe14d', rhsFill = o.rhsFill || fill, sw = size * .16;
  const es = size * .58;
  ctx.font = `700 ${size}px Poppins`; const bw = ctx.measureText(base).width;
  ctx.font = `700 ${es}px Poppins`; const ew = exp ? ctx.measureText(exp).width + size * .06 : 0;
  ctx.font = `700 ${size}px Poppins`; const mid = rhs !== '' ? ' = ' : ''; const mw = ctx.measureText(mid).width; const rw = ctx.measureText(rhs).width;
  const tot = bw + ew + mw + rw; let x0 = x - tot / 2;
  const rk = o.rhsK == null ? 1 : o.rhsK;
  const one = (s, xx, yy, sz, f) => { text(ctx, s, xx, yy, sz, f, INK, sz * .09 + 4, 'Poppins', 700, 'left'); text(ctx, s, xx, yy, sz, f, INK, 0, 'Poppins', 700, 'left'); };
  one(base, x0, y, size, fill); x0 += bw;
  if (exp) one(exp, x0 + size * .03, y - size * .42, es, expFill); x0 += ew;
  if (mid) one(mid, x0, y, size, fill); x0 += mw;
  if (rhs !== '' && rk > 0) { ctx.save(); const cx = x0 + rw / 2; ctx.translate(cx, y); ctx.scale(rk, rk); ctx.translate(-cx, -y); one(rhs, x0, y, size, rhsFill); ctx.restore(); }
  return { x0: x - tot / 2, w: tot, rhsX: x0 + rw / 2 };
}
// a chunky tile (one "unit")
function tile(ctx, x, y, s, col = '#ffd84a', half = false) {
  const w = half ? s / 2 : s;
  rrect(ctx, x - s / 2, y - s, w, s, s * .2); fillStroke(ctx, col, Math.max(4, s * .09));
  rrect(ctx, x - s / 2 + s * .14, y - s * .84, w * .42, s * .14, s * .07); ctx.fillStyle = 'rgba(255,255,255,.55)'; ctx.fill();
  if (half) { ctx.save(); ctx.setLineDash([s * .1, s * .08]); rrect(ctx, x - s / 2 + w, y - s, w, s, s * .2); ctx.lineWidth = Math.max(3, s * .05); ctx.strokeStyle = 'rgba(34,28,34,.45)'; ctx.stroke(); ctx.restore(); }
}
// n tiles stacked on a floor at (cx, base), rows of 4, each popping with its own k
function tileStack(ctx, cx, base, n, s, col, kFn) {
  if (n === .5) { const k = kFn(0); if (k > 0) { ctx.save(); ctx.translate(cx, base); ctx.scale(k, k); tile(ctx, 0, 0, s, col, true); ctx.restore(); } return; }
  const per = Math.min(4, n), rows = Math.ceil(n / 4), g = s * 1.08;
  for (let i = 0; i < n; i++) {
    const r = Math.floor(i / per), c = i % per; const k = kFn(i); if (k <= 0) continue;
    const x = cx + (c - (per - 1) / 2) * g, y = base - r * g;
    ctx.save(); ctx.translate(x, y); ctx.scale(k, k); tile(ctx, 0, 0, s, col); ctx.restore();
  }
}
// a curved chalk-style arrow with a label, drawn from a to b as k goes 0 -> 1
function arcArrow(ctx, ax, ay, bx, by, k, label, lift = 160, col = '#fff') {
  if (k <= 0) return;
  const cx = (ax + bx) / 2, cy = Math.min(ay, by) - lift;
  const P = u => [(1 - u) ** 2 * ax + 2 * (1 - u) * u * cx + u * u * bx, (1 - u) ** 2 * ay + 2 * (1 - u) * u * cy + u * u * by];
  ctx.save(); ctx.beginPath(); for (let i = 0; i <= 30; i++) { const p = P(i / 30 * k); i ? ctx.lineTo(...p) : ctx.moveTo(...p); }
  ctx.lineCap = 'round'; ctx.lineWidth = 22; ctx.strokeStyle = INK; ctx.stroke(); ctx.lineWidth = 11; ctx.strokeStyle = col; ctx.stroke();
  if (k > .9) { const p = P(1), q = P(.94); const a = Math.atan2(p[1] - q[1], p[0] - q[0]); ctx.translate(...p); ctx.rotate(a); path(ctx, [[10, 0], [-34, -24], [-34, 24]]); fillStroke(ctx, col, 7); }
  ctx.restore();
  if (label) { const m = P(.5); badge(ctx, m[0], m[1] - 10, label, backOut(clamp((k - .4) / .4)), '#ffffff', 64, .03); }
}

// ---------- the power stairs: one step per power of 2 ----------
const STEPS = [
  { exp: '3', val: '8', n: 8, col: '#ff8a5c' },
  { exp: '2', val: '4', n: 4, col: '#ffc93c' },
  { exp: '1', val: '2', n: 2, col: '#6dd47e' },
  { exp: '0', val: '1', n: 1, col: '#4fc3f7' },
  { exp: '-1', val: '½', n: .5, col: '#b388ff' },
];
const stepX = i => 300 + i * 600, stepY = i => 1000 + i * 300;
function drawStep(ctx, i, sx = stepX(i), sy = stepY(i)) {
  const c = STEPS[i].col;
  rrect(ctx, sx - 300, sy, 600, 2200, 26); fillStroke(ctx, c, 10);
  ctx.save(); rrect(ctx, sx - 300, sy, 600, 2200, 26); ctx.clip(); ctx.fillStyle = 'rgba(255,255,255,.28)'; ctx.fillRect(sx - 300, sy, 600, 36); ctx.fillStyle = 'rgba(34,28,34,.12)'; ctx.fillRect(sx + 220, sy, 80, 2200); ctx.restore();
}
// hop schedule for the kid (global time -> step index, fractional mid-hop)
const HOPS = [[16.55, 1], [20.25, 2], [28.0, 3], [48.3, 4]];
function stepAt(t, lag = 0, dur = .5) {
  let f = 0;
  for (const [h, to] of HOPS) { const u = clamp((t - lag - h) / dur); if (u > 0) f = to - 1 + (lag ? ease(u) : u); }
  return f;
}
// tiles appear on each step at these times (per tile stagger handled in kFn)
const TILE_T = [12.88, 18.88, 22.72, 28.96, 51.44];
function stairs(ctx, t, o = {}) {
  const f = o.focus != null ? o.focus : stepAt(t, .12, .8);
  const zoom = o.zoom || 1;
  softBG(ctx, '#c9e8ff', '#ffd6e8', t);
  drawCloud(ctx, 160 + t * 7, 330, 110, 2, .9); drawCloud(ctx, 860 + t * 4, 560, 80, 5, .8);
  const hh = shake(t * .35, 4, 1, 2);
  const cx = lerp(stepX(Math.floor(f)), stepX(Math.min(4, Math.floor(f) + 1)), f % 1), cy = lerp(stepY(Math.floor(f)), stepY(Math.min(4, Math.floor(f) + 1)), f % 1);
  ctx.save(); ctx.translate(540 + hh[0], (o.anchorY || 1150) + hh[1]); ctx.scale(zoom, zoom); ctx.translate(-cx - (o.dx || 0), -cy);
  for (let i = 0; i < 5; i++) drawStep(ctx, i);
  // tiles + labels
  for (let i = 0; i < 5; i++) {
    const st = STEPS[i], tx = stepX(i) + 140, base = stepY(i);
    if (i === 0) {
      const n0 = t < 12.88 ? 0 : t < 13.36 ? 2 : t < 13.84 ? 4 : 8;
      tileStack(ctx, tx, base, 8, 58, '#ffe14d', j => j < n0 ? backOut(clamp((t - [12.88, 12.88, 13.36, 13.36, 13.84, 13.84, 13.84, 13.84][j] - (j % 2) * .06) / .22)) : 0);
    } else {
      tileStack(ctx, tx, base, st.n, 58, '#ffe14d', j => backOut(clamp((t - TILE_T[i] - j * .07) / .25)));
    }
    const lk = o.allLabels ? 1 : backOut(clamp((t - (i === 0 ? 12.5 : TILE_T[i] - .2)) / .3));
    if (lk > 0 && (o.allLabels || t >= (i === 0 ? 12.5 : TILE_T[i] - .2))) { ctx.save(); ctx.translate(tx, base - 290); ctx.scale(lk, lk); powEq(ctx, '2', st.exp, st.val, 0, 0, 96, { rhsFill: '#ffe14d' }); ctx.restore(); }
  }
  // "divide by 2" arrows between steps
  const AR = [[17.36, 0], [20.4, 1], [25.76, 2], [48.9, 3]];
  for (const [ta, i] of AR) { const k = easeOut(clamp((t - ta) / .7)); arcArrow(ctx, stepX(i) + 260, stepY(i) - 120, stepX(i + 1) + 40, stepY(i + 1) - 140, k, '÷2', 200); }
  // the kid
  const kf_ = o.kidAt != null ? o.kidAt : stepAt(t, 0, .5);
  const i0 = Math.floor(kf_), u = kf_ - i0, i1 = Math.min(4, i0 + 1);
  const kx = lerp(stepX(i0) - 150, stepX(i1) - 150, u), ky = lerp(stepY(i0), stepY(i1), u) - Math.sin(Math.PI * u) * 180;
  const land = HOPS.reduce((m, [h]) => { const d = t - h - .5; return d >= 0 && d < .25 ? 1 - d / .25 : m; }, 0);
  drawStick(ctx, { x: kx, y: ky, s: 320, cols: ['#1e8a46', '#f2b52a'], hat: 'none', squash: 1 - land * .12, lean: u > 0 && u < 1 ? .15 : 0,
    face: o.face || { eyes: u > 0 && u < 1 ? 'wide' : 'happy', mouth: u > 0 && u < 1 ? 'o' : 'smile', look: o.look || [.6, .3] },
    arms: u > 0 && u < 1 ? { L: [2.4, -.3], R: [2.4, -.3] } : (o.arms || { L: [.35, -.15], R: [.35, -.15] }) });
  ctx.restore();
  return { f };
}
// chalkboard
function chalkboard(ctx, x, y, w, h) {
  rrect(ctx, x - 18, y - 18, w + 36, h + 36, 22); fillStroke(ctx, '#b07a45', 9);
  rrect(ctx, x, y, w, h, 10); fillStroke(ctx, '#2f5d4a', 6);
  ctx.save(); rrect(ctx, x, y, w, h, 10); ctx.clip(); const R = rng(4); for (let i = 0; i < 30; i++) { ctx.fillStyle = 'rgba(255,255,255,.05)'; ellipse(ctx, x + R() * w, y + R() * h, 40 + R() * 90, 10 + R() * 20, R()); ctx.fill(); } ctx.restore();
}
function chalk(ctx, str, x, y, size, col = '#f4f1e6') { ctx.save(); ctx.globalAlpha = .95; text(ctx, str, x, y, size, col, col, 0, 'Poppins', 700); ctx.restore(); }
// the power machine: a box with a counter screen
function machine(ctx, x, y, val, t, glow = 0) {
  rrect(ctx, x - 300, y - 230, 600, 460, 50); fillStroke(ctx, '#7a4bc4', 10);
  rrect(ctx, x - 300, y - 230, 600, 70, 30); ctx.fillStyle = 'rgba(255,255,255,.22)'; ctx.fill();
  rrect(ctx, x - 200, y - 150, 400, 250, 26); fillStroke(ctx, '#132035', 8);
  if (glow > 0) { const g = ctx.createRadialGradient(x, y - 25, 10, x, y - 25, 240); g.addColorStop(0, `rgba(120,255,180,${.5 * glow})`); g.addColorStop(1, 'rgba(120,255,180,0)'); ctx.fillStyle = g; ctx.fillRect(x - 300, y - 300, 600, 500); }
  text(ctx, val, x, y - 20, 190, '#7dffb2', '#7dffb2', 0, 'Poppins', 700);
  for (let i = 0; i < 3; i++) { circle(ctx, x - 150 + i * 150, y + 170, 26); fillStroke(ctx, ['#ff6b6b', '#ffe14d', '#6dd47e'][i], 6); }
  // little lever
  line(ctx, x + 300, y + 40, x + 380, y - 60 + Math.sin(t * 3) * 6, 14); circle(ctx, x + 380, y - 60 + Math.sin(t * 3) * 6, 26); fillStroke(ctx, '#e8344a', 7);
}
function chip(ctx, x, y, str, k, col = '#ffe14d', dashed = false) {
  if (k <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(k, k);
  rrect(ctx, -80, -60, 160, 120, 30);
  if (dashed) { ctx.setLineDash([16, 12]); ctx.lineWidth = 7; ctx.strokeStyle = 'rgba(34,28,34,.5)'; ctx.stroke(); }
  else { fillStroke(ctx, col, 8); text(ctx, str, 0, 4, 70, INK, INK, 0, 'Poppins', 700); }
  ctx.restore();
}
function qmark(ctx, x, y, s, a = 1, rot = 0) { if (a <= 0) return; ctx.save(); ctx.globalAlpha = clamp(a); ctx.translate(x, y); ctx.rotate(rot); text(ctx, '?', 0, 0, s, '#ffe14d', INK, s * .14, 'Poppins', 700); text(ctx, '?', 0, 0, s, '#ffe14d', INK, 0, 'Poppins', 700); ctx.restore(); }
function warnSign(ctx, x, y, s, k) { if (k <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(k * s, k * s); path(ctx, [[0, -100], [105, 80], [-105, 80]]); ctx.lineJoin = 'round'; fillStroke(ctx, '#ffd23a', 12); text(ctx, '!', 0, 20, 120, INK, INK, 0, 'Poppins', 700); ctx.restore(); }
function zap(ctx, x, y, s, a) { if (a <= 0) return; ctx.save(); ctx.globalAlpha = a; ctx.translate(x, y); ctx.scale(s, s); path(ctx, [[-20, -60], [25, -60], [5, -10], [35, -10], [-25, 70], [-5, 10], [-35, 10]]); fillStroke(ctx, '#ffe14d', 6); ctx.restore(); }
