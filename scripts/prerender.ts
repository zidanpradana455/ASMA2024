import {readFileSync, writeFileSync, mkdirSync} from 'node:fs';
import {dirname, join} from 'node:path';
import {materialPages, materialPath} from '../src/lib/materials';
import {curricula, curriculumPath, oscePath, sourcesPath, stationPath} from '../src/lib/osce';
import {modeLabels, modes} from '../src/data/osce/types';

// Membuat entry HTML per rute agar tautan langsung dan refresh tetap berfungsi di hosting statis.
const template = readFileSync('dist/index.html', 'utf8');
const escape = (s: string) => s.replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');
const routes = [
  {path: 'materi/index.html', title: 'Arsip per angkatan', description: 'Tautan asli checklist, PPT, studi kasus, dan video OSCE per angkatan Kedokteran 2020–2024.'},
  ...materialPages.map(p => ({path: `${materialPath(p).slice(1)}/index.html`, title: `${p.title} · Kedokteran ${p.cohort}`, description: `Sumber belajar ${p.title} untuk Kedokteran ${p.cohort}: checklist, PPT, studi kasus, dan video.`})),
  ...latihanRoutes(),
  {path: 'simulasi-3d/jantung/index.html', title: 'Simulasi 3D pemeriksaan jantung', description: 'Simulasi 3D first-person stase OSCE pemeriksaan jantung: anamnesis, cuci tangan, inspeksi, palpasi, perkusi, auskultasi, dan JVP.'},
  {path: '404.html', title: 'Halaman tidak ditemukan', description: 'Kembali ke beranda JoSCe untuk memilih kurikulum.'},
];

function latihanRoutes() {
  const out: {path: string; title: string; description: string}[] = [];
  const page = (p: string, title: string, description: string) => out.push({path: `${p.slice(1)}/index.html`, title, description});
  for (const c of curricula) {
    page(curriculumPath(c), `Kurikulum ${c.year}`, `Latihan OSCE Kurikulum ${c.year} (${c.cohorts}): pretest, materi, simulasi, dan rubrik peer.`);
    page(sourcesPath(c), `Sumber belajar · Kurikulum ${c.year}`, `Checklist, PPT, dan video OSCE Kurikulum ${c.year}, digabung per topik.`);
    for (const o of c.osces) {
      page(oscePath(c, o), `${o.title} · Kurikulum ${c.year}`, `${o.summary}`);
      for (const s of o.stations.filter(x => !x.rest)) {
        const t = `Stase ${s.no} ${s.title} · ${o.title}`;
        page(stationPath(c, o, s), t, `Latihan ${s.title} untuk ${o.title} Kurikulum ${c.year}.`);
        for (const m of modes) page(stationPath(c, o, s, m), `${t} · ${modeLabels[m]}`, `${modeLabels[m]} ${s.title} — ${o.title} Kurikulum ${c.year}.`);
      }
    }
  }
  return out;
}
for (const r of routes) {
  const file = join('dist', r.path);
  mkdirSync(dirname(file), {recursive: true});
  writeFileSync(file, template
    .replace(/<title>.*?<\/title>/, `<title>${escape(r.title)} — JoSCe</title>`)
    .replace(/<meta name="description" content="[^"]*"\s*\/?\s*>/, `<meta name="description" content="${escape(r.description)}"/>`));
}
console.log(`Created ${routes.length} static route entries with individual metadata.`);
