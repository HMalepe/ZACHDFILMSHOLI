// ---------- reel: what if the dinosaurs never went extinct ----------
const C = (base, extra) => Object.assign({}, base, extra);
const handheld = (t, a = 4) => shake(t * .35, a, 1, 2);
const ME = { cols: PAL.blue, hat: 'none' };
const FRIEND = { cols: PAL.red, hat: 'none' };
const pop = (lt, t0, d = .2) => backOut(clamp((lt - t0) / d));
function warmBG(ctx, a = '#ffe9b8', b = '#ffc78a', t = 0) {
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, a); g.addColorStop(1, b); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  ctx.save(); ctx.translate(540, 700); ctx.rotate(t * .08); for (let i = 0; i < 14; i++) { ctx.rotate(TAU / 14); path(ctx, [[0, 0], [-120, 1700], [120, 1700]]); ctx.fillStyle = 'rgba(255,255,255,.14)'; ctx.fill(); } ctx.restore();
}
const SHOTS = [];

// 1 — hook: a roaring T. rex, a tiny human, frame one in action
SHOTS.push({ start: 0, end: 2.4, tr: 'whip', draw(ctx, lt, t) {
  const hh = handheld(t, 3), hk = shake(t * 3, 12, 3);
  const cam = { x: 540 + hh[0] + hk[0] - lt * 10, y: 980 + hh[1] + hk[1], z: 1.02 + lt * .05, r: 0 };
  jungleBG(ctx, t, cam, { ground: 1250 });
  applyCam(ctx, cam, 1);
  drawFern(ctx, 80, 1330, 220, t, 3); drawFern(ctx, 1010, 1300, 250, t, 4);
  drawRex(ctx, { x: 940, y: 1430, s: 540, flip: -1, t, open: .5 + .5 * Math.sin(lt * 12), shake: true, brow: .45, look: [-1, .3] });
  const tr = Math.sin(lt * 45) * 3;
  drawStick(ctx, C(ME, { x: 190 + tr, y: 1480, s: 340, face: { eyes: 'wide', mouth: 'o', browUp: 1, browAng: -.35, look: [.8, -.4] }, arms: { L: [2.5, .3], R: [2.5, .3] }, legs: { L: [.2, -.1], R: [.2, -.1] } }));
  sweat(ctx, 305, 1480 - 340 * .85, 28, clamp((lt - .3) * 4));
  if (lt < .9) { const k = pop(lt, 0, .15) * (1 - clamp((lt - .6) / .3)); ctx.save(); ctx.translate(420, 620); ctx.scale(k * .6, k * .6); burst(ctx, 0, 0, 210, 12, '#ffd23a', 7); ctx.restore(); }
} });

// 2 — "most people picture": thought bubble of a dino world, no humans
SHOTS.push({ start: 2.4, end: 5.88, tr: 'whip', draw(ctx, lt, t) {
  warmBG(ctx, '#ffe9b8', '#ffc78a', t);
  const hh = handheld(t, 3); const cam = { x: 540 + hh[0], y: 960 + hh[1], z: 1 + lt * .02, r: 0 };
  applyCam(ctx, cam, 1);
  thought(ctx, 540, 640, 940, 820, 540, 1350);
  ctx.save(); ctx.beginPath(); ctx.roundRect(540 - 470 + 12, 640 - 410 + 12, 940 - 24, 820 - 24, 280); ctx.clip();
  ctx.translate(540, 640);
  const g = ctx.createLinearGradient(0, -410, 0, 410); g.addColorStop(0, '#3ea6ee'); g.addColorStop(.6, '#d3f0fb'); g.addColorStop(1, '#d3f0fb'); ctx.fillStyle = g; ctx.fillRect(-470, -410, 940, 820);
  drawSun(ctx, 300, -230, 50, t, .8); drawCloud(ctx, -250, -250, 70, 3); hillLayer(ctx, 120, 120, 4, '#5cb86a', .3, '#d3f0fb', -500, 500);
  ctx.fillStyle = '#3f9e4f'; ctx.fillRect(-470, 180, 940, 240); ctx.fillStyle = 'rgba(255,255,255,.15)'; ctx.fillRect(-470, 180, 940, 8);
  drawPalm(ctx, -360, 200, 300, t, 2); drawPalm(ctx, 400, 190, 260, t, 5);
  drawBrachio(ctx, { x: 150 + Math.sin(lt * 1.1) * 20, y: 250, s: 250, t, ph: lt * 4, walk: true, pal: DINO.purple });
  drawRex(ctx, { x: -110 + Math.sin(lt * 1.3) * 18, y: 330, s: 260, t, ph: lt * 5, walk: true });
  if (lt > 2.7) { const k = pop(lt, 2.72, .2); ctx.save(); ctx.translate(-330, 330); ctx.scale(k, k); drawStick(ctx, C(FRIEND, { x: 0, y: 0, s: 190, face: { eyes: 'normal', mouth: 'smile' } })); ctx.restore(); }
  if (lt > 3.0) bigX(ctx, -330, 240, 150, pop(lt, 3.0, .18));
  ctx.restore();
  ctx.beginPath(); ctx.roundRect(540 - 470 + 12, 640 - 410 + 12, 940 - 24, 820 - 24, 280); ctx.lineWidth = 9; ctx.strokeStyle = INK; ctx.stroke();
  drawStick(ctx, C(ME, { x: 540, y: 1950, s: 600, headTilt: Math.sin(t * 1.5) * .04, face: { eyes: 'normal', mouth: 'smirk', look: [0, -.9], browAng: .2 }, arms: { L: [.3, -.1], R: { ik: [.03, -.62], bend: -1 } }, armLen: 1.1 }));
} });

// 3 — "they're half right"
SHOTS.push({ start: 5.88, end: 7.09, tr: 'cut', draw(ctx, lt, t) {
  warmBG(ctx, '#d7f0ff', '#9fd4f5', t);
  const cam = { x: 540, y: 960, z: 1 + lt * .04, r: 0 }; applyCam(ctx, cam, 1);
  const rock = Math.sin(lt * 7) * .06;
  drawStick(ctx, C(ME, { x: 540, y: 1700, s: 700, lean: rock * .4, headTilt: rock, face: { eyes: 'half', mouth: 'smirk', browAng: .2, browOne: 1 }, arms: { L: [1.4, .5 + rock * 3], R: [1.4, .5 - rock * 3] } }));
  card(ctx, 230, 760, 330, 330, '#fffaf0', -.06); card(ctx, 850, 760, 330, 330, '#fffaf0', .06);
  checkMark(ctx, 230, 760, 190, pop(lt, .35, .2));
  const q = pop(lt, .65, .2); ctx.save(); ctx.translate(850, 760); ctx.scale(q, q); text(ctx, '?', 0, 8, 300, '#f2a02a', INK, 28, 'Poppins', 700); ctx.restore();
} });

// 4a — 66 million years ago, the asteroid
SHOTS.push({ start: 7.09, end: 10.4, tr: 'cut', draw(ctx, lt, t) {
  drawSpace(ctx, t);
  const hh = handheld(t, 4); const sh = lt > 3.1 ? shake(t * 4, 18, 3) : [0, 0];
  const cam = { x: 540 + hh[0] + sh[0], y: 960 + hh[1] + sh[1], z: 1 + lt * .03, r: 0 }; applyCam(ctx, cam, 1);
  const ex = 700, ey = 1250, er = 400;
  drawEarth(ctx, ex, ey, er, t);
  const p = easeIn(clamp((lt - 1.5) / 1.78)); const mx = ex + er * .28, my = ey + er * .08;
  const sx = 40, sy = 220; const ax = lerp(sx, mx, p), ay = lerp(sy, my, p);
  if (lt > 1.4 && p < 1) drawAsteroid(ctx, ax, ay, lerp(40, 70, p), Math.atan2(my - sy, mx - sx), t, 1);
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  const n = Math.round(easeOut(clamp((lt - .25) / 1.2)) * 66);
  text(ctx, `${n} MILLION`, 540, 330, 130, '#ffe14d', INK, 22, 'Poppins', 700);
  text(ctx, 'YEARS AGO', 540, 470, 104, '#ffffff', INK, 20, 'Poppins', 700);
  lineCover(ctx, (lt - 3.2) * 6);
} });

// 4b — impact, then 3/4 of species gone
SHOTS.push({ start: 10.4, end: 13.92, tr: 'whip', draw(ctx, lt, t) {
  if (lt < 1.6) {
    const sh = shake(t * 5, 26 * Math.max(0, 1 - lt * .8), 3);
    const cam = { x: 540 + sh[0], y: 980 + sh[1], z: 1.04, r: sh[0] * .0006 };
    jungleBG(ctx, t, cam, { ground: 1250, skyTop: '#c8341c', skyBot: '#ffc063', sun: false });
    applyCam(ctx, cam, 1);
    const k = clamp(lt / .9);
    drawRex(ctx, { x: 560 + k * -60, y: 1440, s: 500, flip: -1, t, open: .8, eye: lt > .5 ? 'x' : 'wide', lean: lt > .5 ? -.35 * clamp((lt - .5) * 3) : 0, look: [1, 0] });
    ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalCompositeOperation = 'screen';
    const R = rng(4); ctx.fillStyle = 'rgba(255,140,40,.35)'; ctx.fillRect(0, 0, W, H); ctx.restore();
    ctx.save(); applyCam(ctx, cam, 1); ctx.beginPath(); ctx.ellipse(1250 - lt * 1500, 1250, lt * 700 + 20, lt * 900 + 20, 0, 0, TAU); ctx.lineWidth = 40 * (1 - clamp(lt / 1.6)); ctx.strokeStyle = 'rgba(255,255,255,.8)'; ctx.stroke(); ctx.restore();
    for (let i = 0; i < 6; i++) puff(ctx, 140 + i * 210 + lt * 120, 1330 + (i % 2) * 90, 120 + lt * 120, t, '#e8d3b0', 20 + i, clamp(lt * 1.2) * (1 - clamp((lt - 1.1) * 2)));
    lineCover(ctx, 1 - lt * 2.5);
  } else {
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#2a0f24'); g.addColorStop(1, '#7a2a2e'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
    const lk = lt - 1.6;
    const cols = 5, rows = 4, gap = 190, ox = 540 - (cols - 1) * gap / 2, oy = 700;
    const kill = i => 1.82 + (i * 7 % 20) * .055;  // staggered: 15 of 20 vanish around "three quarters"
    for (let i = 0; i < 20; i++) {
      const cx = ox + (i % cols) * gap, cy = oy + Math.floor(i / cols) * gap, hue = (i * 47) % 360;
      const survivor = (i * 7 % 20) >= 15; const dead = !survivor && lt > kill(i);
      const sc = pop(lt, 1.7 + i * .02, .2) * (dead ? 1 - clamp((lt - kill(i)) * 6) * .25 : 1);
      ctx.save(); ctx.translate(cx, cy); ctx.scale(sc, sc);
      if (survivor && lt > 2.6) { circle(ctx, 0, 0, 92 + Math.sin(t * 6 + i) * 4); ctx.fillStyle = 'rgba(255,240,120,.35)'; ctx.fill(); }
      circle(ctx, 0, 0, 70); fillStroke(ctx, dead ? '#8a8490' : `hsl(${hue},75%,60%)`, 8);
      dinoEye(ctx, -24, -8, 15, dead ? 'x' : 'normal'); dinoEye(ctx, 24, -8, 15, dead ? 'x' : 'normal');
      ctx.beginPath(); if (dead) { ctx.moveTo(-18, 30); ctx.lineTo(18, 30); } else ctx.arc(0, 18, 20, .2, Math.PI - .2); ctx.lineWidth = 7; ctx.strokeStyle = INK; ctx.lineCap = 'round'; ctx.stroke();
      ctx.restore();
    }
    const pk = pop(lt, 2.2, .22); ctx.save(); ctx.translate(540, 330); ctx.scale(pk, pk); text(ctx, '75% GONE', 0, 0, 150, '#ffe14d', INK, 26, 'Poppins', 700); ctx.restore();
  }
} });

// 5 — a hit in deep ocean: milder
SHOTS.push({ start: 13.92, end: 19.12, tr: 'whip', draw(ctx, lt, t) {
  drawSpace(ctx, t, '#143a6e');
  const hh = handheld(t, 3); const cam = { x: 540 + hh[0], y: 960 + hh[1], z: 1 + lt * .012, r: 0 }; applyCam(ctx, cam, 1);
  const ex = 280, ey = 900, er = 260; drawEarth(ctx, ex, ey, er, t);
  const mx = ex + er * .28, my = ey + er * .08; const pulse = 1 + Math.sin(t * 8) * .08;
  circle(ctx, mx, my, 34 * pulse); ctx.fillStyle = 'rgba(255,60,30,.75)'; ctx.fill(); circle(ctx, mx, my, 16); ctx.fillStyle = '#ffe14d'; ctx.fill();
  const ox = ex - er * .22, oy = ey + er * .5;
  const p = easeIn(clamp((lt - 1.2) / .78)); const sx = 40, sy = 120;
  if (lt > 1.15 && p < 1) drawAsteroid(ctx, lerp(sx, ox, p), lerp(sy, oy, p), 34, Math.atan2(oy - sy, ox - sx), t, 1);
  if (lt > 1.98) { const k = lt - 1.98; for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + (i - 4.5) * .22; circle(ctx, ox + Math.cos(a) * k * 190, oy + Math.sin(a) * k * 190 + k * k * 160, Math.max(.1, 12 * (1 - k * .5))); ctx.fillStyle = '#bfe8ff'; ctx.fill(); } ctx.beginPath(); ctx.ellipse(ox, oy, 30 + k * 150, 12 + k * 50, 0, 0, TAU); ctx.lineWidth = 8 * Math.max(0, 1 - k); ctx.strokeStyle = 'rgba(220,245,255,.9)'; ctx.stroke(); }
  // two thermometers: land vs ocean
  const hot = easeOut(clamp((lt - .2) / 1.0)) * .95, mild = easeOut(clamp((lt - 3.35) / .9)) * .36;
  thermo(ctx, 720, 1130, 560, hot, '#e8392f'); thermo(ctx, 920, 1130, 560, lt > 3.3 ? mild : 0, '#2fb5d6');
  text(ctx, 'LAND', 720, 500, 40, '#fff', INK, 9, 'Poppins', 700); text(ctx, 'OCEAN', 920, 500, 40, '#fff', INK, 9, 'Poppins', 700);
  if (lt > 3.5) { const k = pop(lt, 3.5, .2); ctx.save(); ctx.translate(820, 400); ctx.scale(k, k); text(ctx, 'MILDER', 0, 0, 78, '#ffe14d', INK, 16, 'Poppins', 700); ctx.restore(); }
} });

// 6 — dinosaurs keep the big jobs, mammals stay small
SHOTS.push({ start: 19.12, end: 23.92, tr: 'whip', draw(ctx, lt, t) {
  const hh = handheld(t, 3); const zk = ease(clamp((lt - 2.5) / 1.8));
  const cam = { x: lerp(540, 430, zk) + hh[0], y: lerp(980, 1180, zk) + hh[1], z: lerp(1.0, 1.55, zk), r: 0 };
  jungleBG(ctx, t, cam, { ground: 1250 });
  applyCam(ctx, cam, 1);
  drawFern(ctx, 60, 1330, 240, t, 3); drawFern(ctx, 1030, 1320, 240, t, 6);
  drawBrachio(ctx, { x: 990, y: 1320, s: 470, flip: -1, t, ph: lt * 3.2, walk: true, pal: DINO.purple });
  const rx = lerp(900, 720, ease(clamp(lt / 4.7)));
  drawRex(ctx, { x: rx, y: 1470, s: 600, flip: -1, t, ph: lt * 4, walk: true, open: lt > .2 && lt < 1.2 ? .8 : (lt > 2.8 ? .5 + .5 * Math.sin(lt * 9) : .1), brow: .4, look: [-.5, .8] });
  if (lt > 2.9) { const k = pop(lt, 2.92, .2); drawShrew(ctx, { x: 300, y: 1560, s: 200 * k, t, eye: 'wide', look: [.3, -.9], hop: lt > 4.0 ? Math.abs(Math.sin(lt * 14)) * 24 : 0 }); sweat(ctx, 410, 1560 - 130, 22, clamp((lt - 3.3) * 3)); }
  if (lt > 2.9 && lt < 3.5) { const k = pop(lt, 2.9, .15) * (1 - clamp((lt - 3.2) / .3)); ctx.save(); ctx.translate(330, 1300); ctx.scale(k * .5, k * .5); burst(ctx, 0, 0, 180, 10, '#fff', 3); ctx.restore(); }
} });

// 7 — no whales, no horses, probably no humans
SHOTS.push({ start: 23.92, end: 27.12, tr: 'whip', draw(ctx, lt, t) {
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  const g = ctx.createRadialGradient(540, 760, 80, 540, 900, 1300); g.addColorStop(0, '#3cc3d6'); g.addColorStop(1, '#126a86'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  const cam = { x: 540, y: 960, z: 1 + lt * .015, r: 0 }; applyCam(ctx, cam, 1);
  const items = [[200, .05, 'whale', .03, .62], [540, .0, 'horse', .83, 1.42], [880, -.05, 'human', 2.33, 2.83]];
  items.forEach(([x, rot, kind, tIn, tX], i) => {
    const k = pop(lt, tIn, .22); if (k <= 0) return;
    ctx.save(); ctx.translate(x, 780); ctx.scale(k, k); ctx.rotate(rot);
    card(ctx, 0, 0, 320, 480, '#fffaf0', 0);
    if (kind === 'whale') drawWhale(ctx, 0, 80, 170, t);
    if (kind === 'horse') drawHorse(ctx, -20, 140, 190, t);
    if (kind === 'human') { drawStick(ctx, C(FRIEND, { x: 0, y: 150, s: 230, shadow: false, face: { eyes: 'normal', mouth: 'smile' } })); const q = pop(lt, 1.95, .2) * (1 - clamp((lt - 2.8) * 6)); ctx.save(); ctx.translate(100, -150); ctx.scale(q, q); text(ctx, '?', 0, 0, 170, '#f2a02a', INK, 20, 'Poppins', 700); ctx.restore(); }
    if (lt > tX) { const kx = pop(lt, tX, .12); bigX(ctx, 0, 30, 230, kx); }
    ctx.restore();
    if (lt > tX && lt < tX + .35) { const f = 1 - (lt - tX) / .35; ctx.save(); ctx.translate(x, 800); ctx.scale(1 + (1 - f) * .4, 1 + (1 - f) * .4); ctx.globalAlpha = f * .6; burst(ctx, 0, 0, 220, 10, '#fff', 2 + i); ctx.restore(); }
  });
} });

// 8 — "but they wouldn't have stayed the same": a feather crest sprouts
SHOTS.push({ start: 27.12, end: 28.69, tr: 'whip', draw(ctx, lt, t) {
  const hh = handheld(t, 3); const cam = { x: 540 + hh[0], y: 980 + hh[1], z: 1.05 + lt * .08, r: 0 };
  jungleBG(ctx, t, cam, { ground: 1250, skyTop: '#7a6bd0', skyBot: '#ffd3a8' });
  applyCam(ctx, cam, 1);
  const crest = pop(lt, .55, .3);
  drawRex(ctx, { x: 190, y: 1520, s: 720, t, open: lt > 1.1 ? .35 : 0, look: [.2, -.3], headTilt: -.06, crest, brow: .15 });
  const sa = kf(lt, [[1.05, 0], [1.2, 1], [1.6, 0]]);
  sparkle(ctx, 660, 600, 90 * sa, sa); sparkle(ctx, 900, 840, 60 * sa, sa);
  lineCover(ctx, kf(lt, [[1.0, 0], [1.1, .9], [1.45, 0]]));
} });

// 9 — 66 million years of evolution: rex -> feathered raptor -> early bird -> songbird
SHOTS.push({ start: 28.69, end: 33.28, tr: 'whip', draw(ctx, lt, t) {
  const pz = ease(clamp((lt - .3) / 3.9));
  const cam = { x: lerp(480, 1860, pz), y: 960, z: 1, r: 0 };
  ctx.setTransform(1, 0, 0, 1, 0, 0); const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#9fd8ff'); g.addColorStop(1, '#e6f6ff'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  applyCam(ctx, cam, .3); hillLayer(ctx, 1150, 170, 6, '#8fd49a', .3, '#e6f6ff', -400, 3000);
  applyCam(ctx, cam, 1);
  const gg = ctx.createLinearGradient(0, 1250, 0, 2300); gg.addColorStop(0, '#6fcf6f'); gg.addColorStop(1, '#2f8f4a'); ctx.fillStyle = gg; ctx.fillRect(-800, 1250, 4600, 1300);
  const xs = [300, 900, 1500, 2100];
  for (let i = 0; i < 4; i++) { drawFern(ctx, xs[i] + 330, 1340, 220, t, 3 + i); line(ctx, xs[i], 1560, xs[i], 1640, 8); }
  line(ctx, -400, 1640, 3000, 1640, 10);
  const ap = i => pop(lt, .25 + i * 1.0, .25);
  const k0 = ap(0), k1 = ap(1), k2 = ap(2), k3 = ap(3);
  if (k0 > 0) drawRex(ctx, { x: xs[0] - 140, y: 1500, s: 380 * k0, t, ph: lt * 5, walk: lt < 1.2, pal: DINO.rex });
  if (k1 > 0) drawBird(ctx, { x: xs[1], y: 1500, s: 420 * k1, t, m: 0, ph: lt * 6, walk: true, pal: DINO.orange });
  if (k2 > 0) drawBird(ctx, { x: xs[2], y: 1500, s: 440 * k2, t, m: .55, hop: Math.abs(Math.sin(lt * 5)) * 20, flap: Math.sin(lt * 10) * .25, pal: DINO.teal });
  if (k3 > 0) drawBird(ctx, { x: xs[3], y: 1500, s: 480 * k3, t, m: 1, hop: Math.abs(Math.sin(lt * 5 + 1)) * 26, flap: Math.sin(lt * 14) * .35, sing: lt > 3.6 ? .5 + .5 * Math.sin(lt * 14) : 0, pal: DINO.robin });
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  const yrs = Math.round(66 * (1 - clamp((lt - .1) / 4.1)));
  text(ctx, yrs > 0 ? `${yrs} MILLION YEARS` : 'TODAY', 540, 330, yrs > 0 ? 96 : 130, '#ffffff', INK, 20, 'Poppins', 700);
  const bw = 800, bx = 540 - bw / 2; rrect(ctx, bx, 440, bw, 26, 13); fillStroke(ctx, '#fff', 6); ctx.save(); rrect(ctx, bx, 440, bw, 26, 13); ctx.clip(); ctx.fillStyle = '#ffb02e'; ctx.fillRect(bx, 440, bw * clamp((lt - .1) / 4.1), 26); ctx.restore();
} });

// 10a — the ice age arrives: big warm-weather dinosaurs struggle
SHOTS.push({ start: 33.28, end: 37.44, tr: 'whip', draw(ctx, lt, t) {
  const a = ease(clamp((lt - .4) / 2.0)), fr = ease(clamp((lt - 1.4) / 2.0));
  const hh = handheld(t, 3 + a * 3); const cam = { x: 540 + hh[0], y: 980 + hh[1], z: 1.02 + lt * .02, r: 0 };
  iceBG(ctx, t, cam, a, { ground: 1250 });
  applyCam(ctx, cam, 1);
  const shiv = Math.sin(t * 55) * 4 * fr * (lt < 3.4 ? 1 : .3);
  drawBrachio(ctx, { x: 960 + shiv, y: 1330, s: 470, flip: -1, t, frost: fr, neckDrop: fr * .45, neckBend: -fr * .25, eye: fr > .6 ? 'squint' : 'normal', pal: DINO.purple });
  drawRex(ctx, { x: 640 + shiv, y: 1470, s: 560, flip: -1, t, frost: fr, wag: false, open: .25 * (1 - fr), eye: fr > .5 ? 'squint' : 'normal', brow: -.2 + fr * .3, headTilt: fr * .12, look: [-.5, .3] });
  if (fr > .5) for (let i = 0; i < 3; i++) sweat(ctx, 330 + i * 40, 1010 + ((t * 120 + i * 50) % 80), 14, 0);
  snowfall(ctx, t, .25 + a * .9, 80);
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = `rgba(150,200,255,${a * .12})`; ctx.fillRect(0, 0, W, H); ctx.restore();
} });

// 10b — small feathered ones survive
SHOTS.push({ start: 37.44, end: 39.36, tr: 'whip', draw(ctx, lt, t) {
  const hh = handheld(t, 3); const cam = { x: 540 + hh[0], y: 980 + hh[1], z: 1.05 - lt * .02, r: 0 };
  iceBG(ctx, t, cam, 1, { ground: 1250 });
  applyCam(ctx, cam, 1);
  drawRex(ctx, { x: 260, y: 1330, s: 300, flip: -1, t, frost: 1, wag: false, eye: 'x', shadow: false });
  drawBird(ctx, { x: 640, y: 1500, s: 620, t, m: .5, puff: 1, hop: Math.abs(Math.sin(lt * 6)) * 14, flap: Math.sin(lt * 9) * .15, eye: lt > .5 ? 'happy' : 'normal', pal: DINO.teal, shadow: true });
  const gl = ctx.createRadialGradient(640, 1250, 20, 640, 1250, 520); gl.addColorStop(0, 'rgba(255,200,90,.35)'); gl.addColorStop(1, 'rgba(255,170,60,0)'); ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = gl; ctx.fillRect(100, 750, 1100, 1000); ctx.restore();
  const sa = kf(lt, [[.35, 0], [.55, 1], [1.2, 0]]); sparkle(ctx, 800, 1060, 60 * sa, sa);
  snowfall(ctx, t, .8, 60);
} });

// 11 — the twist: birds are dinosaurs
SHOTS.push({ start: 39.36, end: 41.84, tr: 'whip', draw(ctx, lt, t) {
  const hh = handheld(t, 3); const zz = ease(clamp(lt / 2.4));
  const cam = { x: 540 + hh[0] - zz * 40, y: 960 + hh[1] + zz * 60, z: 1 + zz * .12, r: 0 };
  jungleBG(ctx, t, cam, { ground: 1900, sun: [880, 240, 80], skyTop: '#4fb2f0' });
  applyCam(ctx, cam, 1);
  ctx.beginPath(); ctx.moveTo(-200, 1500); ctx.quadraticCurveTo(540, 1560, 1300, 1480); ctx.lineWidth = 70; ctx.lineCap = 'round'; ctx.strokeStyle = INK; ctx.stroke(); ctx.lineWidth = 52; ctx.strokeStyle = '#a86b3c'; ctx.stroke();
  for (const [x, y, r] of [[80, 1450, 70], [1000, 1440, 80], [-60, 1530, 60]]) { circle(ctx, x, y, r); fillStroke(ctx, '#4fae5c', 8); }
  const gk = clamp((lt - 1.45) / .4);
  if (gk > 0) { ctx.save(); ctx.globalAlpha = .5 * gk; drawRex(ctx, { x: 420, y: 1620, s: 620, t, open: .7, shadow: false, shake: true, brow: .4 }); ctx.restore(); }
  drawBird(ctx, { x: 560, y: 1500, s: 560, t, m: 1, sing: lt > 1.45 ? .6 : 0, eye: 'normal', look: [.6, 0], hop: 0, flap: lt > 1.45 ? Math.sin(t * 16) * .15 : 0, pal: DINO.robin });
  const f = kf(lt, [[1.45, 1], [1.8, 0]]); lineCover(ctx, f > 0 && lt > 1.45 ? f * .8 : 0);
  const sa = kf(lt, [[1.5, 0], [1.7, 1], [2.2, 0]]); sparkle(ctx, 860, 720, 90 * sa, sa);
} });

// 12 — finale: a bird, a window, a very old family
SHOTS.push({ start: 41.84, end: 45.9, tr: 'cut', draw(ctx, lt, t) {
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  ctx.fillStyle = '#f7dcb4'; ctx.fillRect(0, 0, W, H);
  const hh = handheld(t, 2); const cam = { x: 540 + hh[0], y: 960 + hh[1], z: 1.12 - ease(clamp(lt / 4)) * .1, r: 0 }; applyCam(ctx, cam, 1);
  // window with sunrise
  const wx = 700, wy = 640, ww = 560, wh = 700;
  ctx.save(); rrect(ctx, wx - ww / 2, wy - wh / 2, ww, wh, 20); ctx.clip();
  const sg = ctx.createLinearGradient(0, wy - wh / 2, 0, wy + wh / 2); sg.addColorStop(0, '#ff9f6a'); sg.addColorStop(.6, '#ffe29a'); sg.addColorStop(1, '#bde8ff'); ctx.fillStyle = sg; ctx.fillRect(wx - ww / 2, wy - wh / 2, ww, wh);
  drawSun(ctx, wx + 40, wy + 150, 70, t, .8); hillLayer(ctx, wy + 280, 90, 4, '#5cb86a', .15, '#ffe29a', wx - 400, wx + 400);
  drawCloud(ctx, wx - 120, wy - 200, 80, 2);
  ctx.restore();
  rrect(ctx, wx - ww / 2, wy - wh / 2, ww, wh, 20); ctx.lineWidth = 26; ctx.strokeStyle = '#8a5a30'; ctx.stroke(); ctx.lineWidth = 8; ctx.strokeStyle = INK; ctx.stroke();
  line(ctx, wx, wy - wh / 2, wx, wy + wh / 2, 18, '#8a5a30'); line(ctx, wx - ww / 2, wy, wx + ww / 2, wy, 18, '#8a5a30');
  rrect(ctx, wx - ww / 2 - 40, wy + wh / 2 - 6, ww + 80, 44, 10); fillStroke(ctx, '#a8703a', 8);
  // bird on the sill, facing the sleeper
  const sing = lt > 1.9 ? .5 + .5 * Math.sin(lt * 15) : 0;
  drawBird(ctx, { x: wx - 20, y: wy + wh / 2 - 4, s: 330, flip: -1, t, m: 1, sing, flap: sing ? Math.sin(t * 15) * .08 : 0, hop: sing ? Math.abs(Math.sin(lt * 7.5)) * 8 : 0, eye: 'normal', look: [.6, 0], shadow: false, pal: DINO.robin });
  if (lt > 1.9) for (let i = 0; i < 4; i++) { const k = ((lt - 1.9) * .7 + i * .25) % 1; music_note(ctx, wx - 230 - k * 190, wy + wh / 2 - 330 - k * 120 + Math.sin(k * 8 + i) * 18, 36 + i % 2 * 12, ['#ff6a8a', '#ffd23a', '#5ad0ff', '#7ae08a'][i], -.3 + Math.sin(k * 6) * .3, Math.sin(k * Math.PI)); }
  // bed + person waking up
  rrect(ctx, 20, 1380, 500, 120, 30); fillStroke(ctx, '#7a4a2c', 8); rrect(ctx, 60, 1220, 120, 190, 40); fillStroke(ctx, '#f2f2f8', 8);
  rrect(ctx, -40, 1500, 620, 600, 0); fillStroke(ctx, '#5a3a22', 8);
  const wake = ease(clamp((lt - 1.2) / .9)), stretch = ease(clamp((lt - 2.3) / .6));
  drawStick(ctx, C(ME, { x: 290, y: 1560, s: 430, shadow: false, headTilt: -.05 * wake, face: lt < 2.3 ? { eyes: wake > .5 ? 'half' : 'happy', mouth: 'flat', look: [.8, 0] } : { eyes: 'happy', mouth: 'grin', browAng: .1 }, arms: stretch > 0 ? { L: [lerp(.3, 2.6, stretch), .3], R: [lerp(.3, 2.6, stretch), .3] } : { L: [.3, -.1], R: [.3, -.1] } }));
  ctx.beginPath(); ctx.roundRect(10, 1430, 540, 330, 40); fillStroke(ctx, '#7ec8e3', 8);
  ctx.save(); ctx.beginPath(); ctx.roundRect(10, 1430, 540, 330, 40); ctx.clip(); ctx.fillStyle = 'rgba(255,255,255,.28)'; for (let i = 0; i < 5; i++) ctx.fillRect(10 + i * 120, 1430, 40, 330); ctx.restore();
  const sa = kf(lt, [[2.3, 0], [2.45, 1], [2.9, 0]]); sparkle(ctx, 360, 1020, 60 * sa, sa);
} });
