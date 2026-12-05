// ---------- reel: campfire stories, Dyatlov Pass 1959 ----------
const C = (base, extra) => Object.assign({}, base, extra);
const handheld = (t, a = 4) => shake(t * .35, a, 1, 2);
const pop = (lt, t0, d = .2) => backOut(clamp((lt - t0) / d));
const SHOTS = [];
const CREW = [
  { cols: PAL.red, x: 250, flip: 1 }, { cols: PAL.green, x: 830, flip: -1 }, { cols: PAL.purple, x: 410, flip: 1, back: true }, { cols: PAL.yellow, x: 680, flip: -1, back: true },
];
// the recurring campfire set: friends round a fire, firelight on faces
function campScene(ctx, lt, t, o = {}) {
  nightSky(ctx, t, { mx: 860, my: 260 });
  const hh = handheld(t, 3); const z = (o.z || 1) + lt * (o.push || .03);
  ctx.translate(540 + hh[0], 1000 + hh[1]); ctx.scale(z, z); ctx.translate(-540, -1000);
  cedar(ctx, 90, 1060, .9, t, '#0f2a24'); cedar(ctx, 990, 1040, 1.0, t, '#0f2a24'); cedar(ctx, 760, 980, .6, t, '#123129');
  ctx.beginPath(); ctx.ellipse(540, 1250, 900, 220, 0, 0, TAU); ctx.fillStyle = '#1c2340'; ctx.fill();
  const fp = o.fire == null ? 1 : o.fire;
  const scared = o.scared || 0;
  CREW.filter(c => c.back).forEach(c => drawStick(ctx, { x: c.x, y: 1090, s: 300, hat: 'none', belt: false, cols: c.cols, flip: c.flip, face: { eyes: scared > .5 ? 'wide' : 'normal', mouth: scared > .5 ? 'o' : 'flat', look: [-c.flip * .7, .2] }, arms: { L: [.7, -.6], R: [.7, -.6] }, legs: { L: [.3, -.5], R: [.3, -.5] } }));
  campfire(ctx, 540, 1150, .9, t, fp);
  CREW.filter(c => !c.back).forEach((c, i) => drawStick(ctx, { x: c.x, y: 1230, s: 420, hat: 'none', belt: false, cols: c.cols, flip: c.flip, lean: -.04 * c.flip,
    face: { eyes: scared > .5 ? 'wide' : 'normal', mouth: (o.talk && i === 0) ? (Math.sin(t * 14) > 0 ? 'o' : 'flat') : scared > .5 ? 'o' : 'smile', look: [-c.flip * .8, .1], browUp: scared, browAng: scared ? -.3 : 0 },
    arms: { L: [.6, -1.0], R: (o.talk && i === 0) ? [1.6 + Math.sin(t * 3) * .3, -.4] : [.6, -1.0] }, legs: { L: [.25, -.4], R: [.25, -.4] } }));
  // firelight wash over everything
  if (fp > 0) { ctx.save(); ctx.globalCompositeOperation = 'overlay'; const g = ctx.createRadialGradient(540, 1100, 50, 540, 1100, 800); g.addColorStop(0, `rgba(255,150,50,${.45 * fp})`); g.addColorStop(1, 'rgba(255,150,50,0)'); ctx.fillStyle = g; ctx.fillRect(-200, 0, W + 400, H); ctx.restore(); }
}

// 1 the fire: "nobody knows exactly what happened on that mountain"
SHOTS.push({ start: 0, end: 3.6, tr: 'whip', draw(ctx, lt, t) {
  campScene(ctx, lt, t, { z: 1.15, push: .05, talk: true });
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  const k = pop(lt, .4, .3); if (k > 0) { ctx.save(); ctx.translate(540, 330); ctx.scale(k, k); text(ctx, 'campfire stories', 0, 0, 78, '#ffcf7a', INK, 16, 'Lora', 700); ctx.restore(); }
} });

// 2 February 1959: ten skiers head into the Urals
SHOTS.push({ start: 3.6, end: 8.96, tr: 'cut', draw(ctx, lt, t) {
  nightSky(ctx, t, { top: '#0a1430', mid: '#2a3f74', bot: '#5a6fa6', mx: 250, my: 280 });
  const cam = 1 + lt * .02; ctx.translate(540, 960); ctx.scale(cam, cam); ctx.translate(-540, -960);
  ridge(ctx, 900, 380, 4, '#3a4c80'); const y2 = ridge(ctx, 1080, 300, 9, '#566aa0');
  snowGround(ctx, 1150, '#d6e1f5');
  for (let i = 0; i < 10; i++) { const x = 1150 - lt * 90 - i * 95; skier(ctx, x, 1150 + Math.sin(i) * 8, 150, t, { ph: i, flip: -1, cols: [PAL.red, PAL.blue, PAL.green, PAL.yellow, PAL.purple][i % 5] }); }
  snowfall(ctx, t, 50, 1.2);
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  badge(ctx, 540, 470, 'FEB 1959', pop(lt, .6), '#ffffff', 96, 0);
  if (lt > 1.7) badge(ctx, 540, 610, '10 skiers', pop(lt, 1.72), '#ffe14d', 78, .03);
} });

// 3 one turns back, sick
SHOTS.push({ start: 8.96, end: 12.08, tr: 'whip', draw(ctx, lt, t) {
  nightSky(ctx, t, { top: '#0a1430', mid: '#2a3f74', bot: '#5a6fa6', moon: false });
  const hh = handheld(t, 3); ctx.translate(hh[0], hh[1]);
  ridge(ctx, 950, 320, 9, '#566aa0'); snowGround(ctx, 1150, '#d6e1f5');
  for (let i = 0; i < 9; i++) skier(ctx, 520 - lt * 60 - i * 75, 1120, 110, t, { ph: i, flip: -1, sil: '#2a3560' });
  const tb = easeOut(clamp((lt - .5) / 2.2));
  skier(ctx, 640 + tb * 300, 1180, 260, t * .7, { flip: 1, cols: PAL.blue, face: { eyes: 'half', mouth: 'frown', look: [-.6, 0] } });
  sweat(ctx, 640 + tb * 300 + 70, 1180 - 260 * .88, 22, 1);
  if (lt > 1.9) { ctx.setTransform(1, 0, 0, 1, 0, 0); badge(ctx, 540, 420, 'the lucky one', pop(lt, 1.95), '#ffe14d', 80, .03); }
} });

// 4 the other nine pitch their tent on a bare slope
SHOTS.push({ start: 12.08, end: 15.36, tr: 'cut', draw(ctx, lt, t) {
  nightSky(ctx, t, { mx: 820, my: 300 });
  const z = 1 + lt * .03; ctx.translate(540, 1000); ctx.scale(z, z); ctx.translate(-540, -1000);
  ctx.beginPath(); ctx.moveTo(-60, 2100); ctx.lineTo(-60, 760); ctx.lineTo(1140, 1220); ctx.lineTo(1140, 2100); ctx.closePath(); fillStroke(ctx, '#d6e1f5', 8);
  ctx.save(); ctx.translate(520, 1020); ctx.rotate(.37); tent(ctx, 0, 0, .9, {}); ctx.restore();
  for (let i = 0; i < 9; i++) { const ang = .37; drawStick(ctx, { x: 150 + i * 95, y: 900 + i * 95 * .39 + 90, s: 120, hat: 'none', belt: false, sil: '#1c2550', alpha: .9 }); }
  snowfall(ctx, t, 80, 2.0, 7);
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  badge(ctx, 540, 420, '9', pop(lt, .3), '#ffe14d', 120, 0);
} });

// 5 weeks later: tent cut open from the inside, boots still in it
SHOTS.push({ start: 15.36, end: 20.96, tr: 'whip', draw(ctx, lt, t) {
  nightSky(ctx, t, { top: '#1a2340', mid: '#4a5a86', bot: '#8a9bc4', moon: false });
  const hh = handheld(t, 3); const z = 1.05 + lt * .05; ctx.translate(540 + hh[0], 1000 + hh[1]); ctx.scale(z, z); ctx.translate(-540, -1000);
  snowGround(ctx, 1080, '#dfe8f7');
  const T_CUT = 17.44 - 15.36, T_BOOTS = 19.76 - 15.36;
  tent(ctx, 560, 1120, 1.4, { cut: clamp((lt - T_CUT) / .35), boots: lt > T_BOOTS - .1, snow: true });
  if (lt > T_CUT) { const g = ctx.createLinearGradient(100, 700, 600, 1050); g.addColorStop(0, 'rgba(255,250,200,0)'); g.addColorStop(1, 'rgba(255,250,200,.35)'); ctx.save(); ctx.beginPath(); ctx.moveTo(60, 640); ctx.lineTo(320, 600); ctx.lineTo(620, 1060); ctx.lineTo(420, 1090); ctx.closePath(); ctx.fillStyle = g; ctx.fill(); ctx.restore(); }
  drawStick(ctx, { x: 140, y: 1400, s: 380, hat: 'none', belt: false, cols: PAL.navy, flip: 1, face: { eyes: 'wide', mouth: 'o', look: [1, -.2], browUp: 1 }, arms: { L: [.3, -.1], R: { ik: [.34, -.6], bend: -1 } } });
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  badge(ctx, 540, 360, 'weeks later', pop(lt, .1), '#ffffff', 80, 0);
  if (lt > T_CUT + .3) badge(ctx, 540, 500, 'cut from inside', pop(lt, T_CUT + .35), '#ff6a5a', 74, .03);
} });

// 6 footprints in the snow, heading downhill
SHOTS.push({ start: 20.96, end: 26.32, tr: 'cut', draw(ctx, lt, t) {
  ctx.setTransform(1, 0, 0, 1, 0, 0); const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#cdd8ef'); g.addColorStop(1, '#eef3fc'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  const scroll = lt * 260;
  ctx.translate(0, -scroll);
  const T1 = 22.32 - 20.96, T2 = 23.04 - 20.96, T3 = 23.76 - 20.96;
  const kinds = ['sock', 'shoe', 'bare'];
  for (let i = 0; i < 40; i++) {
    const lane = i % 3, step = Math.floor(i / 3);
    const appear = [T1, T2, T3][lane];
    if (lt < appear - .1) continue;
    const x = 280 + lane * 260 + (step % 2 ? 40 : -40), y = 300 + step * 150;
    footprint(ctx, x, y, kinds[lane], 1.6, .08 * (step % 2 ? 1 : -1), clamp((lt - appear) * 4));
  }
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  snowfall(ctx, t, 40, .4, 11, .6);
  [['socks', T1, 1500], ['one shoe', T2, 1610], ['bare feet', T3, 1720]].forEach(([s, t0, y]) => badge(ctx, 540, y, s, pop(lt, t0, .2), '#ffffff', 60, 0));
  if (lt > 24.72 - 20.96) { const k = pop(lt, 24.72 - 20.96); ctx.save(); ctx.translate(540, 300); ctx.scale(k, k); path(ctx, [[-60, -60], [60, -60], [60, 40], [110, 40], [0, 150], [-110, 40], [-60, 40]]); fillStroke(ctx, '#ff6a5a', 9); ctx.restore(); }
} });

// 7 a mile down, by a cedar tree (no bodies shown: a dropped scarf and a dead fire)
SHOTS.push({ start: 26.32, end: 31.12, tr: 'whip', draw(ctx, lt, t) {
  nightSky(ctx, t, { mx: 220, my: 260 });
  const hh = handheld(t, 3); const z = 1 + lt * .04; ctx.translate(540 + hh[0], 1000 + hh[1]); ctx.scale(z, z); ctx.translate(-540, -1000);
  ridge(ctx, 860, 260, 12, '#3a4c80'); snowGround(ctx, 1080, '#c9d6ee');
  cedar(ctx, 600, 1180, 1.6, t, '#1f4a3a'); cedar(ctx, 160, 1100, .9, t, '#173a2e'); cedar(ctx, 980, 1110, 1.0, t, '#173a2e');
  campfire(ctx, 420, 1220, .55, t, 0);
  ctx.save(); ctx.translate(760, 1230); ctx.rotate(.3); rrect(ctx, -90, -14, 180, 28, 12); fillStroke(ctx, '#c8231f', 6); for (let i = 0; i < 4; i++) { ctx.fillStyle = '#fff'; ctx.fillRect(-70 + i * 40, -14, 12, 28); } ctx.restore();
  snowfall(ctx, t, 50, .8, 13);
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  badge(ctx, 540, 420, '1 mile down', pop(lt, .4), '#ffffff', 84, 0);
  nightTint(ctx, .15);
} });

// 8 May: the last four, found in a ravine (four candles, nothing graphic)
SHOTS.push({ start: 31.12, end: 35.76, tr: 'cut', draw(ctx, lt, t) {
  nightSky(ctx, t, { top: '#04060f', mid: '#0c1530', bot: '#1a2548', moon: false });
  const z = 1 + lt * .03; ctx.translate(540, 1000); ctx.scale(z, z); ctx.translate(-540, -1000);
  ctx.beginPath(); ctx.moveTo(-60, 700); ctx.lineTo(380, 1160); ctx.lineTo(700, 1160); ctx.lineTo(1140, 700); ctx.lineTo(1140, 2100); ctx.lineTo(-60, 2100); ctx.closePath(); fillStroke(ctx, '#2a3660', 8);
  ctx.beginPath(); ctx.moveTo(380, 1160); ctx.lineTo(700, 1160); ctx.lineTo(760, 1240); ctx.lineTo(320, 1240); ctx.closePath(); ctx.fillStyle = '#c9d6ee'; ctx.fill();
  for (let i = 0; i < 4; i++) candle(ctx, 420 + i * 80, 1200, 1.1, t, pop(lt, .5 + i * .18, .25));
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  badge(ctx, 540, 420, 'MAY', pop(lt, 1.6), '#ffffff', 96, 0);
} });

// 9a Soviet investigators: "an unknown, compelling force"
SHOTS.push({ start: 35.76, end: 40.0, tr: 'cut', draw(ctx, lt, t) {
  ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = '#2a1e1a'; ctx.fillRect(0, 0, W, H);
  const g = ctx.createRadialGradient(540, 800, 100, 540, 900, 900); g.addColorStop(0, 'rgba(255,220,150,.35)'); g.addColorStop(1, 'rgba(0,0,0,.4)'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  const hh = handheld(t, 2); const z = 1 + lt * .03; ctx.translate(540 + hh[0], 860 + hh[1]); ctx.scale(z, z); ctx.translate(-540, -860);
  caseFile(ctx, 540, 820, 1, t, { title: 'CASE 1959', stamp: clamp((lt - 1.9) / .25), stampText: 'UNKNOWN\nCOMPELLING FORCE' });
  if (lt > 1.9 && lt < 2.3) { ctx.setTransform(1, 0, 0, 1, 0, 0); const s = shake(t * 6, 14, 3); ctx.translate(s[0], s[1]); }
} });

// 9b back at the fire: "that's the campfire version" (scared faces)
SHOTS.push({ start: 40.0, end: 41.76, tr: 'whip', draw(ctx, lt, t) {
  campScene(ctx, lt, t, { z: 1.25, push: .08, scared: 1 });
} });

// 10 here's the daylight version
SHOTS.push({ start: 41.76, end: 43.36, tr: 'cut', draw(ctx, lt, t) {
  const k = easeOut(clamp(lt / .7));
  daySky(ctx, t);
  drawSun(ctx, 540, lerp(1300, 520, k), 120, t, 1);
  ridge(ctx, 1080, 300, 9, '#7fa0d8'); snowGround(ctx, 1160, '#ffffff', '#b8cbe8');
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  badge(ctx, 540, 360, 'daylight version', pop(lt, .35), '#ffe14d', 84, -.03);
  darkness(ctx, 1 - clamp(lt * 4), '#0a1020');
} });

// 11 2020: Russian prosecutors rule it an avalanche
SHOTS.push({ start: 43.36, end: 47.44, tr: 'whip', draw(ctx, lt, t) {
  daySky(ctx, t); ctx.globalAlpha = .25; ridge(ctx, 1300, 400, 9, '#7fa0d8', true, 0); ctx.globalAlpha = 1;
  const hh = handheld(t, 2); ctx.translate(hh[0], hh[1]);
  caseFile(ctx, 540, 860, .95, t, { title: 'REVIEW 2020', rot: .03, stamp: clamp((lt - (46.56 - 43.36)) / .25), stampText: 'AVALANCHE', stampCol: '#1f6fd0' });
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  badge(ctx, 540, 300, '2020', pop(lt, .2), '#ffffff', 96, 0);
} });

// 12a two scientists in Switzerland, with a slope model
SHOTS.push({ start: 47.44, end: 51.36, tr: 'cut', draw(ctx, lt, t) {
  daySky(ctx, t);
  const hh = handheld(t, 3); ctx.translate(hh[0], hh[1]);
  ctx.fillStyle = '#f0e6d2'; ctx.fillRect(0, 1180, W, 800); line(ctx, 0, 1180, W, 1180, 8);
  rrect(ctx, 300, 980, 480, 200, 16); fillStroke(ctx, '#d9e4f5', 8);
  path(ctx, [[330, 1170], [750, 1170], [750, 1000]]); fillStroke(ctx, '#ffffff', 6);
  const coat = ['#f6f2ea', '#f6f2ea'];
  drawStick(ctx, { x: 200, y: 1180, s: 380, hat: 'none', belt: false, cols: coat, flip: 1, face: { eyes: 'normal', mouth: 'smile', look: [1, .3] }, arms: { L: [.3, -.1], R: { ik: [.42, -.42], bend: -1 } } });
  drawStick(ctx, { x: 880, y: 1180, s: 380, hat: 'none', belt: false, cols: coat, flip: -1, face: { eyes: 'normal', mouth: 'o', look: [1, .3], browUp: .6 }, arms: { L: [.3, -.1], R: [2.4 + Math.sin(t * 4) * .2, .4] } });
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  badge(ctx, 540, 380, '2021 study', pop(lt, .4), '#ffe14d', 84, 0);
  if (lt > 1.9) badge(ctx, 540, 520, 'Switzerland', pop(lt, 1.95), '#ffffff', 64, .03);
} });

// slope cross-section used by the next three shots
function slope(ctx, t, o) {
  daySky(ctx, t);
  ctx.save();
  // ground wedge
  ctx.beginPath(); ctx.moveTo(-60, 560); ctx.lineTo(1140, 1180); ctx.lineTo(1140, 2100); ctx.lineTo(-60, 2100); ctx.closePath(); fillStroke(ctx, '#8a6a4a', 8);
  // snow pack, with the cut for the tent at x 540
  const top = x => 560 + (x + 60) * .516 - 150 + (o.load || 0) * (x < 540 ? 70 : 0) * -1;
  ctx.beginPath(); ctx.moveTo(-60, top(-60));
  for (let x = -60; x <= 1140; x += 20) { let y = top(x); if (x > 470 && x < 620) y += 120 * Math.sin((x - 470) / 150 * Math.PI) * (o.cut || 0); ctx.lineTo(x, y); }
  ctx.lineTo(1140, 1180); ctx.lineTo(-60, 560); ctx.closePath(); fillStroke(ctx, '#f2f6ff', 8);
  // weak layer
  if (o.weak) { ctx.save(); ctx.setLineDash([24, 16]); ctx.beginPath(); ctx.moveTo(-60, 560 - 40); ctx.lineTo(470, 560 - 40 + 530 * .516); ctx.lineWidth = 10; ctx.strokeStyle = `rgba(232,52,74,${o.weak})`; ctx.stroke(); ctx.restore(); }
  ctx.restore();
  // tent sits in the cut
  ctx.save(); ctx.translate(560, top(560) + 110 * (o.cut || 0) - 6); ctx.rotate(.0); tent(ctx, 0, 0, .42, {}); ctx.restore();
}

// 12b digging the tent into the slope weakened the snow above it
SHOTS.push({ start: 51.36, end: 54.72, tr: 'whip', draw(ctx, lt, t) {
  slope(ctx, t, { cut: easeOut(clamp(lt / 1.0)), weak: clamp((lt - (53.12 - 51.36)) * 3) });
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  badge(ctx, 540, 300, 'dug into the slope', pop(lt, .3), '#ffffff', 70, 0);
  if (lt > 53.12 - 51.36) badge(ctx, 300, 460, 'weaker', pop(lt, 53.15 - 51.36), '#ff6a5a', 70, -.05);
} });

// 13 wind piles on snow for hours, then a slab breaks loose
SHOTS.push({ start: 54.72, end: 60.08, tr: 'cut', draw(ctx, lt, t) {
  const TB = 58.64 - 54.72; const load = clamp(lt / TB);
  slope(ctx, t, { cut: 1, weak: 1, load });
  for (let i = 0; i < 3; i++) windArrow(ctx, -120 + ((lt * 240 + i * 260) % 900), 360 + i * 120, 220, t + i, clamp(2 - lt / 2) * (lt < TB ? 1 : 0));
  clockIcon(ctx, 880, 420, 90, lt, 4);
  if (lt > TB) {
    const k = easeIn(clamp((lt - TB) / .7));
    ctx.save(); ctx.translate(k * 190, k * 98);
    const sy = x => 560 + (x + 60) * .516 - 150 - 70; ctx.beginPath(); ctx.moveTo(40, sy(40)); ctx.lineTo(450, sy(450)); ctx.lineTo(450, sy(450) + 110); ctx.lineTo(40, sy(40) + 110); ctx.closePath(); fillStroke(ctx, '#ffffff', 9); ctx.save(); ctx.setLineDash([18, 12]); line(ctx, 40, sy(40) + 110, 450, sy(450) + 110, 8, '#e8344a'); ctx.restore();
    ctx.restore();
    if (lt - TB < .4) { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); const s = shake(t * 6, 16, 3); ctx.translate(s[0], s[1]); ctx.restore(); }
    for (let i = 0; i < 5; i++) puff(ctx, 420 + i * 40 + k * 100, 860 + i * 20, 70 + k * 40, t, '#ffffff', 30 + i, clamp(k * 2) * (1 - clamp((lt - TB - .8) * 2)));
  }
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  if (lt > 56.88 - 54.72) badge(ctx, 540, 1580, 'hours', pop(lt, 56.9 - 54.72), '#ffffff', 72, 0);
  if (lt > TB) badge(ctx, 540, 1710, 'SLAB', pop(lt, TB + .05), '#ff6a5a', 90, .04);
} });

// 14 that could explain the panic, the cut tent, maybe the injuries
SHOTS.push({ start: 60.08, end: 64.0, tr: 'whip', draw(ctx, lt, t) {
  daySky(ctx, t);
  const hh = handheld(t, 2); ctx.translate(hh[0], hh[1]);
  rrect(ctx, 150, 420, 780, 760, 40); fillStroke(ctx, '#fffaf0', 9);
  const items = [['panic', 60.96, true], ['cut tent', 61.76, true], ['injuries', 63.28, null]];
  items.forEach(([s, at, ok], i) => {
    const y = 560 + i * 220; const k = pop(lt, at - 60.08, .2);
    text(ctx, s, 400, y, 76, INK, INK, 0, 'Poppins', 700, 'left');
    rrect(ctx, 230, y - 55, 110, 110, 22); fillStroke(ctx, '#fff', 7);
    if (k > 0) { ctx.save(); ctx.translate(285, y); ctx.scale(k, k); if (ok) { ctx.beginPath(); ctx.moveTo(-34, 0); ctx.lineTo(-8, 28); ctx.lineTo(40, -32); ctx.lineWidth = 20; ctx.strokeStyle = '#2fa35b'; ctx.lineCap = 'round'; ctx.stroke(); } else text(ctx, '?', 0, 6, 100, '#f2a02a', INK, 12, 'Poppins', 700); ctx.restore(); }
  });
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  if (lt > 62.8 - 60.08) badge(ctx, 540, 1580, 'maybe', pop(lt, 62.8 - 60.08), '#ffe14d', 80, -.04);
} });

// 15 but searchers saw no clear sign of an avalanche; nobody really knows
SHOTS.push({ start: 64.0, end: 70.4, tr: 'whip', draw(ctx, lt, t) {
  const dusk = clamp((lt - 2.8) / 2.5);
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, mix('#3ea6ee', '#0a1430', dusk)); g.addColorStop(1, mix('#d3f0fb', '#5a6fa6', dusk)); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  const hh = handheld(t, 3); ctx.translate(hh[0], hh[1]);
  ridge(ctx, 950, 300, 9, mix('#7fa0d8', '#3a4c80', dusk)); snowGround(ctx, 1150, mix('#ffffff', '#c9d6ee', dusk));
  tent(ctx, 540, 1150, .7, { cut: 1 });
  for (let i = 0; i < 3; i++) { const x = 180 + i * 360; const look = Math.sin(t * 1.5 + i * 2); drawStick(ctx, { x, y: 1180, s: 300, hat: 'none', belt: false, cols: PAL.navy, flip: look > 0 ? 1 : -1, face: { eyes: 'normal', mouth: 'flat', look: [Math.abs(look), 0], browAng: .3 }, arms: { L: [.3, -.1], R: [1.5, -.2] } }); }
  bigQ(ctx, 540, 600, 1, pop(lt, 67.84 - 64.0, .25));
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  badge(ctx, 540, 330, 'no clear sign', pop(lt, .9), '#ffffff', 78, 0);
} });

// 16 the ember: back at the fire, it dies to coals. "what would make you leave your boots behind?"
SHOTS.push({ start: 70.4, end: 73.3, tr: 'cut', draw(ctx, lt, t) {
  campScene(ctx, lt, t, { z: 1.3, push: .1, fire: 1 - clamp((lt - .6) / 1.6) * .9, scared: 1 });
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  // a pair of boots left by the fire
  ctx.save(); ctx.translate(500, 1620); ctx.scale(1.8, 1.8); const bg = ctx.createRadialGradient(35, -30, 5, 35, -30, 120); bg.addColorStop(0, 'rgba(255,150,60,.35)'); bg.addColorStop(1, 'rgba(255,150,60,0)'); ctx.fillStyle = bg; ctx.fillRect(-90, -150, 250, 250); for (let i = 0; i < 2; i++) { ctx.save(); ctx.translate(i * 70, 0); rrect(ctx, -22, -60, 34, 64, 8); fillStroke(ctx, '#5a3a28', 6); rrect(ctx, -26, -8, 58, 16, 7); fillStroke(ctx, '#5a3a28', 6); ctx.restore(); } ctx.restore();
  darkness(ctx, clamp((lt - 2.3) * 2));
} });
