// ---------- dinosaur world: props, creatures, scenes ----------
const DINO = {
  rex: ['#4fae5c', '#c9f0a2', '#2f7a3e'],
  orange: ['#ee8a3c', '#fbd9a0', '#b4531f'],
  purple: ['#8a5bd0', '#dccaf8', '#5b3a99'],
  teal: ['#2fb5b0', '#b9f2ea', '#1b7f7b'],
  robin: ['#e8613a', '#ffd9a8', '#a8381c'],
  blue: ['#3d8fe0', '#d3ebff', '#2a62a8'],
};
function mixHex(a, b, t) { const A = hex2rgb(a), B = hex2rgb(b); return '#' + A.map((v, i) => Math.round(lerp(v, B[i], t)).toString(16).padStart(2, '0')).join(''); }
function limb(ctx, pts, w, col, ow = .022) {
  ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  ctx.beginPath(); ctx.moveTo(pts[0][0], pts[0][1]); for (let i = 1; i < pts.length; i++) ctx.lineTo(pts[i][0], pts[i][1]);
  ctx.lineWidth = w + ow; ctx.strokeStyle = INK; ctx.stroke();
  ctx.lineWidth = w; ctx.strokeStyle = col; ctx.stroke();
}
function dinoEye(ctx, x, y, r, kind, look = [0, 0], brow = 0, blink = 0) {
  ctx.lineCap = 'round';
  if (kind === 'x') { line(ctx, x - r * .8, y - r * .8, x + r * .8, y + r * .8, r * .35); line(ctx, x + r * .8, y - r * .8, x - r * .8, y + r * .8, r * .35); return; }
  if (kind === 'happy') { ctx.beginPath(); ctx.arc(x, y + r * .3, r * .8, Math.PI * 1.1, Math.PI * 1.9); ctx.lineWidth = r * .35; ctx.strokeStyle = INK; ctx.stroke(); return; }
  if (kind === 'squint') { ctx.beginPath(); ctx.moveTo(x - r * .8, y - r * .5); ctx.lineTo(x + r * .7, y); ctx.lineTo(x - r * .8, y + r * .5); ctx.lineWidth = r * .32; ctx.strokeStyle = INK; ctx.stroke(); return; }
  const rr = kind === 'wide' ? r * 1.3 : r;
  ellipse(ctx, x, y, rr, Math.max(.2 * rr, rr * (1 - blink * .9))); ctx.fillStyle = '#fff'; ctx.fill(); ctx.lineWidth = r * .28; ctx.strokeStyle = INK; ctx.stroke();
  if (blink < .8) { circle(ctx, x + look[0] * rr * .35, y + look[1] * rr * .35, rr * (kind === 'wide' ? .3 : .48)); ctx.fillStyle = INK; ctx.fill(); }
  if (brow) { ctx.save(); ctx.translate(x, y - rr * 1.5); ctx.rotate(brow); line(ctx, -rr * .9, 0, rr * .9, 0, r * .42); ctx.restore(); }
}
function music_note(ctx, x, y, s, col = '#ffffff', rot = 0, a = 1) {
  if (a <= 0) return;
  ctx.save(); ctx.globalAlpha = a; ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
  ctx.beginPath(); ctx.moveTo(.18, .55); ctx.lineTo(.18, -.7); ctx.quadraticCurveTo(.6, -.5, .55, -.1); ctx.lineWidth = .16; ctx.strokeStyle = INK; ctx.lineCap = 'round'; ctx.stroke();
  ellipse(ctx, 0, .55, .26, .2, -.4); fillStroke(ctx, col, .09);
  ctx.beginPath(); ctx.moveTo(.18, .55); ctx.lineTo(.18, -.7); ctx.quadraticCurveTo(.6, -.5, .55, -.1); ctx.lineWidth = .07; ctx.strokeStyle = col; ctx.stroke();
  ctx.restore();
}
// ---------- T. rex (faces right) ----------
function drawRex(ctx, o) {
  const s = o.s || 500, flip = o.flip || 1, t = o.t || 0, ph = o.ph || 0, walk = o.walk ? 1 : 0, fr = o.frost || 0;
  const sil = o.sil;
  const P = (o.pal || DINO.rex).map(c => fr ? mix(c, '#bfe6ff', fr * .75) : c);
  const bodyC = sil || P[0], bellyC = sil || P[1], darkC = sil || P[2];
  ctx.save(); ctx.translate(o.x, o.y);
  if (o.shadow !== false && !sil) { ctx.save(); ctx.scale(s * flip, s); ellipse(ctx, -.1, 0, .85, .07); ctx.fillStyle = 'rgba(40,20,30,.22)'; ctx.fill(); ctx.restore(); }
  ctx.scale(s * flip, s * (o.squash || 1)); ctx.rotate(o.lean || 0);
  ctx.translate(0, -(walk ? Math.abs(Math.sin(ph)) * .03 : (o.bob || 0)));
  const lw = sil ? 0 : .018;
  const tw = (o.wag === false ? 0 : Math.sin(t * 3) * .04);
  const leg = side => {
    const p = ph + side * Math.PI; const sw = walk ? Math.sin(p) : 0, lift = walk ? Math.max(0, Math.cos(p)) : 0;
    const hip = [-.02, -.55], a1 = .45 + .4 * sw, b = -.15 - lift * .8 - .15 * sw;
    const k = [hip[0] + Math.sin(a1) * .3, hip[1] + Math.cos(a1) * .3], an = [k[0] + Math.sin(b) * .3, k[1] + Math.cos(b) * .3];
    const col = side ? bodyC : darkC;
    limb(ctx, [hip, k, an], .13, col, sil ? 0 : .022);
    ellipse(ctx, an[0] + .06, an[1] - .005, .11, .042); ctx.fillStyle = col; ctx.fill(); if (lw) { ctx.lineWidth = lw; ctx.strokeStyle = INK; ctx.stroke(); }
  };
  leg(0);
  const bodyPath = () => { ctx.beginPath(); ctx.moveTo(-1.25, -.6 + tw); ctx.quadraticCurveTo(-.8, -1.0 + tw * .4, -.25, -.98); ctx.quadraticCurveTo(.22, -1.0, .45, -1.15); ctx.lineTo(.58, -1.0); ctx.quadraticCurveTo(.55, -.7, .32, -.5); ctx.quadraticCurveTo(-.2, -.36, -.62, -.46); ctx.quadraticCurveTo(-.95, -.5, -1.25, -.6 + tw); ctx.closePath(); };
  bodyPath(); ctx.fillStyle = bodyC; ctx.fill();
  if (!sil) {
    ctx.save(); bodyPath(); ctx.clip(); ellipse(ctx, .05, -.28, .95, .2); ctx.fillStyle = bellyC; ctx.fill();
    ctx.fillStyle = darkC; for (const [x, y, r] of [[-.7, -.74, .05], [-.45, -.86, .06], [-.15, -.9, .05], [-.95, -.64, .04]]) { circle(ctx, x, y + tw * .3, r); ctx.fill(); }
    ctx.restore();
    // back spikes
    for (const tt of [.35, .5, .65, .8, .92]) { const x = (1 - tt) * (1 - tt) * -1.25 + 2 * (1 - tt) * tt * -.8 + tt * tt * -.25, y = (1 - tt) * (1 - tt) * (-.6 + tw) + 2 * (1 - tt) * tt * (-1.0 + tw * .4) + tt * tt * -.98; path(ctx, [[x - .04, y + .02], [x, y - .08], [x + .04, y + .02]]); fillStroke(ctx, darkC, .012); }
  }
  bodyPath(); if (lw) { ctx.lineWidth = lw; ctx.strokeStyle = INK; ctx.lineJoin = 'round'; ctx.stroke(); }
  leg(1);
  // tiny arm
  const aw = Math.sin(t * 6) * .05 * (o.armWave || 0);
  limb(ctx, [[.38, -.84], [.53, -.74 + aw], [.6, -.64 + aw * 1.4]], .045, bodyC, sil ? 0 : .018);
  // head
  ctx.save(); ctx.translate(.5, -1.08); ctx.rotate((o.headTilt || 0) + (o.shake ? Math.sin(t * 40) * .02 : 0));
  const open = o.open || 0, ang = open * .55;
  const skull = () => { ctx.beginPath(); ctx.moveTo(-.14, -.12); ctx.quadraticCurveTo(-.1, -.22, .1, -.2); ctx.quadraticCurveTo(.4, -.18, .56, -.1); ctx.quadraticCurveTo(.62, -.06, .56, 0); ctx.lineTo(-.1, 0); ctx.quadraticCurveTo(-.17, -.05, -.14, -.12); ctx.closePath(); };
  // lower jaw
  ctx.save(); ctx.translate(-.05, 0); ctx.rotate(ang);
  ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(.55, -.005); ctx.quadraticCurveTo(.6, .04, .53, .075); ctx.lineTo(.03, .085); ctx.quadraticCurveTo(-.04, .05, 0, 0); ctx.closePath();
  ctx.fillStyle = sil ? bodyC : darkC; ctx.fill(); if (lw) { ctx.lineWidth = lw * .8; ctx.strokeStyle = INK; ctx.stroke(); }
  if (open > .15 && !sil) for (let i = 0; i < 4; i++) { path(ctx, [[.16 + i * .1, .0], [.2 + i * .1, -.05], [.24 + i * .1, .0]]); fillStroke(ctx, '#fff', .008); }
  ctx.restore();
  if (open > .05 && !sil) { ctx.beginPath(); ctx.moveTo(-.05, 0); ctx.lineTo(.5, 0); ctx.lineTo(-.05 + .55 * Math.cos(ang), .55 * Math.sin(ang)); ctx.closePath(); ctx.fillStyle = '#7a2230'; ctx.fill(); ellipse(ctx, .22, .03 + open * .05, .12, .03 + open * .02); ctx.fillStyle = '#e8707a'; ctx.fill(); }
  skull(); ctx.fillStyle = bodyC; ctx.fill(); if (lw) { ctx.lineWidth = lw; ctx.strokeStyle = INK; ctx.stroke(); }
  if (!sil) {
    for (let i = 0; i < 5; i++) { path(ctx, [[.14 + i * .085, 0], [.18 + i * .085, .055], [.22 + i * .085, 0]]); fillStroke(ctx, '#fff', .008); }
    circle(ctx, .5, -.12, .012); ctx.fillStyle = INK; ctx.fill();
    if (o.crest) { const k = o.crest; for (let i = 0; i < 3; i++) { ctx.save(); ctx.translate(.0 + i * .07, -.19); ctx.rotate(-.9 + i * .5 + Math.sin(t * 6 + i) * .08); ctx.scale(k, k); ellipse(ctx, 0, -.1, .035, .11); fillStroke(ctx, ['#ff6a8a', '#ffd23a', '#5ad0ff'][i], .012); ctx.restore(); } }
    dinoEye(ctx, .15, -.12, .045, o.eye || 'normal', o.look || [.5, 0], o.brow == null ? .35 : o.brow, o.blink || 0);
    if (fr > .3) for (let i = 0; i < 5; i++) { const x = .2 + i * .08; path(ctx, [[x - .02, .0], [x, .1 + (i % 2) * .05], [x + .02, .0]]); fillStroke(ctx, '#e2f6ff', .007); }
  }
  ctx.restore();
  ctx.restore();
}
// ---------- long-neck (faces right) ----------
function drawBrachio(ctx, o) {
  const s = o.s || 500, flip = o.flip || 1, t = o.t || 0, ph = o.ph || 0, walk = o.walk ? 1 : 0, fr = o.frost || 0;
  const P = (o.pal || DINO.purple).map(c => fr ? mix(c, '#bfe6ff', fr * .75) : c); const [bodyC, bellyC, darkC] = P;
  ctx.save(); ctx.translate(o.x, o.y);
  if (o.shadow !== false) { ctx.save(); ctx.scale(s * flip, s); ellipse(ctx, -.1, 0, .95, .07); ctx.fillStyle = 'rgba(40,20,30,.22)'; ctx.fill(); ctx.restore(); }
  ctx.scale(s * flip, s * (o.squash || 1));
  ctx.translate(0, -(walk ? Math.abs(Math.sin(ph)) * .02 : 0));
  const leg = (lx, side, col) => { const sw = walk ? Math.sin(ph + side * Math.PI) * .07 : 0; limb(ctx, [[lx + .02, -.55], [lx + sw, -.05]], .15, col); ellipse(ctx, lx + sw + .02, -.025, .1, .045); fillStroke(ctx, col, .016); };
  leg(-.4, 0, darkC); leg(.32, 0, darkC);
  const tw = Math.sin(t * 2.5) * .05;
  limb(ctx, [[-.5, -.64], [-.95, -.52 + tw], [-1.35, -.3 + tw * 2], [-1.65, -.2 + tw * 2]], .13, bodyC);
  const sway = Math.sin(t * 1.6) * .03, nb = o.neckBend || 0, nd = o.neckDrop || 0;
  const np = [[.35, -.75], [.62, -1.05], [.8 + sway, -1.45 + nd * .4], [.92 + sway * 1.5 + nb, -1.78 + nd]];
  limb(ctx, np, .17, bodyC);
  const bp_ = () => ellipse(ctx, -.05, -.62, .64, .32, -.05);
  bp_(); fillStroke(ctx, bodyC, .018);
  ctx.save(); bp_(); ctx.clip(); ellipse(ctx, -.05, -.38, .75, .2); ctx.fillStyle = bellyC; ctx.fill(); ctx.fillStyle = darkC; for (const [x, y, r] of [[-.4, -.8, .06], [-.15, -.88, .07], [.12, -.84, .06], [-.6, -.7, .05]]) { circle(ctx, x, y, r); ctx.fill(); } ctx.restore();
  bp_(); ctx.lineWidth = .018; ctx.strokeStyle = INK; ctx.stroke();
  leg(-.28, 1, bodyC); leg(.45, 1, bodyC);
  const hp = np[3];
  ellipse(ctx, hp[0] + .07, hp[1] - .02, .14, .095, -.15); fillStroke(ctx, bodyC, .016);
  dinoEye(ctx, hp[0] + .04, hp[1] - .05, .032, o.eye || 'normal', o.look || [.4, 0], o.brow || 0, o.blink || 0);
  if (fr > .3) for (let i = 0; i < 3; i++) { const x = hp[0] + .1 + i * .04; path(ctx, [[x - .012, hp[1] + .05], [x, hp[1] + .12 + (i % 2) * .04], [x + .012, hp[1] + .05]]); fillStroke(ctx, '#e2f6ff', .006); }
  ctx.restore();
}
// ---------- raptor -> bird morph (m: 0 feathered raptor, 1 songbird; faces right) ----------
function drawBird(ctx, o) {
  const s = o.s || 400, flip = o.flip || 1, t = o.t || 0, ph = o.ph || 0, m = clamp(o.m == null ? 1 : o.m), pf = o.puff || 0, sing = o.sing || 0;
  const P = o.pal || DINO.robin; const [bodyC, bellyC, darkC] = P;
  ctx.save(); ctx.translate(o.x, o.y);
  if (o.shadow !== false) { ctx.save(); ctx.scale(s * flip, s); ellipse(ctx, 0, 0, .45, .05); ctx.fillStyle = 'rgba(40,20,30,.22)'; ctx.fill(); ctx.restore(); }
  ctx.scale(s * flip, s * (o.squash || 1)); ctx.rotate(o.lean || 0); ctx.translate(0, -(o.hop || 0) / s);
  const rx = lerp(.5, .34, m) * (1 + pf * .14), ry = lerp(.2, .3, m) * (1 + pf * .22), cy = -lerp(.55, .5, m);
  // legs
  for (const side of [0, 1]) { const lx = side ? .06 : -.05, sw = o.walk ? Math.sin(ph + side * Math.PI) * .1 : 0; limb(ctx, [[lx, cy + ry * .6], [lx + sw * .5, -.1], [lx + sw, -.012]], .032, '#f2a03a', .02); ellipse(ctx, lx + sw + .04, -.01, .06, .02); fillStroke(ctx, '#f2a03a', .01); }
  // tail
  const tl = lerp(.95, .26, m), tx0 = -rx * .85, ty0 = cy - .02, tx1 = tx0 - tl, ty1 = cy - lerp(.06, .26, m) + Math.sin(t * 3) * .02;
  limb(ctx, [[tx0, ty0], [(tx0 + tx1) / 2, (ty0 + ty1) / 2 + .03], [tx1, ty1]], lerp(.07, .045, m), darkC);
  for (let i = -1; i <= 1; i++) { ctx.save(); ctx.translate(tx1, ty1); ctx.rotate(Math.PI + i * .4 * (.4 + m)); const L = lerp(.1, .2, m) + (i === 0 ? .03 : 0); ellipse(ctx, L * .55, 0, L * .6, L * .2); fillStroke(ctx, i === 0 ? bellyC : darkC, .012); ctx.restore(); }
  // body
  const bp_ = () => ellipse(ctx, 0, cy, rx, ry, -.08 * (1 - m));
  bp_(); fillStroke(ctx, bodyC, .018);
  ctx.save(); bp_(); ctx.clip(); ellipse(ctx, rx * .2, cy + ry * .7, rx * 1.1, ry * .75); ctx.fillStyle = bellyC; ctx.fill(); ctx.restore(); bp_(); ctx.lineWidth = .018; ctx.strokeStyle = INK; ctx.stroke();
  // arm with claws (dino) / wing (bird)
  if (m < .85) { const k = 1 - m; limb(ctx, [[rx * .35, cy + ry * .1], [rx * .35 + .14 * k, cy + ry * .5], [rx * .35 + .22 * k, cy + ry * .38]], .04, bodyC, .016); for (const d of [-.02, .02, .05]) line(ctx, rx * .35 + .22 * k, cy + ry * .38, rx * .35 + .27 * k, cy + ry * .38 + d + .02, .014); }
  { const ws = .2 + m * .8, fl = (o.flap || 0); ctx.save(); ctx.translate(-.02, cy - ry * .15); ctx.rotate(-.3 + fl); ellipse(ctx, -rx * .3 * ws, 0, rx * .7 * ws, ry * .5 * ws); fillStroke(ctx, darkC, .014);
    for (let i = 0; i < 3; i++) line(ctx, -rx * .2 * ws - i * rx * .2 * ws, -ry * .08 * ws, -rx * .6 * ws - i * rx * .15 * ws, ry * .22 * ws, .01, 'rgba(34,28,34,.6)'); ctx.restore(); }
  // neck + head
  const hr = lerp(.13, .165, m), hx = lerp(rx + .1, .27, m), hy = cy - lerp(.3, ry + .08, m) + (o.headDip || 0);
  limb(ctx, [[rx * .55, cy - ry * .3], [(rx * .55 + hx) / 2, (cy - ry * .3 + hy) / 2], [hx, hy]], lerp(.1, .13, m), bodyC, .02);
  const bl = lerp(.2, .13, m), a = sing;
  if (a > 0) { path(ctx, [[hx + hr * .5, hy + .02], [hx + hr * .5 + bl, hy + .02 + a * .08], [hx + hr * .5, hy + hr * .35 + a * .03]]); ctx.fillStyle = '#7a2230'; ctx.fill(); }
  path(ctx, [[hx + hr * .55, hy - hr * .3], [hx + hr * .55 + bl, hy + .005], [hx + hr * .55, hy + .02]]); fillStroke(ctx, '#f5a623', .012);
  path(ctx, [[hx + hr * .5, hy + .03], [hx + hr * .45 + bl * .85, hy + .02 + a * .08], [hx + hr * .5, hy + hr * .35 + a * .03]]); fillStroke(ctx, '#f5a623', .012);
  if (m < .6) for (let i = 0; i < 3; i++) { const x = hx + hr * .7 + i * .045; path(ctx, [[x - .012, hy + .03], [x, hy + .075], [x + .012, hy + .03]]); ctx.fillStyle = '#fff'; ctx.fill(); }
  circle(ctx, hx, hy, hr); fillStroke(ctx, bodyC, .018);
  // crest feathers
  for (let i = 0; i < 3; i++) { ctx.save(); ctx.translate(hx - hr * .3 + i * hr * .15, hy - hr * .85); ctx.rotate(-.7 + i * .45 + Math.sin(t * 4 + i) * .06); const L = lerp(.08, .12, m); ellipse(ctx, 0, -L * .6, L * .28, L * .7); fillStroke(ctx, i === 1 ? bellyC : darkC, .01); ctx.restore(); }
  circle(ctx, hx - hr * .1, hy + hr * .35, hr * .18); ctx.fillStyle = 'rgba(255,110,110,.45)'; ctx.fill();
  dinoEye(ctx, hx + hr * .15, hy - hr * .12, hr * .34, o.eye || 'normal', o.look || [.4, 0], o.brow || 0, o.blink || 0);
  ctx.restore();
}
// ---------- tiny early mammal (faces right) ----------
function drawShrew(ctx, o) {
  const s = o.s || 220, flip = o.flip || 1, t = o.t || 0, ph = o.ph || 0;
  ctx.save(); ctx.translate(o.x, o.y);
  if (o.shadow !== false) { ctx.save(); ctx.scale(s * flip, s); ellipse(ctx, 0, 0, .5, .05); ctx.fillStyle = 'rgba(40,20,30,.22)'; ctx.fill(); ctx.restore(); }
  ctx.scale(s * flip, s * (o.squash || 1)); ctx.translate(0, -(o.hop || 0) / s);
  const body = '#a9795a', belly = '#e8cdb0';
  const tw = Math.sin(t * 5) * .06;
  limb(ctx, [[-.4, -.3], [-.7, -.35 + tw], [-.95, -.22 + tw * 1.5]], .04, '#d9a98e', .02);
  for (const side of [0, 1]) { const sw = o.walk ? Math.sin(ph + side * Math.PI) * .08 : 0; limb(ctx, [[side ? .15 : -.2, -.18], [(side ? .15 : -.2) + sw, -.02]], .08, body, .02); }
  ellipse(ctx, 0, -.3, .46, .27); fillStroke(ctx, body, .02);
  ctx.save(); ellipse(ctx, 0, -.3, .46, .27); ctx.clip(); ellipse(ctx, .05, -.12, .5, .16); ctx.fillStyle = belly; ctx.fill(); ctx.restore();
  path(ctx, [[.3, -.44], [.82, -.27], [.3, -.15]]); fillStroke(ctx, body, .02);
  circle(ctx, .83, -.27, .035); ctx.fillStyle = '#ff7a90'; ctx.fill();
  circle(ctx, .12, -.56, .1); fillStroke(ctx, '#e0a090', .02); circle(ctx, .12, -.56, .05); ctx.fillStyle = '#ffb8c0'; ctx.fill();
  for (const d of [-.05, .0, .05]) line(ctx, .6, -.26 + d * .4, .85, -.3 + d * 1.6, .008);
  dinoEye(ctx, .4, -.36, .075, o.eye || 'wide', o.look || [.5, .3], 0, o.blink || 0);
  ctx.restore();
}
// ---------- misc cartoon animals for the "no whales, no horses" cards ----------
function drawWhale(ctx, x, y, s, t = 0) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  const sp = Math.sin(t * 3) * .05;
  ctx.beginPath(); ctx.moveTo(-.5, -.12); ctx.quadraticCurveTo(-.75, -.2 + sp, -.85, -.45 + sp); ctx.quadraticCurveTo(-.62, -.42 + sp, -.55, -.3); ctx.quadraticCurveTo(-.7, -.05, -.85, .02 - sp); ctx.quadraticCurveTo(-.55, .0, -.45, -.02); ctx.closePath(); fillStroke(ctx, '#3d82cf', .02);
  const b = () => { ctx.beginPath(); ctx.moveTo(-.55, -.1); ctx.quadraticCurveTo(-.5, -.5, .05, -.5); ctx.quadraticCurveTo(.6, -.5, .62, -.15); ctx.quadraticCurveTo(.45, .12, -.05, .12); ctx.quadraticCurveTo(-.45, .1, -.55, -.1); ctx.closePath(); };
  b(); fillStroke(ctx, '#4a95e0', .022); ctx.save(); b(); ctx.clip(); ellipse(ctx, .15, .12, .8, .16); ctx.fillStyle = '#e6f3ff'; ctx.fill(); ctx.restore(); b(); ctx.lineWidth = .022; ctx.strokeStyle = INK; ctx.stroke();
  dinoEye(ctx, .4, -.22, .04, 'normal', [.5, 0]);
  ctx.beginPath(); ctx.arc(.5, -.05, .08, .2, 1.6); ctx.lineWidth = .014; ctx.strokeStyle = INK; ctx.stroke();
  for (const d of [-1, 1]) { ctx.beginPath(); ctx.moveTo(.05, -.5); ctx.quadraticCurveTo(.05 + d * .1, -.7, .05 + d * .22, -.62); ctx.lineWidth = .03; ctx.strokeStyle = '#a8dcff'; ctx.lineCap = 'round'; ctx.stroke(); }
  ctx.restore();
}
function drawHorse(ctx, x, y, s, t = 0) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  const c = '#b9783a', d = '#5a3a22';
  for (const lx of [-.32, .3]) limb(ctx, [[lx, -.45], [lx - .02, -.02]], .06, d, .02);
  limb(ctx, [[-.38, -.55], [-.5, -.4 + Math.sin(t * 4) * .04], [-.52, -.15]], .07, d, .02);
  ellipse(ctx, 0, -.52, .4, .19, 0); fillStroke(ctx, c, .02);
  limb(ctx, [[.28, -.6], [.45, -.9]], .15, c, .02);
  limb(ctx, [[.26, -.66], [.4, -.95]], .05, d, .0);
  ellipse(ctx, .56, -.97, .17, .085, .55); fillStroke(ctx, c, .02);
  path(ctx, [[.46, -1.04], [.5, -1.18], [.54, -1.04]]); fillStroke(ctx, c, .012);
  dinoEye(ctx, .54, -1.0, .025, 'normal', [.4, 0]);
  limb(ctx, [[.3, -.6], [.35, -.5]], .0, d, .0);
  for (const lx of [-.2, .2]) limb(ctx, [[lx, -.4], [lx + .02, -.02]], .065, c, .02);
  ctx.restore();
}
function bigX(ctx, x, y, s, k = 1, col = '#d42a2a') {
  if (k <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(s * k, s * k); ctx.lineCap = 'round';
  for (const w of [.2, .13]) { ctx.beginPath(); ctx.moveTo(-.5, -.5); ctx.lineTo(.5, .5); ctx.moveTo(.5, -.5); ctx.lineTo(-.5, .5); ctx.lineWidth = w; ctx.strokeStyle = w > .15 ? INK : col; ctx.stroke(); }
  ctx.restore();
}
function checkMark(ctx, x, y, s, k = 1, col = '#2f9a4a') {
  if (k <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(s * k, s * k); ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  for (const w of [.2, .13]) { ctx.beginPath(); ctx.moveTo(-.4, .05); ctx.lineTo(-.12, .35); ctx.lineTo(.45, -.4); ctx.lineWidth = w; ctx.strokeStyle = w > .15 ? INK : col; ctx.stroke(); }
  ctx.restore();
}
function card(ctx, x, y, w, h, fill = '#fffaf0', rot = 0) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot);
  ctx.fillStyle = 'rgba(0,0,0,.25)'; ctx.beginPath(); ctx.roundRect(-w / 2 + 10, -h / 2 + 14, w, h, 26); ctx.fill();
  ctx.beginPath(); ctx.roundRect(-w / 2, -h / 2, w, h, 26); fillStroke(ctx, fill, 9); ctx.restore();
}
// ---------- plants & terrain ----------
function drawFern(ctx, x, y, s, t, seed = 1, col = '#3f9e4f') {
  const R = rng(seed); ctx.save(); ctx.translate(x, y);
  for (let i = 0; i < 9; i++) {
    const a = -Math.PI / 2 + (i - 4) * .26 + Math.sin(t * 1.3 + i) * .03, L = s * (.7 + R() * .5);
    const ex = Math.cos(a) * L, ey = Math.sin(a) * L, cx = Math.cos(a) * L * .5 + (i - 4) * s * .05, cy = Math.sin(a) * L * .55 - s * .15;
    ctx.beginPath(); ctx.moveTo(0, 0); ctx.quadraticCurveTo(cx, cy, ex, ey + s * .25); ctx.lineWidth = s * .07; ctx.strokeStyle = INK; ctx.lineCap = 'round'; ctx.stroke();
    ctx.lineWidth = s * .045; ctx.strokeStyle = i % 2 ? col : mix(col, '#9be07a', .4); ctx.stroke();
  }
  ctx.restore();
}
function drawPalm(ctx, x, y, h, t, seed = 1) {
  const R = rng(seed); const lean = (R() - .5) * 90;
  ctx.save(); ctx.translate(x, y);
  ctx.beginPath(); ctx.moveTo(0, 0); ctx.quadraticCurveTo(lean * .2, -h * .5, lean, -h); ctx.lineWidth = h * .075; ctx.strokeStyle = INK; ctx.lineCap = 'round'; ctx.stroke(); ctx.lineWidth = h * .05; ctx.strokeStyle = '#a86b3c'; ctx.stroke();
  for (let i = 0; i < 7; i++) {
    const a = -Math.PI / 2 + (i - 3) * .55 + Math.sin(t * 1.5 + i) * .04, L = h * .42;
    ctx.beginPath(); ctx.moveTo(lean, -h); ctx.quadraticCurveTo(lean + Math.cos(a) * L * .6, -h + Math.sin(a) * L * .7 - h * .1, lean + Math.cos(a) * L, -h + Math.sin(a) * L + h * .12);
    ctx.lineWidth = h * .075; ctx.strokeStyle = INK; ctx.stroke(); ctx.lineWidth = h * .05; ctx.strokeStyle = i % 2 ? '#3fa35b' : '#5cc46c'; ctx.stroke();
  }
  ctx.restore();
}
function hillLayer(ctx, base, amp, seed, col, hz = 0, sky = '#bfe6f8', x0 = -300, x1 = 1400) {
  const R = rng(seed), ph = R() * 6, f1 = .003 + R() * .002;
  ctx.beginPath(); ctx.moveTo(x0, base + 900);
  for (let x = x0; x <= x1; x += 20) ctx.lineTo(x, base - amp * (.55 + .45 * Math.sin(x * f1 + ph)) - amp * .25 * Math.sin(x * f1 * 2.7 + ph * 2));
  ctx.lineTo(x1, base + 900); ctx.closePath(); ctx.fillStyle = mix(col, sky, hz); ctx.fill();
  ctx.lineWidth = 5; ctx.strokeStyle = mix('#245e33', sky, hz); ctx.stroke();
}
function jungleBG(ctx, t, cam, o = {}) {
  const ground = o.ground || 1250;
  applyCam(ctx, cam, .06); drawSky(ctx, o.skyTop || '#3ea6ee', o.skyBot || '#d3f0fb', -500, 1000);
  if (o.sun !== false) { applyCam(ctx, cam, .08); const s = o.sun || [880, 240, 80]; drawSun(ctx, s[0], s[1], s[2], t, .9); }
  applyCam(ctx, cam, .12); drawCloud(ctx, 150 + t * 5, 300, 110, 1); drawCloud(ctx, 800 + t * 4, 180, 80, 2); drawCloud(ctx, 1100 + t * 3, 450, 70, 3, .9);
  applyCam(ctx, cam, .25); hillLayer(ctx, ground - 330, 170, 3, '#6dc27a', .5);
  applyCam(ctx, cam, .4); hillLayer(ctx, ground - 190, 150, 7, '#4fae5c', .25);
  applyCam(ctx, cam, .55); drawPalm(ctx, 120, ground - 120, 520, t, 2); drawPalm(ctx, 960, ground - 140, 600, t, 5);
  applyCam(ctx, cam, 1);
  const g = ctx.createLinearGradient(0, ground - 80, 0, ground + 800); g.addColorStop(0, '#6fcf6f'); g.addColorStop(1, '#2f8f4a');
  ctx.fillStyle = g; ctx.fillRect(-1000, ground - 80, 3200, 3000);
  ctx.fillStyle = 'rgba(255,255,255,.14)'; ctx.fillRect(-1000, ground - 80, 3200, 10);
  const R = rng(9); ctx.strokeStyle = 'rgba(30,110,50,.55)'; ctx.lineWidth = 6; ctx.lineCap = 'round';
  for (let i = 0; i < 28; i++) { const x = R() * 1400 - 150, y = ground - 40 + R() * 700; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x - 8, y - 24); ctx.moveTo(x, y); ctx.lineTo(x + 10, y - 22); ctx.stroke(); }
}
function iceBG(ctx, t, cam, a, o = {}) {
  const ground = o.ground || 1250;
  applyCam(ctx, cam, .06); drawSky(ctx, mix('#3ea6ee', '#a9c7e6', a), mix('#d3f0fb', '#f3f8ff', a), -500, 1000);
  applyCam(ctx, cam, .25); hillLayer(ctx, ground - 330, 170, 3, mixHex('#6dc27a', '#e8f2fb', a), .45);
  applyCam(ctx, cam, .4); hillLayer(ctx, ground - 190, 150, 7, mixHex('#4fae5c', '#f4f9ff', a), .2);
  applyCam(ctx, cam, .55);
  if (a > .5) { for (const [x, h, sd] of [[110, 500, 2], [980, 560, 5]]) { ctx.save(); ctx.translate(x, ground - 120); const R = rng(sd); ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(0, -h); ctx.lineWidth = h * .07; ctx.strokeStyle = INK; ctx.stroke(); ctx.lineWidth = h * .045; ctx.strokeStyle = '#a58a6a'; ctx.stroke(); for (let i = 0; i < 4; i++) { const yy = -h * (.45 + i * .14), dir = i % 2 ? 1 : -1; ctx.beginPath(); ctx.moveTo(0, yy); ctx.lineTo(dir * h * (.22 - i * .03), yy - h * .12); ctx.lineWidth = h * .05; ctx.strokeStyle = INK; ctx.stroke(); ctx.lineWidth = h * .03; ctx.strokeStyle = '#a58a6a'; ctx.stroke(); } ctx.restore(); } }
  else { drawPalm(ctx, 120, ground - 120, 520, t, 2); drawPalm(ctx, 960, ground - 140, 600, t, 5); }
  applyCam(ctx, cam, 1);
  const g = ctx.createLinearGradient(0, ground - 80, 0, ground + 800); g.addColorStop(0, mix('#6fcf6f', '#ffffff', a)); g.addColorStop(1, mix('#2f8f4a', '#c4dcf2', a));
  ctx.fillStyle = g; ctx.fillRect(-1000, ground - 80, 3200, 3000);
  const R = rng(11); ctx.fillStyle = `rgba(180,210,240,${.5 * a})`; for (let i = 0; i < 14; i++) { ellipse(ctx, R() * 1300 - 100, ground + 20 + R() * 650, 90 + R() * 80, 12 + R() * 10); ctx.fill(); }
}
function snowfall(ctx, t, amt = 1, wind = 60) {
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); const R = rng(21);
  for (let i = 0; i < 160 * amt; i++) {
    const sp = 140 + R() * 260, x = ((R() * 1400 + t * wind * (.4 + R()) + Math.sin(t * 2 + i) * 20) % 1300) - 100, y = ((R() * 2300 + t * sp) % 2200) - 120, r = 3 + R() * 8;
    circle(ctx, x, y, r); ctx.fillStyle = `rgba(255,255,255,${.65 + R() * .3})`; ctx.fill();
  }
  ctx.restore();
}
function drawSpace(ctx, t, bot = '#1a1650') {
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#05051a'); g.addColorStop(1, bot); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  const R = rng(5); for (let i = 0; i < 120; i++) { const x = R() * W, y = R() * H, r = .8 + R() * 2.6; circle(ctx, x, y, r); ctx.fillStyle = `rgba(255,255,255,${.4 + .5 * Math.abs(Math.sin(t * 2 + i))})`; ctx.fill(); }
}
function drawEarth(ctx, x, y, r, t = 0) {
  ctx.save();
  const gl = ctx.createRadialGradient(x, y, r * .95, x, y, r * 1.25); gl.addColorStop(0, 'rgba(130,200,255,.55)'); gl.addColorStop(1, 'rgba(130,200,255,0)'); ctx.fillStyle = gl; ctx.fillRect(x - r * 1.3, y - r * 1.3, r * 2.6, r * 2.6);
  circle(ctx, x, y, r); ctx.fillStyle = '#2d86d6'; ctx.fill(); ctx.save(); circle(ctx, x, y, r); ctx.clip();
  const bl = [[.28, .08, .3, .2, .5, '#4fae5c'], [.42, .5, .13, .27, .15, '#4fae5c'], [-.52, -.28, .24, .3, -.3, '#4fae5c'], [-.1, -.6, .22, .12, .2, '#d9f1ff']];
  for (const [bx, by, rx, ry, rot, c] of bl) { ellipse(ctx, x + bx * r, y + by * r, rx * r, ry * r, rot); ctx.fillStyle = c; ctx.fill(); }
  ctx.fillStyle = 'rgba(255,255,255,.25)'; ellipse(ctx, x - r * .3, y - r * .35, r * .4, r * .22, -.5); ctx.fill();
  ctx.fillStyle = 'rgba(10,20,60,.3)'; ctx.beginPath(); ctx.arc(x + r * .35, y + r * .2, r * 1.05, -1.2, 2.2); ctx.arc(x, y, r, 2.2, -1.2, true); ctx.fill(); ctx.restore();
  circle(ctx, x, y, r); ctx.lineWidth = 8; ctx.strokeStyle = INK; ctx.stroke(); ctx.restore();
}
function drawAsteroid(ctx, x, y, r, ang, t, fire = 1) {
  // ang: direction of travel; trail goes the opposite way
  ctx.save(); ctx.translate(x, y); ctx.rotate(ang);
  if (fire > 0) {
    const L = r * (5 + Math.sin(t * 30) * .4) * fire; ctx.globalCompositeOperation = 'lighter';
    for (const [k, c] of [[1, 'rgba(255,90,20,.55)'], [.7, 'rgba(255,170,40,.65)'], [.42, 'rgba(255,240,170,.85)']]) { ctx.beginPath(); ctx.moveTo(0, -r * k * 1.05); ctx.quadraticCurveTo(-L * .5, -r * k * .9 + Math.sin(t * 25) * r * .12, -L * k, Math.sin(t * 19) * r * .1); ctx.quadraticCurveTo(-L * .5, r * k * .9, 0, r * k * 1.05); ctx.fillStyle = c; ctx.fill(); }
    ctx.globalCompositeOperation = 'source-over';
  }
  ctx.beginPath(); const R = rng(8); const pts = 11; for (let i = 0; i < pts; i++) { const a = i / pts * TAU, rr = r * (.85 + R() * .3); i ? ctx.lineTo(Math.cos(a) * rr, Math.sin(a) * rr) : ctx.moveTo(Math.cos(a) * rr, Math.sin(a) * rr); } ctx.closePath(); fillStroke(ctx, '#6b5a58', r * .09);
  ctx.save(); ctx.clip(); ctx.fillStyle = 'rgba(30,10,10,.32)'; ctx.fillRect(-r, -r * .1, r * 2, r * 1.2); ctx.fillStyle = 'rgba(255,170,100,.4)'; ctx.fillRect(-r, -r, r * .7, r * 2); ctx.restore();
  for (const [cx, cy, cr] of [[.2, -.2, .22], [-.3, .25, .17], [.35, .3, .12]]) { circle(ctx, cx * r, cy * r, cr * r); ctx.fillStyle = 'rgba(40,20,20,.5)'; ctx.fill(); }
  ctx.restore();
}
function thermo(ctx, x, y, s, level, col = '#e8392f') {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  rrect(ctx, -.09, -1, .18, 1.0, .09); fillStroke(ctx, '#f6f6f8', .035);
  circle(ctx, 0, .08, .17); fillStroke(ctx, col, .035);
  ctx.save(); rrect(ctx, -.09, -1, .18, 1.0, .09); ctx.clip(); ctx.fillStyle = col; ctx.fillRect(-.07, -level, .14, level + .05); ctx.restore();
  rrect(ctx, -.09, -1, .18, 1.0, .09); ctx.lineWidth = .035; ctx.strokeStyle = INK; ctx.stroke();
  for (let i = 1; i < 6; i++) line(ctx, .09, -i * .16, .2, -i * .16, .02);
  ctx.restore();
}
function thought(ctx, x, y, w, h, tx, ty) {
  ctx.save();
  for (const [k, r] of [[.25, 16], [.5, 26], [.75, 38]]) { circle(ctx, lerp(tx, x, k), lerp(ty, y + h / 2, k), r); fillStroke(ctx, '#fff', 7); }
  ctx.beginPath(); ctx.roundRect(x - w / 2, y - h / 2, w, h, h * .35); fillStroke(ctx, '#fff', 9); ctx.restore();
}
function lineCover(ctx, a) { if (a <= 0) return; ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = clamp(a); ctx.fillStyle = '#fff'; ctx.fillRect(0, 0, W, H); ctx.restore(); }
