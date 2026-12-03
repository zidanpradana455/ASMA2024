// Menggabungkan konten latihan (content-src/konten/<skill>.json: pretest, materi, simulasi) ke
// src/content/skills/<skill>.ts. Rubrik yang sudah ada di file skill dipertahankan.
// Pakai: node scripts/import-konten.mjs [skill ...]   (tanpa argumen: semua file)
import {existsSync, readFileSync, readdirSync, writeFileSync} from 'node:fs';

const SRC = 'content-src/konten';
const manifestPath = 'src/content/manifest.json';
const manifest = JSON.parse(readFileSync(manifestPath, 'utf8'));
const only = process.argv.slice(2);
const files = readdirSync(SRC).filter(f => f.endsWith('.json')).filter(f => !only.length || only.includes(f.replace(/\.json$/, '')));
const report = [];

for (const f of files.sort()) {
  const skill = f.replace(/\.json$/, '');
  const src = JSON.parse(readFileSync(`${SRC}/${f}`, 'utf8'));
  const file = `src/content/skills/${skill}.ts`;
  let content = {status: 'draft'};
  if (existsSync(file)) {
    const m = readFileSync(file, 'utf8').replaceAll('\r\n', '\n').match(/const content: SkillContent = ([\s\S]*?);\n\nexport default/);
    if (!m) throw new Error(`${file}: format tidak dikenali, tidak ditimpa`);
    content = JSON.parse(m[1]);
  }
  const {rubrics} = content;
  content = {
    status: src.status || 'draft',
    ...(src.reviewedBy ? {reviewedBy: src.reviewedBy} : {}),
    ...(src.pretest?.length ? {pretest: src.pretest} : {}),
    ...(src.materi ? {materi: src.materi} : {}),
    ...(src.simulasi?.length ? {simulasi: src.simulasi} : {}),
    ...(rubrics?.length ? {rubrics} : {}),
    ...(src.sources?.length ? {references: src.sources} : {}),
  };
  writeFileSync(file, `// Konten skill ${skill}. Pretest, materi, dan simulasi dari ${SRC}/${f} (scripts/import-konten.mjs);
// rubrik dari importer checklist. Jangan edit manual: perbaiki sumbernya lalu jalankan ulang skrip.
import type {SkillContent} from '../../data/osce/types';

const content: SkillContent = ${JSON.stringify(content, null, 2)};

export default content;
`);
  const entry = {status: content.status};
  for (const [k, n] of [['pretest', content.pretest?.length], ['materi', content.materi?.topics.length], ['simulasi', content.simulasi?.length], ['rubrics', content.rubrics?.length]]) if (n) entry[k] = n;
  manifest[skill] = entry;
  report.push(`${skill.padEnd(20)} pretest ${entry.pretest ?? 0} · materi ${entry.materi ?? 0} topik · simulasi ${entry.simulasi ?? 0} · rubrik ${entry.rubrics ?? 0}`);
}

writeFileSync(manifestPath, JSON.stringify(Object.fromEntries(Object.entries(manifest).sort(([a], [b]) => a.localeCompare(b))), null, 2) + '\n');
console.log(`${report.join('\n')}\n${report.length} skill digabung.`);
