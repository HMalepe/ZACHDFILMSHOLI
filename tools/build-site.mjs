#!/usr/bin/env node
// Builds the Solupair Media site (static HTML) from studio/styles.json.
//   node tools/build-site.mjs           write the pages
//   node tools/build-site.mjs --check   exit 1 if any page is out of date (CI)
// No dependencies. Episodes are read in the browser from /reels/episodes.json, so a new reel needs no rebuild.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const STYLES = JSON.parse(fs.readFileSync(path.join(ROOT, 'studio/styles.json'), 'utf8'));
const EMAIL = 'info@solupair.co.za';
const SITE = 'Solupair Media';
const CHECK = process.argv.includes('--check');

const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const mailto = (subject, body = '') => `mailto:${EMAIL}?subject=${encodeURIComponent(subject)}${body ? '&body=' + encodeURIComponent(body) : ''}`;
const BRIEF = 'Hi Solupair Media,\n\nTopic:\nAudience:\nWhere it will be shown:\nLength:\nStyle (number or name):\nLanguage / voice:\nDeadline:\nBudget range:\n\nThanks,';
const published = s => s.status === 'approved' && s.demoVideo;

// ---------- placeholder art: one abstract motif per style (honest: labelled "demo in production") ----------
const G = `<defs><linearGradient id="g" x1="0" x2="1"><stop offset="0" stop-color="#19d9ff"/><stop offset=".55" stop-color="#7a5cff"/><stop offset="1" stop-color="#ff3fc8"/></linearGradient></defs>`;
const MOTIF = {
  'cinematic-3d': `<rect width="320" height="200" fill="#0f0e14"/><ellipse cx="160" cy="215" rx="230" ry="70" fill="#1d1a27"/><circle cx="160" cy="92" r="46" fill="url(#g)" opacity=".95"/><circle cx="146" cy="78" r="14" fill="#fff" opacity=".35"/><path d="M40 160 Q160 120 280 160" stroke="#fff" stroke-opacity=".25" fill="none" stroke-width="2"/><circle cx="252" cy="54" r="3" fill="#fff"/><circle cx="62" cy="40" r="2" fill="#fff" opacity=".7"/>`,
  'parallax-2-5d': `<rect width="320" height="200" fill="#f3e3cf"/><circle cx="236" cy="62" r="26" fill="#ffb86b"/><path d="M0 130 L60 80 L120 125 L190 70 L260 120 L320 90 V200 H0Z" fill="#c9a6e8"/><path d="M0 155 L80 112 L150 150 L230 110 L320 150 V200 H0Z" fill="#7a5cff" opacity=".75"/><path d="M0 178 Q90 150 170 176 T320 170 V200 H0Z" fill="#2c2350"/>`,
  'editorial-mixed-media': `<rect width="320" height="200" fill="#ece7de"/><rect x="36" y="30" width="120" height="140" fill="#15131a"/><rect x="132" y="56" width="150" height="96" fill="#ff3fc8" opacity=".85" transform="rotate(-4 207 104)"/><circle cx="96" cy="100" r="34" fill="#19d9ff" opacity=".9"/><text x="150" y="120" font-family="Georgia,serif" font-style="italic" font-size="34" fill="#fff">idea</text><path d="M30 182 H290" stroke="#15131a" stroke-width="2"/>`,
  'isometric-worlds': `<rect width="320" height="200" fill="#e7f3f0"/><path d="M160 40 L260 95 L160 150 L60 95Z" fill="#cfe7d9" stroke="#15131a" stroke-width="2"/><path d="M128 70 l20 -11 20 11 v26 l-20 11 -20 -11Z" fill="#7a5cff"/><path d="M188 86 l18 -10 18 10 v38 l-18 10 -18 -10Z" fill="#19d9ff"/><path d="M98 102 l14 -8 14 8 v14 l-14 8 -14 -8Z" fill="#ff3fc8"/><path d="M60 95 V120 L160 175 L260 120 V95" fill="none" stroke="#15131a" stroke-width="2"/>`,
  'scientific-visualisation': `<rect width="320" height="200" fill="#0c1220"/><g stroke="url(#g)" stroke-width="3" fill="none"><path d="M90 20 C150 60 170 140 230 180"/><path d="M230 20 C170 60 150 140 90 180"/></g><g fill="#fff"><circle cx="118" cy="48" r="5"/><circle cx="202" cy="48" r="5"/><circle cx="148" cy="88" r="5"/><circle cx="172" cy="112" r="5"/><circle cx="118" cy="152" r="5"/><circle cx="202" cy="152" r="5"/></g><g stroke="#fff" stroke-opacity=".5"><path d="M118 48 H202M148 88 H172M118 152 H202"/></g>`,
  'whiteboard-line-art': `<rect width="320" height="200" fill="#fbfaf7"/><g fill="none" stroke="#15131a" stroke-width="3" stroke-linecap="round"><path d="M96 118 C80 70 140 46 170 62 C200 40 250 70 232 110 C250 140 200 156 176 142 C150 160 104 150 96 118Z"/><path d="M130 80 q14 10 4 24 M170 70 q-6 18 10 26 M206 92 q-16 8 -6 24"/><path d="M60 170 h70" stroke="#7a5cff"/></g><path d="M246 138 l40 34" stroke="#15131a" stroke-width="10" stroke-linecap="round"/><path d="M246 138 l-6 -6" stroke="#7a5cff" stroke-width="10" stroke-linecap="round"/>`,
  'character-2d': `<rect width="320" height="200" fill="#ffe6a8"/><circle cx="120" cy="80" r="30" fill="#fff" stroke="#15131a" stroke-width="4"/><circle cx="111" cy="76" r="4"/><circle cx="130" cy="76" r="4"/><path d="M110 92 q10 8 20 0" stroke="#15131a" stroke-width="3" fill="none"/><rect x="104" y="112" width="34" height="42" rx="12" fill="#1e8a46" stroke="#15131a" stroke-width="4"/><path d="M112 154 v26 M130 154 v26" stroke="#15131a" stroke-width="5" stroke-linecap="round"/><rect x="176" y="46" width="104" height="54" rx="22" fill="#fff" stroke="#15131a" stroke-width="4"/><text x="228" y="81" text-anchor="middle" font-family="Arial,sans-serif" font-weight="700" font-size="26" fill="#15131a">why?</text>`,
  'kinetic-typography': `<rect width="320" height="200" fill="#15131a"/><text x="28" y="84" font-family="Georgia,serif" font-size="54" font-weight="700" fill="#fff">ONE</text><text x="28" y="146" font-family="Georgia,serif" font-style="italic" font-size="58" fill="url(#g)">number</text><rect x="214" y="44" width="78" height="8" fill="#19d9ff"/><rect x="214" y="60" width="52" height="8" fill="#ff3fc8"/>`,
  'documentary-motion': `<rect width="320" height="200" fill="#e9e3d6"/><path d="M30 120 C70 80 120 140 170 100 S260 70 290 96" stroke="#15131a" stroke-width="2" fill="none" stroke-dasharray="6 6"/><circle cx="170" cy="100" r="7" fill="#ff3fc8"/><circle cx="170" cy="100" r="16" fill="none" stroke="#ff3fc8"/><path d="M30 170 H290" stroke="#15131a" stroke-width="2"/><g fill="#15131a"><rect x="60" y="164" width="2" height="12"/><rect x="140" y="164" width="2" height="12"/><rect x="220" y="164" width="2" height="12"/></g><text x="52" y="194" font-family="Arial" font-size="11" fill="#625d69">1800</text><text x="132" y="194" font-family="Arial" font-size="11" fill="#625d69">1900</text><text x="212" y="194" font-family="Arial" font-size="11" fill="#625d69">2000</text>`,
  'data-infographics': `<rect width="320" height="200" fill="#0f0e14"/><g fill="url(#g)"><rect x="50" y="120" width="30" height="50" rx="4"/><rect x="96" y="96" width="30" height="74" rx="4"/><rect x="142" y="70" width="30" height="100" rx="4"/><rect x="188" y="88" width="30" height="82" rx="4"/><rect x="234" y="40" width="30" height="130" rx="4"/></g><path d="M40 170 H280" stroke="#fff" stroke-opacity=".4"/><path d="M65 112 L111 88 L157 62 L203 80 L249 32" stroke="#fff" stroke-width="2" fill="none"/>`,
  'paper-craft-stop-motion': `<rect width="320" height="200" fill="#d9eef0"/><path d="M0 150 Q60 120 120 148 T240 140 T320 150 V200 H0Z" fill="#8fd18f"/><path d="M0 168 Q80 150 160 170 T320 164 V200 H0Z" fill="#5fb36a"/><g filter="drop-shadow(3px 4px 0 rgba(0,0,0,.18))"><path d="M190 140 l30 -60 30 60Z" fill="#ffb86b"/><circle cx="104" cy="66" r="22" fill="#ffe14d"/><path d="M60 140 h56 v-34 l-28 -20 -28 20Z" fill="#ff8fa3"/></g>`,
  'interface-explainers': `<rect width="320" height="200" fill="#eef0f6"/><rect x="40" y="26" width="240" height="150" rx="14" fill="#fff" stroke="#15131a" stroke-width="2"/><rect x="40" y="26" width="240" height="26" rx="14" fill="#15131a"/><circle cx="58" cy="39" r="4" fill="#ff3fc8"/><circle cx="72" cy="39" r="4" fill="#ffe14d"/><circle cx="86" cy="39" r="4" fill="#19d9ff"/><rect x="60" y="70" width="110" height="10" rx="5" fill="#d9d2c6"/><rect x="60" y="90" width="80" height="10" rx="5" fill="#d9d2c6"/><rect x="60" y="120" width="90" height="30" rx="15" fill="url(#g)"/><path d="M196 128 l0 30 8 -8 6 13 6 -3 -6 -13 11 0Z" fill="#15131a"/>`,
};
const art = (s, label) => `<svg viewBox="0 0 320 200" role="img" aria-label="${esc(label || s.name + ' (illustrative placeholder)')}">${G}${MOTIF[s.id] || ''}</svg>`;

// ---------- layout ----------
const NAV = [['/styles/', 'Styles'], ['/work/', 'Work'], ['/process/', 'Process'], ['/about/', 'About']];
function page({ title, desc, current = '', body, ogImage = '/assets/og.jpg' }) {
  const fullTitle = title ? `${title} · ${SITE}` : `${SITE} · Educational explainer films`;
  return `<!DOCTYPE html>
<html lang="en-ZA">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(fullTitle)}</title>
<meta name="description" content="${esc(desc)}">
<meta property="og:title" content="${esc(fullTitle)}">
<meta property="og:description" content="${esc(desc)}">
<meta property="og:image" content="${esc(ogImage)}">
<meta property="og:type" content="website">
<meta name="theme-color" content="#0f0e14">
<link rel="icon" href="/assets/favicon.png" type="image/png">
<link rel="apple-touch-icon" href="/assets/icon-512.png">
<link rel="preload" href="/assets/fonts/Lora-Variable.ttf" as="font" type="font/ttf" crossorigin>
<link rel="stylesheet" href="/assets/site.css">
</head>
<body>
<a class="skip" href="#main">Skip to content</a>
<header class="site-head">
  <div class="wrap">
    <a class="brand" href="/" aria-label="${SITE} home"><span class="mark"><img src="/assets/sp-mark.png" alt="" width="32" height="26"></span><b>Solupair <span>Media</span></b></a>
    <button class="menu-btn" aria-expanded="false" aria-controls="nav">Menu</button>
    <nav class="nav" id="nav" aria-label="Main">
      ${NAV.map(([h, t]) => `<a href="${h}"${current === h ? ' aria-current="page"' : ''}>${t}</a>`).join('\n      ')}
      <a class="cta" href="/contact/"${current === '/contact/' ? ' aria-current="page"' : ''}>Start a project</a>
    </nav>
  </div>
</header>
<main id="main">
${body}
</main>
<footer class="site-foot">
  <div class="wrap">
    <div>© 2026 ${SITE} · <a href="mailto:${EMAIL}">${EMAIL}</a></div>
    <nav aria-label="Footer">${NAV.map(([h, t]) => `<a href="${h}">${t}</a>`).join('')}<a href="/contact/">Contact</a><a href="/zachdfilms/">Our reel toolkit</a></nav>
  </div>
</footer>
<script src="/assets/site.js" defer></script>
</body>
</html>
`;
}
const ctaBand = (h = 'Got an idea that needs <em>explaining</em>?') => `<section class="dark cta-band" aria-labelledby="cta-h">
  <div class="wrap">
    <div class="eyebrow">Start a project</div>
    <h2 id="cta-h">${h}</h2>
    <p class="lede">Tell us the topic, the audience and where it will be shown. We reply with a treatment, a style recommendation and a timeline.</p>
    <div class="actions"><a class="email-big" href="${mailto('Explainer film enquiry', BRIEF)}">${EMAIL}</a></div>
  </div>
</section>`;
const styleCard = s => `<a class="style-card reveal" href="/styles/${s.slug}/">
  <div class="art">${published(s) ? `<img src="${esc(s.poster)}" alt="" loading="lazy" style="object-position:center 30%">` : art(s)}<span class="pill${published(s) ? ' live' : ''}">${published(s) ? 'Demo available' : 'Demo in production'}</span></div>
  <div class="body"><span class="num">${s.number}</span><h3>${esc(s.name)}</h3><p>${esc(s.description)}</p></div>
</a>`;
const PROCESS = [
  ['Research', 'We gather reliable sources first and record every claim, its source and how certain it is.'],
  ['Script', 'One learning objective, plain language, a hook that is honest, and an ending that lands the idea.'],
  ['Storyboard', 'Every line of narration becomes a shot: what is on screen, what moves, what the viewer reads.'],
  ['Art direction', 'We choose one of twelve styles and lock references so characters, colour and camera stay consistent.'],
  ['Production', 'Code-drawn animation, AI-assisted footage and narration, each generated only after it is approved.'],
  ['Review and delivery', 'Fact, visual, audio and accessibility checks, then captioned masters for every platform.'],
];

// ---------- pages ----------
const pages = {};

pages['index.html'] = page({
  desc: 'Solupair Media makes researched, beautifully animated explainer films for education, science, health and public understanding.',
  body: `<section class="hero">
  <div class="wrap">
    <div>
      <div class="eyebrow">Educational explainer studio · South Africa</div>
      <h1>We make hard ideas <em>visible.</em></h1>
      <p class="lede">Solupair Media researches, writes and animates explainer films for schools, science, health and public education. Every claim is sourced, every frame is designed, and you choose from twelve visual languages.</p>
      <div class="actions"><a class="btn solid" href="/contact/">Start a project <span class="arr" aria-hidden="true">→</span></a><a class="btn ghost" href="/work/">See the work</a></div>
    </div>
    <div>
      <div class="phone"><video controls playsinline muted loop preload="none" poster="/reels/power-zero/poster.jpg" data-preview aria-label="Why is 2 to the power of 0 equal to 1? A 63-second explainer"><source src="/reels/power-zero/power-zero_share.mp4" type="video/mp4"></video></div>
      <p class="caption-note">Why is 2⁰ = 1? · 63 s, code-animated, South African voice</p>
    </div>
  </div>
</section>
<div class="strip" aria-label="How we work">
  <div class="wrap">
    <div><b>Sourced</b>Every claim checked, with sources published beside the film.</div>
    <div><b>Designed</b>Twelve visual languages, chosen to fit the idea, not the trend.</div>
    <div><b>Local voices</b>Narration in South African English and other accents.</div>
    <div><b>Every format</b>9:16 for social, 16:9 for class and screen, with captions.</div>
  </div>
</div>
<section class="block" aria-labelledby="styles-h">
  <div class="wrap">
    <div class="block-head"><div><div class="eyebrow">Twelve visual languages</div><h2 id="styles-h">A style for every <em>kind</em> of idea.</h2></div><p class="lede">Some ideas want a cinematic camera. Others want a hand, a marker and a clean board. We match the look to what the viewer needs to understand.</p></div>
    <div class="style-grid">
${STYLES.map(styleCard).join('\n')}
    </div>
  </div>
</section>
<section class="block dark" aria-labelledby="work-h">
  <div class="wrap">
    <div class="block-head"><div><div class="eyebrow">Recent work</div><h2 id="work-h">Published <em>explainers.</em></h2></div><p class="lede">Short films written, fact-checked and animated in-house. Each one links to its script and sources.</p></div>
    <div class="work-grid" data-episodes data-limit="4"><noscript><p class="noscript-note">Turn on JavaScript to watch the episodes, or visit the <a href="/work/">work page</a>.</p></noscript></div>
    <div class="actions"><a class="btn light" href="/work/">All work <span class="arr" aria-hidden="true">→</span></a></div>
  </div>
</section>
<section class="block" aria-labelledby="process-h">
  <div class="wrap">
    <div class="block-head"><div><div class="eyebrow">How we work</div><h2 id="process-h">Accuracy first, <em>then</em> spectacle.</h2></div><p class="lede">A clear, approval-gated process. Nothing is generated, published or invoiced without your sign-off.</p></div>
    <div class="steps">
${PROCESS.map(([h, p], i) => `      <div class="reveal"><span class="n">${String(i + 1).padStart(2, '0')}</span><h3>${h}</h3><p>${p}</p></div>`).join('\n')}
    </div>
    <div class="actions"><a class="btn ghost" href="/process/">The full process <span class="arr" aria-hidden="true">→</span></a></div>
  </div>
</section>
<section class="block dark" aria-labelledby="pr-h" style="padding-top:0">
  <div class="wrap">
    <hr class="rule" style="margin-bottom:90px">
    <div class="block-head"><div><div class="eyebrow">Principles</div><h2 id="pr-h">What we <em>won't</em> do.</h2></div><p class="lede">Explainers shape what people believe. We take that seriously.</p></div>
    <div class="principles">
      <div class="reveal"><h3>No invented facts</h3><p>Simplifications are labelled as simplifications, open questions are presented as open, and sources sit beside every film.</p></div>
      <div class="reveal"><h3>No fake footage</h3><p>Illustrations are never passed off as real recordings or medical imaging. AI-generated footage is disclosed.</p></div>
      <div class="reveal"><h3>No surprises</h3><p>You approve the script, the look and every paid generation before it happens. You own the approved masters.</p></div>
    </div>
  </div>
</section>
${ctaBand()}`,
});

pages['styles/index.html'] = page({
  title: 'Animation styles', current: '/styles/',
  desc: 'Twelve visual languages for educational explainer films, from cinematic 3D to whiteboard line-art.',
  body: `<section class="page-head"><div class="wrap"><div class="crumbs"><a href="/">Home</a> / Styles</div><h1>Twelve <em>styles.</em></h1><p class="lede">Each style is a complete visual language with its own rules for camera, colour, motion and type. Pick one, or let us recommend the best fit for your topic and audience.</p></div></section>
<section style="padding-bottom:100px"><div class="wrap"><div class="style-grid">
${STYLES.map(styleCard).join('\n')}
</div></div></section>
${ctaBand('Not sure which style <em>fits</em>?')}`,
});

STYLES.forEach((s, i) => {
  const prev = STYLES[(i + STYLES.length - 1) % STYLES.length], next = STYLES[(i + 1) % STYLES.length];
  const media = published(s)
    ? `<div class="media portrait"><video controls playsinline muted loop preload="none" poster="${esc(s.poster)}" data-preview aria-label="${esc(s.demoNote || s.name + ' demo')}"><source src="${esc(s.demoVideo)}" type="video/mp4"></video><span class="pill live">Demo available</span></div>${s.demoNote ? `<p class="status-note">${esc(s.demoNote)}</p>` : ''}`
    : `<div class="media">${art(s)}<span class="pill">Demo in production</span></div><p class="status-note">This is an illustrative placeholder. A demonstration film in this style is in production and will appear here once approved.</p>`;
  pages[`styles/${s.slug}/index.html`] = page({
    title: s.name, current: '/styles/', desc: s.description, ogImage: published(s) ? s.poster : '/assets/og.jpg',
    body: `<section class="page-head"><div class="wrap"><div class="crumbs"><a href="/">Home</a> / <a href="/styles/">Styles</a> / ${s.number}</div><div class="eyebrow" style="margin-top:22px">${s.number} · ${esc(s.category)}</div><h1>${esc(s.name)}</h1><p class="lede">${esc(s.description)}</p></div></section>
<section><div class="wrap detail">
  <div>${media}</div>
  <div class="facts">
    <blockquote class="quote">“${esc(s.caption)}”</blockquote>
    <div><h2>Creative direction</h2><p>${esc(s.creativeDirection)}</p></div>
    <div><h2>Best for</h2><div class="chips">${s.bestFor.map(b => `<span>${esc(b)}</span>`).join('')}</div></div>
    <div><h2>What we hold ourselves to</h2><ul class="checks">${s.visualRequirements.map(v => `<li>${esc(v)}</li>`).join('')}</ul></div>
    <div class="actions" style="margin-top:6px"><a class="btn solid" href="${mailto(`Enquiry: ${s.name} film`, BRIEF.replace('Style (number or name):', `Style (number or name): ${s.number} ${s.name}`))}">Commission this style <span class="arr" aria-hidden="true">→</span></a></div>
  </div>
</div>
<div class="wrap"><nav class="pager" aria-label="More styles"><a href="/styles/${prev.slug}/"><small>← Previous</small><b>${esc(prev.name)}</b></a><a href="/styles/${next.slug}/" style="text-align:right"><small>Next →</small><b>${esc(next.name)}</b></a></nav></div></section>`,
  });
});

pages['work/index.html'] = page({
  title: 'Work', current: '/work/',
  desc: 'Published explainer films by Solupair Media, each with its script and sources.',
  body: `<section class="page-head"><div class="wrap"><div class="crumbs"><a href="/">Home</a> / Work</div><h1>The <em>work.</em></h1><p class="lede">Every film here was researched, written and animated in-house, and each links to its full script and sources. Newest first.</p></div></section>
<section style="padding-bottom:110px"><div class="wrap"><div class="work-grid" data-episodes data-light><noscript><p class="noscript-note">Turn on JavaScript to load the episode list.</p></noscript></div></div></section>
${ctaBand()}`,
});

const FULL = [
  ['Idea', 'The question, the audience, the purpose and the runtime.'],
  ['Research', 'Reliable sources gathered; every claim logged with its source and level of certainty.'],
  ['Learning objectives', 'What the viewer should understand when it ends, in one or two sentences.'],
  ['Script', 'Hook, explanation, examples and takeaway in plain language. Numbers written for the voice.'],
  ['Storyboard', 'Narration broken into shots: action, timing, composition, on-screen text, sound and transitions.'],
  ['Art direction', 'One of the twelve styles, a style reference and continuity rules for characters and camera.'],
  ['Asset plan', 'Every still, character, background, diagram and clip the film needs.'],
  ['Generation approval', 'Prompts, models, settings, clip count and cost are shown to you. Nothing runs without a yes.'],
  ['Generation', 'Small batches, tracked jobs, no silent retries of costly failures.'],
  ['Editing', 'Shots, narration, sound design, captions, titles and transitions assembled into a master.'],
  ['Quality assurance', 'Facts, continuity, legibility, pacing, sound and accessibility checked against our quality gate.'],
  ['Approval', 'You approve the final master and every asset that will be public.'],
  ['Publication', 'Approved files only, with captions, posters and source notes, delivered in every format you need.'],
];
pages['process/index.html'] = page({
  title: 'Process', current: '/process/',
  desc: 'How Solupair Media makes an explainer film, from research to publication, with approval at every gate.',
  body: `<section class="page-head"><div class="wrap"><div class="crumbs"><a href="/">Home</a> / Process</div><h1>From question to <em>film.</em></h1><p class="lede">Thirteen steps, three approval gates, and one rule: understanding comes first. Visual spectacle has to serve the lesson.</p></div></section>
<section style="padding-bottom:90px"><div class="wrap"><ol class="big-steps">${FULL.map(([b, s]) => `<li><div><b>${b}</b><span>${s}</span></div></li>`).join('')}</ol></div></section>
<section class="block dark" aria-labelledby="gate-h"><div class="wrap">
  <div class="block-head"><div><div class="eyebrow">Quality gate</div><h2 id="gate-h">Nothing ships until it <em>passes.</em></h2></div><p class="lede">Every film is checked against the same list before it goes anywhere public.</p></div>
  <div class="principles">
    <div><h3>Educational</h3><p>One clear objective. Honest hook. Claims checked against reliable sources. Simplifications not presented as complete models.</p></div>
    <div><h3>Visual and audio</h3><p>Consistent characters and camera. No malformed hands, anatomy or text. Clear narration, music that never fights the voice.</p></div>
    <div><h3>Technical and publishing</h3><p>Right aspect ratio, captions, poster, tested playback on mobile and desktop, recorded approval and licence check.</p></div>
  </div>
</div></section>
${ctaBand()}`,
});

pages['about/index.html'] = page({
  title: 'About', current: '/about/',
  desc: 'Solupair Media is a South African studio making researched, animated explainer films.',
  body: `<section class="page-head"><div class="wrap"><div class="crumbs"><a href="/">Home</a> / About</div><h1>A small studio for <em>big</em> ideas.</h1><p class="lede">Solupair Media is a South African explainer studio. We believe a good explainer is a piece of teaching first and a piece of design second, and that both deserve real craft.</p></div></section>
<section><div class="wrap prose">
  <h2>How we make films</h2>
  <p>Our pipeline combines three things. Code-drawn animation gives us exact timing, labels and diagrams that never misspell a word. AI-assisted footage, generated only after approval and always disclosed, gives us photographic and cinematic shots that would otherwise need a film crew. And a research process puts the sources on the table before a single frame is drawn.</p>
  <p>The same toolkit is open source: <a href="/zachdfilms/">see how our reels are built</a>.</p>
  <h2>Who we make them for</h2>
  <p>Schools and educators, science and health communicators, NGOs and public bodies, and organisations that need to explain something clearly to people who are busy.</p>
  <h2>Languages and voices</h2>
  <p>Narration in South African English as standard, with other accents and languages on request. Every film ships with accurate captions.</p>
  <div class="actions"><a class="btn solid" href="/contact/">Talk to us <span class="arr" aria-hidden="true">→</span></a></div>
</div></section>`,
});

pages['contact/index.html'] = page({
  title: 'Start a project', current: '/contact/',
  desc: 'Commission an explainer film from Solupair Media.',
  body: `<section class="page-head"><div class="wrap"><div class="crumbs"><a href="/">Home</a> / Contact</div><h1>Start a <em>project.</em></h1><p class="lede">Email us with a few details and we will reply with a treatment, a recommended style and a timeline.</p></div></section>
<section><div class="wrap prose">
  <p><a class="btn solid" href="${mailto('Explainer film enquiry', BRIEF)}">Email ${EMAIL} <span class="arr" aria-hidden="true">→</span></a></p>
  <div class="brief-box">
    <h3 style="margin-bottom:14px">What to include</h3>
    <ul>
      <li><b>Topic</b>: the question or idea the film should explain.</li>
      <li><b>Audience</b>: who will watch, and what they already know.</li>
      <li><b>Where it will be shown</b>: social, classroom, website, event screen.</li>
      <li><b>Length</b>: most explainers work best between 45 seconds and 3 minutes.</li>
      <li><b>Style</b>: a number from our <a href="/styles/">twelve styles</a>, or ask us to recommend one.</li>
      <li><b>Language and voice</b>, <b>deadline</b> and a <b>budget range</b>.</li>
    </ul>
  </div>
  <p class="muted">Prefer to copy the address? <a href="mailto:${EMAIL}">${EMAIL}</a></p>
</div></section>`,
});

// ---------- write / check ----------
let stale = 0;
for (const [rel, html] of Object.entries(pages)) {
  const file = path.join(ROOT, rel);
  const cur = fs.existsSync(file) ? fs.readFileSync(file, 'utf8') : null;
  if (cur === html) continue;
  if (CHECK) { console.error('out of date:', rel); stale++; continue; }
  fs.mkdirSync(path.dirname(file), { recursive: true }); fs.writeFileSync(file, html); console.log('wrote', rel);
}
if (CHECK && stale) { console.error(`${stale} page(s) out of date: run node tools/build-site.mjs`); process.exit(1); }
if (CHECK) console.log(`site up to date (${Object.keys(pages).length} pages)`);
