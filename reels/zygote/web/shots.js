// ---------- reel: how a human baby is made, zygote to embryo ----------
const C = (base, extra) => Object.assign({}, base, extra);
const handheld = (t, a = 4) => shake(t * .35, a, 1, 2);
const ME = { cols: PAL.blue, belt: false, hat: 'none' };
const pop = (lt, t0, d = .2) => backOut(clamp((lt - t0) / d));
const SHOTS = [];

// a person looking into their palm, where a tiny glowing dot sits
function palmShot(ctx, lt, t, zoomIn, endShot) {
  softBG(ctx, '#d7f0ff', '#9fd4f5', t);
  const hh = handheld(t, 3);
  const z = zoomIn ? 1 + easeIn(clamp((lt - 1.6) / 1.5)) * 1.6 : 1.9 - easeOut(clamp(lt / 2.2)) * .9;
  const hx = 540 + 600 * .2, hy = 1250 - 600 * .62;
  const fx = lerp(540, hx, clamp((z - 1) / 1.6)), fy = lerp(900, hy, clamp((z - 1) / 1.6)); ctx.translate(540 + hh[0], 900 + hh[1]); ctx.scale(z, z); ctx.translate(-fx, -fy);
  drawStick(ctx, C(ME, { x: 540, y: 1250, s: 600, headTilt: .08, face: { eyes: 'normal', eyeR: .05, mouth: endShot ? 'smile' : 'o', look: [.7, .6], browUp: 1 }, arms: { L: [.3, -.1], R: { ik: [.2, -.62], bend: -1 } } }));
  const pulse = 1 + Math.sin(t * 6) * .15;
  const g = ctx.createRadialGradient(hx, hy - 14, 2, hx, hy - 14, 60 * pulse); g.addColorStop(0, 'rgba(255,240,150,.95)'); g.addColorStop(1, 'rgba(255,240,150,0)'); ctx.fillStyle = g; ctx.fillRect(hx - 80, hy - 94, 160, 160);
  circle(ctx, hx, hy - 14, 7); fillStroke(ctx, '#fff0c8', 3);
  sparkle(ctx, hx + 40, hy - 60, 16 * pulse, clamp(lt * 2));
}

// 1 hook: "you were once a single cell, about the size of a full stop"
SHOTS.push({ start: 0, end: 3.2, tr: 'whip', draw(ctx, lt, t) {
  palmShot(ctx, lt, t, true, false);
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  if (lt > 1.5) { const k = pop(lt, 1.55, .22); ctx.save(); ctx.translate(540, 330); ctx.scale(k, k); text(ctx, 'you.', -40, 0, 170, '#fff', INK, 24, 'Lora', 700); circle(ctx, 120, 40, 22 + Math.sin(t * 6) * 3); fillStroke(ctx, '#ffe14d', 6); ctx.restore(); }
} });

// 2 belief: a baby just grows bigger (crossed out)
SHOTS.push({ start: 3.2, end: 5.52, tr: 'cut', draw(ctx, lt, t) {
  softBG(ctx, '#fff1c9', '#ffd49a', t);
  const hh = handheld(t, 3); ctx.translate(hh[0], hh[1]);
  const k = easeOut(clamp(lt / 1.4));
  drawStick(ctx, C(ME, { x: 260, y: 1180, s: 230, cols: PAL.yellow, face: { eyes: 'happy', mouth: 'smile' }, blush: true }));
  ctx.save(); ctx.translate(540, 900); line(ctx, -110, 0, 90, 0, 22); path(ctx, [[90, -45], [150, 0], [90, 45]]); fillStroke(ctx, INK, 0); ctx.restore();
  drawStick(ctx, C(ME, { x: 800, y: 1180, s: 230 + 260 * k, cols: PAL.yellow, face: { eyes: 'happy', mouth: 'smile' }, blush: true }));
  bigX(ctx, 540, 900, 300, pop(lt, 1.6, .2));
} });

// 3 turn: one cell must become hundreds of kinds
SHOTS.push({ start: 5.52, end: 9.12, tr: 'whip', draw(ctx, lt, t) {
  softBG(ctx, '#e9ddff', '#c9b4f5', t);
  const hh = handheld(t, 3); ctx.translate(hh[0], hh[1]);
  const spread = easeOut(clamp((lt - 1.6) / 1.4));
  const kinds = ['#ffb3c6', '#e8504a', '#ffd84a', '#8fd8ff', '#9ad97a', '#f2a65a', '#c9a2ff', '#ffffff'];
  for (let i = 0; i < 24; i++) {
    const a = i * 2.4, d = 120 + (i % 6) * 70; const x = 540 + Math.cos(a) * d * spread, y = 900 + Math.sin(a) * d * 1.3 * spread;
    if (spread > .02) drawCell(ctx, x, y, 44 * spread, { fill: kinds[i % 8], wob: 1, t: t + i, sx: i % 3 === 1 ? 1.5 : 1, sy: i % 3 === 2 ? 1.4 : 1, rot: a });
  }
  const r = 170 * (1 - spread * .7);
  drawCell(ctx, 540, 900, r, { fill: '#fff0c8', wob: 1, t, face: { look: Math.sin(t * 2), mouth: lt > 1.4 ? 'o' : 'smile' } });
  if (lt > 2.2) badge(ctx, 540, 330, '100s of kinds', pop(lt, 2.25), '#ffe14d', 84);
} });

// 4 sperm meets egg in the fallopian tube
SHOTS.push({ start: 9.12, end: 11.92, tr: 'cut', draw(ctx, lt, t) {
  softBG(ctx, '#ffe3ec', '#ffc2d4', t, false);
  const hh = handheld(t, 4); ctx.translate(hh[0], hh[1]);
  drawTube(ctx, t); specks(ctx, t, 20);
  const ex = 760, ey = 860; drawEgg(ctx, ex, ey, 150, t, clamp((lt - 2.1) * 3));
  const p = easeOut(clamp(lt / 2.2));
  for (let i = 0; i < 3; i++) { const lag = i * .25; const q = clamp(p - lag * .3); const sx = lerp(-80 - i * 60, ex - 170 - i * 140, q), sy = lerp(1250 + i * 50, ey + 40 + i * 70, q); drawSperm(ctx, sx, sy, .9 - i * .15, -.35 - i * .05, t + i); }
  if (lt > 2.1) { for (let i = 0; i < 8; i++) { const a = i / 8 * TAU; sparkle(ctx, ex + Math.cos(a) * 230, ey + Math.sin(a) * 230, 22, 1 - clamp((lt - 2.3) * 2)); } }
  ctx.setTransform(1, 0, 0, 1, 0, 0); badge(ctx, 540, 300, 'fallopian tube', pop(lt, 1.2), '#ffffff', 72, .03);
} });

// 5 23 + 23 = 46, that's the zygote
SHOTS.push({ start: 11.92, end: 16.88, tr: 'whip', draw(ctx, lt, t) {
  softBG(ctx, '#d7f0ff', '#9fd4f5', t);
  const hh = handheld(t, 3); ctx.translate(hh[0], hh[1]);
  const chromo = (x, y, s, col, seed) => { const R = rng(seed); for (let i = 0; i < 6; i++) { const cx = x + (R() - .5) * 150 * s, cy = y + (R() - .5) * 110 * s, a = R() * 3; ctx.save(); ctx.translate(cx, cy); ctx.rotate(a); ctx.scale(s, s); for (const sd of [-1, 1]) { ctx.save(); ctx.rotate(sd * .35); rrect(ctx, -11, -44, 22, 88, 11); fillStroke(ctx, col, 5); ctx.restore(); } ctx.restore(); } };
  const merge = easeIn(clamp((lt - 2.1) / .6));
  const lx = lerp(250, 540, merge), rx = lerp(830, 540, merge);
  if (merge < 1) {
    circle(ctx, lx, 900, 170); fillStroke(ctx, '#eef6ff', 8); chromo(lx, 900, 1, '#4a7de8', 3);
    circle(ctx, rx, 900, 170); fillStroke(ctx, '#fff0c8', 8); chromo(rx, 900, 1, '#e8507a', 5);
    badge(ctx, 250, 600, '23', pop(lt, .55), '#8fd8ff', 110); badge(ctx, 830, 600, '23', pop(lt, .75), '#ffb3c6', 110);
    if (lt > .9) text(ctx, '+', 540, 900, 150, '#fff', INK, 22, 'Poppins', 700);
  } else {
    const k = pop(lt, 2.7, .25);
    drawCell(ctx, 540, 920, 260 * k, { fill: '#fff0c8', nuc: null, wob: 1, t });
    ctx.save(); ctx.beginPath(); ctx.arc(540, 920, 250 * k, 0, TAU); ctx.clip(); chromo(470, 900, 1, '#4a7de8', 3); chromo(610, 940, 1, '#e8507a', 5); ctx.restore();
    if (lt > 2.75) badge(ctx, 540, 520, '46', pop(lt, 2.8, .22), '#ffe14d', 150);
    if (lt > 3.7) badge(ctx, 540, 1560, 'ZYGOTE', pop(lt, 3.76, .22), '#ffffff', 100, .03);
    if (lt > 2.7 && lt < 3.4) for (let i = 0; i < 10; i++) { const a = i / 10 * TAU; sparkle(ctx, 540 + Math.cos(a) * 330, 920 + Math.sin(a) * 330, 26, 1 - clamp((lt - 2.9) * 2)); }
  }
} });

// 6 it splits: 1, 2, 4, 8
SHOTS.push({ start: 16.88, end: 20.16, tr: 'cut', draw(ctx, lt, t) {
  softBG(ctx, '#e9ffe0', '#b9ecb0', t);
  const cam = 1 + lt * .03; ctx.translate(540, 900); ctx.scale(cam, cam); ctx.translate(-540, -900);
  const T2 = 18.24 - 16.88, T4 = 18.88 - 16.88, T8 = 19.6 - 16.88;
  const n = lt < T2 ? 1 : lt < T4 ? 2 : lt < T8 ? 4 : 8;
  const since = lt - (n === 1 ? 0 : n === 2 ? T2 : n === 4 ? T4 : T8);
  const sq = n > 1 ? 1 + .12 * Math.sin(clamp(since / .25) * Math.PI) : 1;
  ctx.save(); ctx.translate(540, 900); ctx.scale(sq, 2 - sq); ctx.translate(-540, -900); drawCluster(ctx, 540, 900, 260, n, t); ctx.restore();
  if (n > 1 && since < .3) { circle(ctx, 540, 900, 300 + 200 * since / .3); ctx.lineWidth = 24 * (1 - since / .3); ctx.strokeStyle = '#fff'; ctx.stroke(); }
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  const labels = { 1: '1 cell', 2: '2', 4: '4', 8: '8' };
  badge(ctx, 540, 1550, labels[n], n === 1 ? pop(lt, .1) : pop(since, 0, .18), '#ffe14d', 110);
  text(ctx, 'days after fertilization', 540, 300, 52, '#fff', INK, 12, 'Poppins', 700);
  badge(ctx, 540, 410, lt < T8 - .2 ? 'DAY 1' : 'DAY 3', 1, '#ffffff', 80, 0);
} });

// 7 day five: a hollow ball, the blastocyst
SHOTS.push({ start: 20.16, end: 23.28, tr: 'whip', draw(ctx, lt, t) {
  softBG(ctx, '#fff1c9', '#ffd49a', t);
  const hh = handheld(t, 3); ctx.translate(hh[0], hh[1]);
  const k = pop(lt, 0, .3); const R = 300 * k;
  // ring of cells round a hollow middle, an inner clump on one side
  circle(ctx, 540, 900, R); fillStroke(ctx, '#fff7df', 8);
  for (let i = 0; i < 26; i++) { const a = i / 26 * TAU; drawCell(ctx, 540 + Math.cos(a) * R * .9, 900 + Math.sin(a) * R * .9, 46 * k, { fill: '#ffd9a8', wob: 1, t: t + i, nuc: '#e0739a' }); }
  for (let i = 0; i < 7; i++) drawCell(ctx, 540 - R * .5 + (i % 3) * 40 * k, 900 - 60 * k + Math.floor(i / 3) * 45 * k, 34 * k, { fill: '#ffc08a', wob: 1, t: t + i * 2, nuc: '#d05a80' });
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  badge(ctx, 540, 380, 'DAY 5', pop(lt, .1), '#ffffff', 90, 0);
  if (lt > 1.6) badge(ctx, 540, 1480, 'blastocyst', pop(lt, 1.65), '#ffe14d', 96, .03);
} });

// 8 day seven: it burrows into the uterus wall
SHOTS.push({ start: 23.28, end: 26.16, tr: 'whip', draw(ctx, lt, t) {
  softBG(ctx, '#ffe3ec', '#ffc2d4', t, false); specks(ctx, t, 16);
  const hh = handheld(t, 3); ctx.translate(hh[0], hh[1]);
  const sink = easeInOut(clamp((lt - .8) / 1.8));
  const wallY = 1150;
  const by = lerp(560, wallY + 80, sink);
  drawWall(ctx, wallY, t, 0);
  ctx.save(); ctx.beginPath(); ctx.rect(-50, -50, W + 100, wallY + 30 + 2000 * 0); ctx.restore();
  // ball, then wall tissue folds over it
  drawCell(ctx, 540, by, 170, { fill: '#fff7df', hollow: '#ffe9c8', wob: 1, t });
  if (sink > .3) { ctx.save(); ctx.globalAlpha = clamp((sink - .3) * 2); ctx.beginPath(); ctx.moveTo(300, wallY + 20); ctx.quadraticCurveTo(540, wallY - 60 + 160 * sink, 780, wallY + 20); ctx.lineTo(780, wallY + 400); ctx.lineTo(300, wallY + 400); ctx.closePath(); ctx.fillStyle = 'rgba(232,88,126,.75)'; ctx.fill(); ctx.restore(); }
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  badge(ctx, 540, 330, 'DAY 7', pop(lt, .15), '#ffffff', 90, 0);
  if (lt > 1.4) badge(ctx, 540, 1620, 'uterus wall', pop(lt, 1.45), '#ffe14d', 88, .03);
} });
function easeInOut(x) { return ease(x); }

// 9 week three: three layers, and what each becomes
SHOTS.push({ start: 26.16, end: 32.88, tr: 'whip', draw(ctx, lt, t) {
  softBG(ctx, '#e9ddff', '#c9b4f5', t);
  const hh = handheld(t, 3); ctx.translate(hh[0], hh[1]);
  const T1 = 28.8 - 26.16, T2 = 30.08 - 26.16, T3 = 31.76 - 26.16;
  const rows = [[560, '#8fb8ff', T1], [860, '#ff8f8f', T2], [1160, '#ffd36a', T3]];
  rows.forEach(([y, col, t0], i) => {
    const k = easeOut(clamp((lt - .3 - i * .35) / .5));
    if (k <= 0) return;
    layerBand(ctx, y, 230, col, k);
    const on = lt > t0 - .05; const hl = on ? 1 + .06 * Math.sin(clamp((lt - t0) / .3) * Math.PI) : 1;
    if (on) { ctx.save(); ctx.translate(540, y); ctx.scale(hl, hl); ctx.translate(-540, -y); rrect(ctx, 100, y - 115, 880, 230, 50); ctx.lineWidth = 14; ctx.strokeStyle = '#fff'; ctx.stroke(); ctx.restore(); }
    const icons = [[iconHand, iconBrain], [iconMuscle, iconBone, iconBlood], [iconGut, iconLungs]][i];
    icons.forEach((fn, j) => { const q = pop(lt, t0 + j * .25, .22); if (q <= 0) return; const x = 540 + (j - (icons.length - 1) / 2) * 250; ctx.save(); ctx.translate(x, y); ctx.scale(q, q); fn(ctx, 0, 0, 1.25); ctx.restore(); });
  });
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  badge(ctx, 540, 300, 'WEEK 3', pop(lt, .1), '#ffffff', 90, 0);
} });

// 10 around day 22, a tiny heart starts to beat
SHOTS.push({ start: 32.88, end: 35.84, tr: 'cut', draw(ctx, lt, t) {
  softBG(ctx, '#2a0f24', '#5a1e3a', t, false);
  const beatT = 35.36 - 32.88; const on = lt > beatT - .3;
  const ph = on ? (lt - (beatT - .3)) * 2.2 : 0; const b = on ? Math.pow(Math.max(0, Math.sin(ph * TAU)), 6) : 0;
  const z = 1 + lt * .05; ctx.translate(540, 960); ctx.scale(z, z); ctx.translate(-540, -960);
  drawEmbryo(ctx, 600, 880, 2.2, t, { skin: '#ffc4b0', rot: .1 });
  const hx = 600 + 30 * 2.2 * Math.cos(.1) - 20 * 2.2 * Math.sin(.1), hy = 880 + 30 * 2.2 * Math.sin(.1) + 20 * 2.2 * Math.cos(.1);
  if (on) { const g = ctx.createRadialGradient(hx, hy, 10, hx, hy, 180); g.addColorStop(0, `rgba(255,80,100,${.5 * b + .2})`); g.addColorStop(1, 'rgba(255,80,100,0)'); ctx.fillStyle = g; ctx.fillRect(hx - 200, hy - 200, 400, 400); }
  drawHeart(ctx, hx, hy + 10, .9 + .35 * b);
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  badge(ctx, 540, 330, 'DAY 22', pop(lt, .3), '#ffe14d', 96, 0);
} });

// 11 week eight: three centimetres, then it's called a fetus
SHOTS.push({ start: 35.84, end: 42.72, tr: 'whip', draw(ctx, lt, t) {
  softBG(ctx, '#d7f0ff', '#9fd4f5', t);
  const hh = handheld(t, 3); ctx.translate(hh[0], hh[1]);
  const T3 = 39.2 - 35.84, TF = 42.08 - 35.84;
  const k = pop(lt, .1, .3);
  const parts = [[iconBrain, 230, 640], [iconHand, 850, 620], [iconLungs, 220, 1060], [iconBone, 860, 1060]];
  parts.forEach(([fn, x, y], j) => { const q = pop(lt, .5 + j * .3, .2) * (1 - clamp((lt - T3 + .4) * 3)); if (q <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(q, q); fn(ctx, 0, 0, 1.2); ctx.restore(); sparkle(ctx, x + 60, y - 60, 18, q); });
  drawEmbryo(ctx, 560, 820, 1.7 * k, t, { beat: Math.pow(Math.max(0, Math.sin(t * 2.4 * TAU)), 6) });
  // ruler slides in under it at "three centimetres"
  const rk = easeOut(clamp((lt - T3 + .3) / .5));
  if (rk > 0) { drawRuler(ctx, 540 - 300, 1150, 600, rk); ctx.save(); ctx.setLineDash([16, 14]); line(ctx, 260, 1130, 260, 560, 5, 'rgba(34,28,34,.5)'); line(ctx, 820, 1130, 820, 560, 5, 'rgba(34,28,34,.5)'); ctx.restore(); }
  if (lt > T3) badge(ctx, 540, 1580, '3 cm', pop(lt, T3 + .05), '#ffe14d', 110);
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  badge(ctx, 540, 300, 'WEEK 8', pop(lt, .1), '#ffffff', 90, 0);
  const flip = clamp((lt - TF + .1) / .25);
  const sc = Math.abs(Math.cos(flip * Math.PI));
  if (lt > 4.4) { ctx.save(); ctx.translate(540, 460); ctx.scale(1, Math.max(.02, sc)); text(ctx, flip < .5 ? 'embryo' : 'fetus', 0, 0, 120, flip < .5 ? '#fff' : '#ffe14d', INK, 20, 'Poppins', 700); ctx.restore(); }
} });

// 12 payoff: all of it, from one cell the size of a full stop
SHOTS.push({ start: 42.72, end: 46.2, tr: 'cut', draw(ctx, lt, t) {
  palmShot(ctx, lt, t, false, true);
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  const k = pop(lt, 1.3, .25); if (k > 0) { ctx.save(); ctx.translate(540, 330); ctx.scale(k, k); text(ctx, 'you.', -40, 0, 170, '#fff', INK, 24, 'Lora', 700); circle(ctx, 120, 40, 22 + Math.sin(t * 6) * 3); fillStroke(ctx, '#ffe14d', 6); ctx.restore(); }
  darkness(ctx, clamp((lt - 3.0) * 3));
} });
