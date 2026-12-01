import {readFileSync, writeFileSync, mkdirSync} from 'node:fs';
import {dirname, join} from 'node:path';
import {materialPages, materialPath} from '../src/lib/materials';

// Membuat entry HTML per rute agar tautan langsung dan refresh tetap berfungsi di hosting statis.
const template = readFileSync('dist/index.html', 'utf8');
const escape = (s: string) => s.replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');
const routes = [
  {path: 'materi/index.html', title: 'Sumber Belajar', description: 'Checklist, PPT, studi kasus, dan video OSCE dalam satu tempat.'},
  ...materialPages.map(p => ({path: `${materialPath(p).slice(1)}/index.html`, title: `${p.title} · Kedokteran ${p.cohort}`, description: `Sumber belajar ${p.title} untuk Kedokteran ${p.cohort}: checklist, PPT, studi kasus, dan video.`})),
  {path: '404.html', title: 'Halaman tidak ditemukan', description: 'Kembali ke beranda JSosCe untuk memilih kurikulum.'},
];
for (const r of routes) {
  const file = join('dist', r.path);
  mkdirSync(dirname(file), {recursive: true});
  writeFileSync(file, template
    .replace(/<title>.*?<\/title>/, `<title>${escape(r.title)} — JSosCe</title>`)
    .replace(/<meta name="description" content="[^"]*"\s*\/?\s*>/, `<meta name="description" content="${escape(r.description)}"/>`));
}
console.log(`Created ${routes.length} static route entries with individual metadata.`);
