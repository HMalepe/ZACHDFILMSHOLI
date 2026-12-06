#!/usr/bin/env node
// Validates the studio data: 12 styles, production manifests, episodes. Zero dependencies.  node tools/validate.mjs
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = process.env.STUDIO_ROOT || path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const errors = [];
const fail = (where, msg) => errors.push(`${where}: ${msg}`);
const read = rel => JSON.parse(fs.readFileSync(path.join(ROOT, rel), 'utf8'));
const exists = p => fs.existsSync(path.join(ROOT, p.replace(/^\//, '')));

// ---- styles
const STYLE_FIELDS = ['id', 'number', 'name', 'slug', 'category', 'description', 'bestFor', 'caption', 'creativeDirection', 'visualRequirements', 'poster', 'demoVideo', 'status'];
const styles = read('studio/styles.json');
if (!Array.isArray(styles) || styles.length !== 12) fail('studio/styles.json', `expected 12 styles, found ${styles.length}`);
const seen = { id: new Set(), slug: new Set(), number: new Set() };
styles.forEach((s, i) => {
  const w = `style ${s.id || i}`;
  for (const f of STYLE_FIELDS) if (!(f in s)) fail(w, `missing ${f}`);
  for (const k of ['id', 'slug', 'number']) { if (seen[k].has(s[k])) fail(w, `duplicate ${k} ${s[k]}`); seen[k].add(s[k]); }
  if (!/^[a-z0-9-]+$/.test(s.slug || '')) fail(w, 'slug must be lowercase kebab-case');
  if (!['placeholder', 'draft', 'approved'].includes(s.status)) fail(w, `bad status ${s.status}`);
  if (!Array.isArray(s.bestFor) || !s.bestFor.length) fail(w, 'bestFor must be a non-empty list');
  if (!Array.isArray(s.visualRequirements) || !s.visualRequirements.length) fail(w, 'visualRequirements must be a non-empty list');
  if (s.demoVideo && s.status !== 'approved') fail(w, 'demoVideo set but status is not approved (only approved assets may be public)');
  for (const f of ['poster', 'demoVideo']) if (s[f] && !exists(s[f])) fail(w, `${f} file not found: ${s[f]}`);
  if (!fs.existsSync(path.join(ROOT, 'styles', s.slug, 'index.html'))) fail(w, 'no page built: run node tools/build-site.mjs');
});

// ---- production manifests
const PROJECT = ['idea', 'research', 'script', 'storyboard', 'reference', 'generation_pending', 'generated', 'editing', 'review', 'approved', 'published', 'rejected'];
const ASSET = ['draft', 'pending_approval', 'approved', 'rejected', 'published'];
const TYPES = ['reference-image', 'image', 'video', 'audio', 'poster', 'master', 'captions'];
const projDir = path.join(ROOT, 'production/projects');
const styleIds = new Set(styles.map(s => s.id));
for (const id of fs.existsSync(projDir) ? fs.readdirSync(projDir) : []) {
  const rel = `production/projects/${id}/manifest.json`;
  if (!exists(rel)) { fail(rel, 'missing manifest.json'); continue; }
  const m = read(rel);
  for (const f of ['projectId', 'title', 'styleId', 'status', 'assets']) if (!(f in m)) fail(rel, `missing ${f}`);
  if (m.projectId !== id) fail(rel, `projectId ${m.projectId} does not match folder ${id}`);
  if (!styleIds.has(m.styleId)) fail(rel, `unknown styleId ${m.styleId}`);
  if (!PROJECT.includes(m.status)) fail(rel, `bad project status ${m.status}`);
  const ids = new Set(); let credits = 0;
  (m.assets || []).forEach(a => {
    const w = `${rel} asset ${a.assetId}`;
    for (const f of ['assetId', 'type', 'file', 'status', 'createdAt']) if (!(f in a)) fail(w, `missing ${f}`);
    if (ids.has(a.assetId)) fail(w, 'duplicate assetId'); ids.add(a.assetId);
    if (!ASSET.includes(a.status)) fail(w, `bad status ${a.status}`);
    if (!TYPES.includes(a.type)) fail(w, `bad type ${a.type}`);
    if (a.file && !exists(a.file)) fail(w, `file not found ${a.file}`);
    if (['approved', 'published'].includes(a.status) && !(a.approval && a.approval.by && a.approval.date)) fail(w, `${a.status} needs an approval record {by, date}`);
    if (a.status === 'published' && !a.publishedUrl) fail(w, 'published needs publishedUrl');
    if (a.source === 'openart' && !(a.model && a.prompt && a.jobId)) fail(w, 'OpenArt assets must record model, prompt and jobId');
    (a.inputAssets || []).forEach(x => { if (!(m.assets || []).some(b => b.assetId === x)) fail(w, `inputAsset ${x} not in manifest`); });
    credits += a.credits || 0;
  });
  if (m.creditsSpent != null && m.creditsSpent !== credits) fail(rel, `creditsSpent ${m.creditsSpent} but assets add up to ${credits}`);
  if (['approved', 'published'].includes(m.status) && (m.assets || []).some(a => a.type === 'master' && !['approved', 'published'].includes(a.status))) fail(rel, 'project approved but its master is not');
}

// ---- episodes
const eps = read('reels/episodes.json');
eps.forEach(e => {
  for (const f of ['slug', 'title', 'series', 'hook', 'seconds', 'video', 'poster', 'notes']) if (!(f in e)) fail(`episode ${e.slug}`, `missing ${f}`);
  for (const f of ['video', 'poster']) if (e[f] && !exists(e[f])) fail(`episode ${e.slug}`, `${f} not found ${e[f]}`);
});

if (errors.length) { console.error(errors.map(e => '✗ ' + e).join('\n')); console.error(`\n${errors.length} problem(s)`); process.exit(1); }
console.log(`✓ ${styles.length} styles, ${eps.length} episodes, manifests valid`);
