// node mock/render.js  ->  draws thumbs/NNN.jpg for every style in looks.json that has no picture yet (--all redraws them)
const { chromium } = require('playwright');
const fs = require('fs'), path = require('path');
const here = __dirname, thumbs = path.join(here, '..', 'thumbs');
const looks = JSON.parse(fs.readFileSync(path.join(here, 'looks.json')));
const all = process.argv.includes('--all');
const drawn = new Set(fs.existsSync(path.join(here, 'drawn.json')) ? JSON.parse(fs.readFileSync(path.join(here, 'drawn.json'))) : []);
(async () => {
  const b = await chromium.launch(), p = await b.newPage({ viewport: { width: 360, height: 640 } });
  let n = 0;
  for (const [num, look] of Object.entries(looks)) {
    const out = path.join(thumbs, String(num).padStart(3, '0') + '.jpg');
    if (fs.existsSync(out) && !(all && drawn.has(+num))) continue;
    await p.goto('file://' + path.join(here, 'mock.html') + `?t=${look}&seed=${num}`);
    await p.waitForFunction(() => document.title === 'done');
    await (await p.$('canvas')).screenshot({ path: out, type: 'jpeg', quality: 85 });
    drawn.add(+num); n++;
  }
  fs.writeFileSync(path.join(here, 'drawn.json'), JSON.stringify([...drawn].sort((a, b) => a - b)));
  await b.close();
  console.log(`drew ${n} previews`);
})();
