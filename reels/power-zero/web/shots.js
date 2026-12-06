// ---------- reel: why is anything to the power of zero equal to 1? (South African voice) ----------
const C = (base, extra) => Object.assign({}, base, extra);
const handheld = (t, a = 4) => shake(t * .35, a, 1, 2);
const KID = { cols: ['#1e8a46', '#f2b52a'], hat: 'none' };
const TEACH = { cols: PAL.navy, hat: 'none', belt: false };
const pop = (lt, t0, d = .2) => backOut(clamp((lt - t0) / d));
const at = (t, t0, d = .2) => backOut(clamp((t - t0) / d));
const SHOTS = [];
const resetT = (ctx) => ctx.setTransform(1, 0, 0, 1, 0, 0);

// 1 hook: "2 to the power of 0 is 1. Not 0. 1."
SHOTS.push({ start: 0, end: 4.44, tr: 'whip', draw(ctx, lt, t) {
  softBG(ctx, '#fff1c9', '#ffc59a', t);
  const hh = handheld(t, 3); ctx.translate(hh[0], hh[1]);
  const z = 1 + lt * .03; ctx.translate(540, 700); ctx.scale(z, z); ctx.translate(-540, -700);
  if (t > 1.2) { ctx.save(); ctx.translate(800, 560); ctx.rotate(t * .4); burst(ctx, 0, 0, 165 * at(t, 1.2, .25), 12, '#ffffff', 5, .62); ctx.restore(); }
  const k0 = at(t, 0, .25);
  ctx.save(); ctx.translate(540, 560); ctx.scale(k0, k0);
  powEq(ctx, '2', '0', '1', 0, 0, 230, { rhsK: at(t, 1.2, .25) * (1 + (t > 3.6 ? Math.sin(clamp((t - 3.6) / .4) * Math.PI) * .25 : 0)), rhsFill: '#ffe14d' });
  ctx.restore();
  // "not 0": a ghost zero gets crossed out
  if (t > 2.16) { const k = at(t, 2.16, .22); ctx.save(); ctx.translate(300, 960); ctx.scale(k, k); text(ctx, '0', 0, 0, 220, '#ff8f8f', INK, 30, 'Poppins', 700); text(ctx, '0', 0, 0, 220, '#ff8f8f', INK, 0, 'Poppins', 700); ctx.restore(); bigX(ctx, 300, 960, 120, at(t, 2.45, .2)); }
  if (t > 3.6) for (let i = 0; i < 6; i++) { const a = i / 6 * TAU + t; sparkle(ctx, 760 + Math.cos(a) * 200, 560 + Math.sin(a) * 160, 22, 1 - clamp((t - 4.0) * 2)); }
  drawStick(ctx, C(KID, { x: 800, y: 1220, s: 330, face: { eyes: 'wide', mouth: 'o', look: [-.5, -.8], browUp: 1 }, arms: { L: [2.6, -.4], R: [2.6, -.4] }, lean: -.05 }));
} });

// 2 "Eish, that sounds wrong, hey?"
SHOTS.push({ start: 4.44, end: 7.36, tr: 'cut', draw(ctx, lt, t) {
  softBG(ctx, '#e9ddff', '#c9b4f5', t);
  const hh = handheld(t, 4); ctx.translate(hh[0], hh[1]);
  const z = 1.05 + lt * .04; ctx.translate(540, 1000); ctx.scale(z, z); ctx.translate(-540, -1000);
  drawStick(ctx, C(KID, { x: 540, y: 1600, s: 820, headTilt: Math.sin(lt * 3) * .08, face: { eyes: 'squint', mouth: 'frown', browAng: .25, look: [.3, -.4] }, arms: { L: [.35, -.15], R: { ik: [.2, -.92], bend: -1 } } }));
  for (let i = 0; i < 3; i++) qmark(ctx, 260 + i * 290, 420 - (i % 2) * 70 + Math.sin(t * 4 + i) * 12, 120, clamp((lt - .3 - i * .25) * 4), (i - 1) * .25);
  resetT(ctx); badge(ctx, 540, 300, 'eish!', pop(lt, .05, .25), '#ffe14d', 110, -.06);
} });

// 3 "Your teacher said it's just a rule. But it's actually a pattern."
SHOTS.push({ start: 7.36, end: 11.6, tr: 'whip', draw(ctx, lt, t) {
  softBG(ctx, '#ffe8c7', '#f7c98f', t, false);
  const hh = handheld(t, 3); ctx.translate(hh[0], hh[1]);
  chalkboard(ctx, 120, 330, 840, 560);
  chalk(ctx, 'RULE:', 330, 470, 96);
  ctx.save(); ctx.translate(540, 660); powEq(ctx, 'x', '0', '1', 0, 0, 150, { fill: '#f4f1e6', expFill: '#f4f1e6' }); ctx.restore();
  // "but": the rule gets chalk-scribbled out, PATTERN stamps in
  const sk = easeOut(clamp((t - 9.6) / .35));
  if (sk > 0) { ctx.save(); ctx.beginPath(); for (let i = 0; i <= 20 * sk; i++) { const x = 200 + i * 13, y = 470 + Math.sin(i * 2.2) * 26; i ? ctx.lineTo(x, y) : ctx.moveTo(x, y); } ctx.lineWidth = 14; ctx.strokeStyle = '#ff7b7b'; ctx.lineCap = 'round'; ctx.stroke(); ctx.restore(); }
  drawStick(ctx, C(TEACH, { x: 250, y: 1240, s: 400, face: { eyes: t > 9.6 ? 'wide' : 'smug', mouth: t > 9.6 ? 'o' : 'smirk', look: [.6, -.3] }, arms: { L: [.3, -.2], R: { ik: [.75, -.95], bend: -1 } } }));
  drawStick(ctx, C(KID, { x: 820, y: 1240, s: 300, face: { eyes: t > 10.56 ? 'happy' : 'half', mouth: t > 10.56 ? 'grin' : 'flat', look: [-.6, -.4] } }));
  resetT(ctx); badge(ctx, 640, 1010, 'PATTERN', at(t, 10.56, .25), '#6dd47e', 100, -.08);
} });

// 4-8: the power stairs (kid walks down, every step divides by 2)
SHOTS.push({ start: 11.6, end: 15.92, tr: 'cut', draw(ctx, lt, t) {
  stairs(ctx, t, { face: { eyes: 'happy', mouth: 'smile', look: [.8, -.2] } });
  resetT(ctx);
  // 2 x 2 x 2 builds up word by word, then = 8
  const parts = [['2', 12.88], ['×', 13.12], ['2', 13.36], ['×', 13.6], ['2', 13.84]];
  parts.forEach(([s, ts], i) => { const k = at(t, ts, .18); if (k > 0) { ctx.save(); ctx.translate(250 + i * 115, 330); ctx.scale(k, k); text(ctx, s, 0, 0, 120, '#fff', INK, 22, 'Poppins', 700); text(ctx, s, 0, 0, 120, '#fff', INK, 0, 'Poppins', 700); ctx.restore(); } });
  const k8 = at(t, 14.8, .25); if (k8 > 0) { ctx.save(); ctx.translate(870, 330); ctx.scale(k8, k8); text(ctx, '= 8', 0, 0, 120, '#ffe14d', INK, 22, 'Poppins', 700); text(ctx, '= 8', 0, 0, 120, '#ffe14d', INK, 0, 'Poppins', 700); ctx.restore(); }
} });
SHOTS.push({ start: 15.92, end: 19.92, tr: 'cut', draw(ctx, lt, t) {
  stairs(ctx, t);
  resetT(ctx); badge(ctx, 540, 300, '1 power down = ÷2', at(t, 17.36, .25), '#ffffff', 72, -.03);
} });
SHOTS.push({ start: 19.92, end: 23.68, tr: 'cut', draw(ctx, lt, t) {
  stairs(ctx, t);
} });
SHOTS.push({ start: 23.68, end: 27.6, tr: 'cut', draw(ctx, lt, t) {
  // the kid peers over the edge at the mystery step
  stairs(ctx, t, { focus: 2 + easeOut(clamp((t - 24.2) / 1.6)) * .55, face: { eyes: 'wide', mouth: 'o', look: [.9, .8] }, arms: { L: [.35, -.15], R: [1.2, -.3] } });
  resetT(ctx);
  const k = at(t, 24.6, .3); if (k > 0) { ctx.save(); ctx.translate(540, 320); ctx.scale(k, k); powEq(ctx, '2', '0', '?', 0, 0, 150, { rhsFill: '#ffe14d' }); ctx.restore(); }
} });
SHOTS.push({ start: 27.6, end: 32.16, tr: 'whip', draw(ctx, lt, t) {
  stairs(ctx, t, { face: { eyes: t > 29.84 ? 'happy' : 'wide', mouth: t > 29.84 ? 'grin' : 'o', look: [.8, -.3] }, arms: t > 31.28 ? { L: [2.7, -.2], R: [2.7, -.2] } : undefined });
  resetT(ctx);
  const k1 = at(t, 28.48, .25); if (k1 > 0 && t < 29.84) { ctx.save(); ctx.translate(540, 320); ctx.scale(k1, k1); text(ctx, '2 ÷ 2 = 1', 0, 0, 130, '#fff', INK, 24, 'Poppins', 700); text(ctx, '2 ÷ 2 = 1', 0, 0, 130, '#fff', INK, 0, 'Poppins', 700); ctx.restore(); }
  if (t >= 29.84) {
    if (t > 31.28) { ctx.save(); ctx.translate(540, 340); ctx.rotate(t * .5); burst(ctx, 0, 0, 260 * at(t, 31.28, .25), 14, '#ffe14d', 7, .6); ctx.restore(); }
    const k = at(t, 29.84, .3); ctx.save(); ctx.translate(540, 340); ctx.scale(k * 1.05, k * 1.05); powEq(ctx, '2', '0', '1', 0, 0, 190, { rhsK: at(t, 31.28, .25), rhsFill: '#ffe14d' }); ctx.restore();
  }
} });

// 9 "Try it with 10. 1000, 100, 10, and then 1. Same pattern."
SHOTS.push({ start: 32.16, end: 39.04, tr: 'whip', draw(ctx, lt, t) {
  softBG(ctx, '#cfe9ff', '#8fc8f5', t);
  const hh = handheld(t, 3); ctx.translate(hh[0], hh[1]);
  const rows = [['3', '1000', 33.64], ['2', '100', 34.48], ['1', '10', 35.32], ['0', '1', 36.56]];
  rows.forEach(([e, v, ts], i) => {
    const k = at(t, ts, .25); if (k <= 0) return; const y = 470 + i * 205;
    ctx.save(); ctx.translate(500, y); ctx.scale(k, k);
    rrect(ctx, -380, -82, 760, 164, 40); fillStroke(ctx, i === 3 ? '#ffe14d' : '#ffffff', 8);
    powEq(ctx, '10', e, v, 0, 6, 110, { fill: i === 3 ? INK : '#2f63c9', expFill: '#e8344a', rhsFill: i === 3 ? '#e8344a' : INK });
    ctx.restore();
    if (i > 0) arcArrow(ctx, 910, y - 205 + 20, 910, y - 20, easeOut(clamp((t - ts + .3) / .4)), '÷10', -40, '#ffffff');
  });
  if (t > 36.56) for (let i = 0; i < 5; i++) { const a = i / 5 * TAU + t * 2; sparkle(ctx, 500 + Math.cos(a) * 420, 1085 + Math.sin(a) * 110, 20, 1 - clamp((t - 37.2) * 2)); }
  resetT(ctx);
  if (t < 33.5) badge(ctx, 540, 300, 'try 10', at(t, 32.6, .25), '#ffe14d', 96);
  badge(ctx, 540, 300, 'same pattern', at(t, 37.52, .25), '#6dd47e', 92);
} });

// 10 "Here's the deeper reason. Every power starts at 1, then multiplies."
SHOTS.push({ start: 39.04, end: 44.0, tr: 'cut', draw(ctx, lt, t) {
  softBG(ctx, '#e2fbe9', '#a6e8bd', t);
  const hh = handheld(t, 3); ctx.translate(hh[0], hh[1]);
  const chips = [42.64, 43.0, 43.35]; const n = chips.filter(c => t >= c).length;
  const val = t < 42.0 ? '' : String(2 ** n);
  machine(ctx, 540, 720, val, t, t > 42.0 ? 1 - clamp((t - 42.0) * 2) * .4 : 0);
  chips.forEach((c, i) => chip(ctx, 300 + i * 240, 1080, '×2', at(t, c, .2)));
  resetT(ctx);
  if (t < 40.88) badge(ctx, 540, 300, 'the real reason', at(t, 39.5, .25), '#ffe14d', 84);
  else { const k = at(t, 40.88, .25); ctx.save(); ctx.translate(540, 310); ctx.scale(k, k); const ex = n ? String(n) : '?'; powEq(ctx, '2', ex, '1' + ' ×2'.repeat(n), 0, 0, 96, { rhsFill: '#ffe14d' }); ctx.restore(); }
} });
// 11 "0 multiplications means you never leave the 1."
SHOTS.push({ start: 44.0, end: 47.12, tr: 'whip', draw(ctx, lt, t) {
  softBG(ctx, '#e2fbe9', '#a6e8bd', t);
  const hh = handheld(t, 3); ctx.translate(hh[0], hh[1]);
  const g = t > 46.24 ? 1 - clamp((t - 46.6) * 1.2) * .3 : 0;
  if (t > 46.24) { ctx.save(); ctx.translate(540, 700); ctx.rotate(t * .5); burst(ctx, 0, 0, 340 * at(t, 46.24, .25), 14, '#ffe14d', 9, .62); ctx.restore(); }
  machine(ctx, 540, 720, '1', t, g);
  for (let i = 0; i < 3; i++) chip(ctx, 300 + i * 240, 1080, '', 1, '', true);
  bigX(ctx, 540, 1080, 70, at(t, 44.48, .2) * .9);
  resetT(ctx);
  const k = at(t, 44.0, .25); ctx.save(); ctx.translate(540, 310); ctx.scale(k, k); powEq(ctx, '2', '0', '1', 0, 0, 120, { rhsFill: '#ffe14d', rhsK: t > 46.24 ? 1 + Math.sin(clamp((t - 46.24) / .4) * Math.PI) * .3 : 1 }); ctx.restore();
  badge(ctx, 540, 470, 'zero ×2s', at(t, 44.3, .25), '#ffffff', 64, .03);
} });

// 12 "Keep going and it even explains negative powers. 2 to the minus 1 is a half."
SHOTS.push({ start: 47.12, end: 52.4, tr: 'whip', draw(ctx, lt, t) {
  stairs(ctx, t, { face: { eyes: 'happy', mouth: 'grin', look: [.8, .2] } });
  resetT(ctx);
  if (t < 50.16) badge(ctx, 540, 300, 'below zero?', at(t, 48.5, .25), '#b388ff', 84);
  else { const k = at(t, 50.16, .25); ctx.save(); ctx.translate(540, 320); ctx.scale(k, k); powEq(ctx, '2', '-1', '½', 0, 0, 160, { rhsK: at(t, 51.44, .25), rhsFill: '#ffe14d' }); ctx.restore(); }
} });

// 13 "But careful. 0 to the power of 0? Mathematicians still argue about it."
SHOTS.push({ start: 52.4, end: 58.56, tr: 'whip', draw(ctx, lt, t) {
  softBG(ctx, '#ffe0d6', '#ffb59e', t);
  const hh = handheld(t, t > 55.9 ? 7 : 3); ctx.translate(hh[0], hh[1]);
  const fight = t > 55.92;
  const bobL = fight ? Math.sin(t * 14) * .01 : 0, bobR = fight ? Math.sin(t * 14 + 2) * .01 : 0;
  drawStick(ctx, { x: 270, y: 1200, s: 380, cols: PAL.purple, hat: 'none', bob: bobL, lean: fight ? .08 : 0, face: { eyes: fight ? 'squint' : 'normal', mouth: fight ? 'teeth' : 'flat', browAng: fight ? .35 : 0, look: [.9, 0] }, arms: { L: [.35, -.15], R: { ik: [.35, -.85], bend: -1 } } });
  drawStick(ctx, { x: 810, y: 1200, s: 380, flip: -1, cols: PAL.red, hat: 'none', bob: bobR, lean: fight ? .08 : 0, face: { eyes: fight ? 'squint' : 'normal', mouth: fight ? 'teeth' : 'flat', browAng: fight ? .35 : 0, look: [.9, 0] }, arms: { L: [.35, -.15], R: { ik: [.35, -.85], bend: -1 } } });
  // the signs they hold up
  const sk = at(t, 55.92, .25);
  if (sk > 0) {
    ctx.save(); ctx.translate(300, 740); ctx.rotate(-.08); ctx.scale(sk, sk); rrect(ctx, -110, -80, 220, 160, 24); fillStroke(ctx, '#fff', 8); text(ctx, '1', 0, 6, 120, INK, INK, 0, 'Poppins', 700); ctx.restore();
    ctx.save(); ctx.translate(770, 740); ctx.rotate(.08); ctx.scale(sk, sk); rrect(ctx, -170, -80, 340, 160, 24); fillStroke(ctx, '#fff', 8); text(ctx, 'undefined', 0, 6, 62, INK, INK, 0, 'Poppins', 700); ctx.restore();
    for (let i = 0; i < 3; i++) zap(ctx, 540 + (i - 1) * 40, 560 + i * 30, .9, Math.sin(t * 20 + i * 2) > 0 ? 1 : .3);
  }
  resetT(ctx);
  if (t < 53.84) warnSign(ctx, 540, 360, 1, at(t, 52.6, .25));
  else { const k = at(t, 53.84, .25); ctx.save(); ctx.translate(540, 330); ctx.scale(k, k); powEq(ctx, '0', '0', '?', 0, 0, 180, { rhsFill: '#ffe14d' }); ctx.restore(); }
} });

// 14 payoff: "So it's not a rule you memorize. It's a pattern you can see."
SHOTS.push({ start: 58.56, end: 62.7, tr: 'cut', draw(ctx, lt, t) {
  const z = lerp(.56, .45, easeOut(clamp(lt / 3)));
  stairs(ctx, t, { focus: 1.7, zoom: z, anchorY: 980, allLabels: true, kidAt: 3, face: { eyes: 'happy', mouth: 'grin', look: [0, -.5] }, arms: { L: [2.7, -.2], R: [2.7, -.2] } });
  resetT(ctx);
  // "rule" scratched out, "pattern" lands
  const rk = at(t, 58.9, .25); if (rk > 0) { badge(ctx, 250, 300, 'rule', rk, '#ffffff', 84, -.05); bigX(ctx, 250, 300, 80, at(t, 59.3, .2)); }
  badge(ctx, 590, 300, 'pattern', at(t, 61.2, .25), '#6dd47e', 92, .04);
  if (t > 61.2) for (let i = 0; i < 6; i++) { const a = i / 6 * TAU + t; sparkle(ctx, 590 + Math.cos(a) * 240, 300 + Math.sin(a) * 110, 18, clamp(1.6 - (t - 61.2))); }
} });
