// Renders each label as a transparent PNG (typeset in code, never by AI).  node labels.js labels.json
const { chromium } = require('playwright');
const fs = require('fs'), path = require('path');
const FONT = '/home/user/claude-animation-skills/kit/fonts';
const b64 = w => 'data:font/woff2;base64,' + fs.readFileSync(`${FONT}/poppins-latin-${w}-normal.woff2`).toString('base64');
const F6 = b64(600), F5 = b64(500);
const spec = JSON.parse(fs.readFileSync(process.argv[2] || 'labels.json', 'utf8'));
(async () => {
  const b = await chromium.launch(); const p = await b.newPage({ deviceScaleFactor: 1 });
  fs.mkdirSync('labels', { recursive: true });
  for (const L of spec) {
    const kind = L.kind || 'tag';
    const html = `<html><head><style>
      @font-face{font-family:P;src:url(${F6})}
      @font-face{font-family:P5;src:url(${F5})}
      html,body{margin:0;background:transparent}
      #l{display:inline-block;padding:10px 26px 12px;font-family:P;font-size:${L.size || 44}px;letter-spacing:.2px;white-space:nowrap}
      .tag{color:#fff;background:#6d3fd8;border-radius:999px;box-shadow:0 6px 18px rgba(40,20,90,.28)}
      .ink{color:#5b2fc9;background:rgba(255,255,255,.88);border-radius:14px;border:3px solid #6d3fd8}
      .cap{color:#fff;background:rgba(20,18,28,.78);border-radius:12px;font-family:P5;font-size:${L.size || 38}px;padding:8px 22px 10px}
      .brand{color:#1d1a24;font-size:${L.size || 56}px;letter-spacing:1px;padding:0}
      .note{color:#2b2540;background:#ffe58a;border-radius:10px;font-family:P5;transform:rotate(-2deg)}
    </style></head><body><span id="l" class="${kind}">${L.text}</span></body></html>`;
    await p.setContent(html); await p.evaluate(() => document.fonts.ready);
    const el = await p.$('#l'); await el.screenshot({ path: path.join('labels', L.id + '.png'), omitBackground: true });
  }
  await b.close(); console.log('labels:', spec.length);
})();
