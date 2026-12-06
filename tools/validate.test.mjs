// node --test tools/validate.test.mjs : the validator accepts the real data and rejects each broken rule
import { test } from 'node:test';
import assert from 'node:assert';
import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const run = root => spawnSync(process.execPath, [path.join(ROOT, 'tools/validate.mjs')], { env: { ...process.env, STUDIO_ROOT: root }, encoding: 'utf8' });
function sandbox(mutate) {
  const d = fs.mkdtempSync(path.join(os.tmpdir(), 'studio-'));
  for (const p of ['studio', 'styles', 'production', 'reels/episodes.json']) fs.cpSync(path.join(ROOT, p), path.join(d, p), { recursive: true, filter: s => !/\.(mp4|png|jpg|wav)$/.test(s) || /share\.mp4$|poster\.jpg$|\/generated\//.test(s) });
  // media the data points at
  for (const e of JSON.parse(fs.readFileSync(path.join(ROOT, 'reels/episodes.json')))) for (const f of [e.video, e.poster]) { const t = path.join(d, f); fs.mkdirSync(path.dirname(t), { recursive: true }); fs.writeFileSync(t, ''); }
  const J = p => JSON.parse(fs.readFileSync(path.join(d, p))), W = (p, v) => fs.writeFileSync(path.join(d, p), JSON.stringify(v));
  mutate({ J, W, d });
  return d;
}
const M = 'production/projects/brain-pilot/manifest.json';

test('real data passes', () => { const r = run(ROOT); assert.equal(r.status, 0, r.stderr); });
test('needs exactly 12 styles', () => { const r = run(sandbox(({ J, W }) => W('studio/styles.json', J('studio/styles.json').slice(1)))); assert.notEqual(r.status, 0); assert.match(r.stderr, /expected 12/); });
test('demo video only when approved', () => { const r = run(sandbox(({ J, W }) => { const s = J('studio/styles.json'); s[6].status = 'draft'; W('studio/styles.json', s); })); assert.match(r.stderr, /only approved assets may be public/); });
test('duplicate slugs rejected', () => { const r = run(sandbox(({ J, W }) => { const s = J('studio/styles.json'); s[1].slug = s[0].slug; W('studio/styles.json', s); })); assert.match(r.stderr, /duplicate slug/); });
test('approved asset needs an approval record', () => { const r = run(sandbox(({ J, W }) => { const m = J(M); m.assets[0].status = 'approved'; W(M, m); })); assert.match(r.stderr, /needs an approval record/); });
test('published asset needs a URL', () => { const r = run(sandbox(({ J, W }) => { const m = J(M); m.assets[0].status = 'published'; m.assets[0].approval = { by: 'x', date: '2026-01-01' }; W(M, m); })); assert.match(r.stderr, /publishedUrl/); });
test('unknown asset status rejected', () => { const r = run(sandbox(({ J, W }) => { const m = J(M); m.assets[1].status = 'done'; W(M, m); })); assert.match(r.stderr, /bad status/); });
test('credit total must add up', () => { const r = run(sandbox(({ J, W }) => { const m = J(M); m.creditsSpent = 1; W(M, m); })); assert.match(r.stderr, /creditsSpent/); });
test('OpenArt assets record model, prompt, job', () => { const r = run(sandbox(({ J, W }) => { const m = J(M); delete m.assets[0].jobId; W(M, m); })); assert.match(r.stderr, /jobId/); });
