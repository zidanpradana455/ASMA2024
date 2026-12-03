// Mengubah salinan checklist resmi OSCE Fase I (content-src/osce-fase-1/<skill>.json) menjadi rubrik peer
// di src/content/skills/<skill>.ts. Pakai: node scripts/import-osce-fase-1.mjs
// Rubrik lain di file skill yang sama (bila ada) dipertahankan; rubrik dari skrip ini diganti utuh.
import {existsSync, readFileSync, readdirSync, writeFileSync} from 'node:fs';

const SRC = 'content-src/osce-fase-1';
const OSCE = 'osce-fase-1';
const manifestPath = 'src/content/manifest.json';
const manifest = JSON.parse(readFileSync(manifestPath, 'utf8'));
const clean = s => String(s ?? '').replace(/\s+/g, ' ').trim();
const report = [];

// level skor item; undefined bila sama dengan skala rubrik (format OSCE yang menentukan)
const levelRange = (min, max, scale) => (min === scale.min && max === scale.max && scale.min === 0 && scale.max === 3)
  ? undefined : Array.from({length: max - min + 1}, (_, k) => min + k);

// Glosarium berisi kriteria "nilai 0: … nilai 1: …" (mis. Hidung) → deskriptor per skor + sisa teks sebagai glosarium.
function splitGuide(guide) {
  const g = clean(guide);
  const at = g.search(/nilai\s*0\s*:/i);
  if (at < 0) return {guide: g || undefined};
  const parts = g.slice(at).split(/nilai\s*(\d)\s*:/i);
  const descriptors = {};
  for (let i = 1; i < parts.length; i += 2) descriptors[Number(parts[i])] = parts[i + 1].trim();
  const rest = g.slice(0, at).replace(/\s*-+>\s*$/, '').trim();
  return {guide: rest || undefined, descriptors};
}

function toRubric(c, idx, total) {
  const items = c.items.map(it => ({...baseItem(it, c), ...splitGuide(it.guide)}));
  return finish(c, idx, total, items);
}

function baseItem(it, c) {
  const descriptors = it.scale?.labels ? Object.fromEntries(Object.entries(it.scale.labels).map(([k, v]) => [Number(k), clean(v)])) : undefined;
  return Object.fromEntries(Object.entries({
    id: `i${it.no}`,
    name: clean(it.text) || (it.points?.length ? 'Lakukan poin berikut' : `Item ${it.no}`),
    competency: clean(it.section) || undefined,
    weight: it.weight ?? undefined,
    critical: it.critical || undefined,
    // kriteria skor khusus item (mis. "Nilai 0 = tidak menggunakan prinsip HALO") → deskriptor item
    descriptors,
    levels: levelRange(it.scale?.min ?? c.scale.min, it.maxScore ?? it.scale?.max ?? c.scale.max, c.scale),
    points: it.points?.length ? it.points.map(clean) : undefined,
  }).filter(([, v]) => v !== undefined));
}

function finish(c, idx, total, items) {
  const labels = Object.fromEntries(Object.entries(c.scale.labels || {}).map(([k, v]) => [Number(k), clean(v)]));
  return {
    id: `${OSCE}-${c.skill}${total > 1 ? `-${idx + 1}` : ''}`,
    title: clean(c.title),
    items,
    source: `Checklist OSCE Fase I angkatan ${c.cohort} — ${c.pdf}`,
    official: true,
    osce: OSCE,
    labels: Object.keys(labels).length ? labels : undefined,
    notes: c.notes?.length ? c.notes.map(clean) : undefined,
  };
}

for (const f of readdirSync(SRC).filter(f => f.endsWith('.json')).sort()) {
  const raw = JSON.parse(readFileSync(`${SRC}/${f}`, 'utf8'));
  const list = Array.isArray(raw) ? raw : [raw];
  const skill = list[0].skill;
  const file = `src/content/skills/${skill}.ts`;
  let content = {status: 'draft'};
  if (existsSync(file)) {
    const m = readFileSync(file, 'utf8').replaceAll('\r\n', '\n').match(/const content: SkillContent = ([\s\S]*?);\n\nexport default/);
    if (!m) throw new Error(`${file}: format tidak dikenali, tidak ditimpa`);
    content = JSON.parse(m[1]);
  }
  const rubrics = list.map((c, i) => toRubric(c, i, list.length));
  content.rubrics = [...(content.rubrics || []).filter(r => r.osce !== OSCE), ...rubrics];
  writeFileSync(file, `// Rubrik OSCE Fase I dibuat dari ${SRC}/${f} oleh scripts/import-osce-fase-1.mjs.
// Jangan edit rubrik OSCE Fase I di sini: perbaiki JSON sumbernya lalu jalankan ulang skrip.
import type {SkillContent} from '../../data/osce/types';

const content: SkillContent = ${JSON.stringify(content, null, 2)};

export default content;
`);
  manifest[skill] = {...(manifest[skill] || {status: content.status}), rubrics: content.rubrics.length};
  report.push(`${skill.padEnd(24)} ${rubrics.map(r => r.items.length).join('+')} item`);
}

writeFileSync(manifestPath, JSON.stringify(Object.fromEntries(Object.entries(manifest).sort(([a], [b]) => a.localeCompare(b))), null, 2) + '\n');
console.log(`${report.join('\n')}\n${report.length} skill ditulis.`);
