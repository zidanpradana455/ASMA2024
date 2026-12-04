// Memindahkan Mini OSCE Semester 4 dari JStudyC ke konten skill JSosCe.
// Pakai: node scripts/import-mini-osce.mjs "<folder repo JStudyC>"
// OSCE sudah dihapus dari JStudyC; pakai commit 449dee6 kalau perlu mengimpor ulang.
// Item, bobot, dan deskriptor diambil dari rubrik resmi di content-src/mini-osce-2026/<id>.json
// (salinan PDF FINAL Mini OSCE 2026). Dari JStudyC (data/osce-*.js, dibaca di sandbox vm) hanya diambil
// skenario, tugas, kasus, panduan pasien, dan catatan kompetensi.
// Hasil: src/content/skills/<skill>.ts dan src/content/manifest.json.
import {existsSync, readFileSync, writeFileSync} from 'node:fs';
import {execFileSync} from 'node:child_process';
import {join} from 'node:path';
import vm from 'node:vm';

const repo = process.argv[2];
if (!repo) { console.error('Pakai: node scripts/import-mini-osce.mjs "<folder repo JStudyC>"'); process.exit(1); }

const sandbox = {window: {}};
vm.createContext(sandbox);
for (const f of ['osce-rubrik', 'osce-cases', 'osce-competency-details', 'osce-competency-overrides']) {
  vm.runInContext(readFileSync(join(repo, 'data', `${f}.js`), 'utf8'), sandbox, {filename: `${f}.js`, timeout: 2000});
}
const {OSCE_DATA, OSCE_CASES, OSCE_COMPETENCY_DETAILS} = sandbox.window;
let rev = 'unknown';
try { rev = execFileSync('git', ['-C', repo, 'log', '-1', '--format=%h', '--', 'data/osce-rubrik.js', 'data/osce-cases.js', 'data/osce-competency-details.js', 'data/osce-competency-overrides.js'], {encoding: 'utf8'}).trim(); } catch { /* bukan repo git */ }

// id rubrik JStudyC → id skill JSosCe
const SKILL = {
  'abo-blood-grouping': 'abo-blood-grouping', 'apusan-darah': 'apusan-darah',
  'abdomen-anak': 'ipm-abdomen-anak', 'abdomen-dewasa': 'ipm-abdomen-dewasa', cardio: 'ipm-kardiologi',
  dv: 'ipm-dermatovenerologi', 'lung-exam': 'ipm-paru', mata: 'ipm-mata', muskuloskeletal: 'ipm-muskuloskeletal',
  neuro: 'ipm-neurologi', tht: 'ipm-tht', radiologi: 'radiologi-intermediate', 'airway-management': 'airway-ett',
};

// Sama dengan normalizeCompetencyText di JStudyC osce.js: memperbaiki karakter rusak dan memecah daftar bernomor.
function normalizeNote(value) {
  return String(value || '')
    .replace(/â—|●/g, '\n- ')
    .replace(/â—‹|○/g, '\n  - ')
    .replace(/â– |■/g, '\n    - ')
    .replace(/â†’|→/g, ' -> ')
    .replace(/â€œ|â€|“|”/g, '"')
    .replace(/â€™|’/g, "'")
    .replace(/\r/g, '')
    .replace(/\s+(?=\d+[.)]\s+[A-ZÀ-ÿ])/g, '\n')
    .replace(/\s+(?=\(\d+\)\s+[A-ZÀ-ÿ])/g, '\n')
    .replace(/[ \t]+\n/g, '\n')
    .replace(/\n{3,}/g, '\n\n')
    .trim();
}
const plain = s => String(s || '').replace(/<br\s*\/?>/gi, '\n').replace(/<[^>]+>/g, '').replace(/&nbsp;/g, ' ').replace(/[ \t]+/g, ' ').replace(/ *\n */g, '\n').trim();
const oneLine = s => plain(s).replace(/\s+/g, ' ').trim();
const scenarioText = s => plain(s).replace(/^SKENARIO KLINIK:\s*/i, '').trim();

const OFFICIAL_DIR = 'content-src/mini-osce-2026';
// Pemetaan catatan kompetensi JStudyC (indeks item JStudyC) → item rubrik resmi (nomor item resmi).
// Default: indeks sama bila jumlah item sama. Isi di sini bila struktur item berbeda.
// Kunci = indeks item resmi (0-based); nilai = indeks item JStudyC yang catatannya dipakai.
const NOTE_MAP = {
  // Resmi: persiapan & identifikasi · prosedur · interpretasi · tindak lanjut & edukasi · komunikasi · keselamatan · perilaku profesional
  // JStudyC: consent & persiapan · alat & bahan · prosedur · interpretasi · perilaku profesional
  'abo-blood-grouping': {0: [1], 1: [2], 2: [3], 4: [0], 6: [4]},
  // Resmi: consent · lokasi finger prick · pengambilan sampel · apusan tipis · apusan tebal · identifikasi Plasmodium · perilaku profesional
  // JStudyC: consent · pengambilan sampel · pembuatan sediaan · pewarnaan · interpretasi · perilaku profesional
  'apusan-darah': {0: [0], 2: [1], 3: [2], 4: [3], 5: [4], 6: [5]},
  // Resmi: diagnosis · jenis pemeriksaan · interpretasi · komunikasi/edukasi · perilaku profesional
  // JStudyC: diagnosis · jenis pemeriksaan · persiapan pasien · interpretasi · komunikasi · perilaku profesional
  radiologi: {0: [0], 1: [1, 2], 2: [3], 3: [4], 4: [5]},
  // Resmi: item 3 diagnosis, item 4 penunjang (urutan JStudyC terbalik)
  muskuloskeletal: {0: [0], 1: [1], 2: [3], 3: [2], 4: [4], 5: [5], 6: [6]},
  // Resmi tanpa item pemeriksaan penunjang; catatan penunjang JStudyC digabung ke diagnosis
  neuro: {0: [0], 1: [1], 2: [3, 2], 3: [4], 4: [5], 5: [6]},
};
const GLOBAL_EXPECTED = ['tidak lulus', 'borderline', 'lulus', 'superior'];

function officialItems(id, jscItems) {
  const file = `${OFFICIAL_DIR}/${id}.json`;
  if (!existsSync(file)) throw new Error(`Rubrik resmi belum ada: ${file}`);
  const o = JSON.parse(readFileSync(file, 'utf8'));
  const gr = (o.globalRating?.options || []).map(x => x.toLowerCase().trim());
  if (gr.length && JSON.stringify(gr) !== JSON.stringify(GLOBAL_EXPECTED)) console.warn(`! ${id}: global rating resmi ${JSON.stringify(o.globalRating.options)}`);
  const items = o.items.map((it, i) => {
    const levels = (it.levels || []).map(Number).sort((a, b) => a - b);
    const full = JSON.stringify(levels) === '[0,1,2,3]';
    return {
      id: `i${i + 1}`,
      name: oneLine(it.step) || oneLine(it.competency),
      // label kompetensi hanya bila judul item diambil dari kolom LANGKAH (agar tidak tampil dobel)
      competency: oneLine(it.step) ? oneLine(it.competency) || undefined : undefined,
      weight: it.weight,
      descriptors: Object.fromEntries(Object.entries(it.descriptors).map(([k, v]) => [Number(k), String(v).trim()])),
      levels: full ? undefined : levels,
      mergedLevels: it.mergedLevels?.length ? it.mergedLevels : undefined,
    };
  });
  const map = NOTE_MAP[id] || (items.length === jscItems.length ? Object.fromEntries(items.map((_, i) => [i, [i]])) : {});
  return {items, map, official: o};
}

const manifestPath = 'src/content/manifest.json';
const manifest = JSON.parse(readFileSync(manifestPath, 'utf8'));
const report = [];

for (const station of OSCE_DATA.stations) for (const r of station.rubrics) {
  const skill = SKILL[r.id];
  if (!skill) throw new Error(`Rubrik tanpa pemetaan skill: ${r.id}`);
  const {items, map, official} = officialItems(r.id, r.items);
  const notes = OSCE_COMPETENCY_DETAILS?.[r.id] || {};
  const cases = (OSCE_CASES[r.id] || []).map(c => {
    const list = notes[c.id] || [];
    // satu item resmi bisa menerima catatan dari beberapa item JStudyC (digabung berurutan)
    const itemNotes = Object.fromEntries(items.map((it, i) => [it.id, (map[i] || []).map(j => normalizeNote(list[j])).filter(Boolean).join('\n\n')]).filter(([, t]) => t));
    return {id: c.id, title: plain(c.title), prompt: plain(c.prompt), diagnosis: plain(c.diagnosis) || undefined, patient: c.patient, itemNotes};
  });
  const rubric = {
    id: r.id, title: plain(r.name), scenario: scenarioText(r.scenario) || undefined, tasks: (r.tasks || []).map(plain),
    items, cases,
    source: `Rubrik Mini OSCE Semester 4 (2026) — ${official.pdf}`,
    official: true,
    casesNote: 'Skenario, tugas, kasus, panduan pasien, dan catatan kompetensi disusun untuk latihan; bukan bagian rubrik resmi.',
  };
  const content = {status: 'draft', rubrics: [rubric]};
  const file = `src/content/skills/${skill}.ts`;
  writeFileSync(file, `// Dipindah dari JStudyC (data/osce-*.js @ ${rev}) oleh scripts/import-mini-osce.mjs.
// Jangan edit manual: perbaiki di sumber lalu jalankan ulang skrip, atau lepaskan file ini dari skrip.
import type {SkillContent} from '../../data/osce/types';

const content: SkillContent = ${JSON.stringify(content, null, 2)};

export default content;
`);
  manifest[skill] = {status: 'draft', rubrics: 1};
  report.push(`${skill.padEnd(24)} ${String(items.length).padStart(2)} item · bobot ${items.map(i => i.weight).join(',')} · ${cases.length} kasus · ${cases.reduce((n, c) => n + Object.keys(c.itemNotes).length, 0)} catatan`);
}

writeFileSync(manifestPath, JSON.stringify(Object.fromEntries(Object.entries(manifest).sort(([a], [b]) => a.localeCompare(b))), null, 2) + '\n');
console.log(`Sumber JStudyC @ ${rev}\n${report.join('\n')}\n${report.length} skill ditulis.`);
