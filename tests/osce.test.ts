import {test} from 'node:test';
import assert from 'node:assert/strict';
import stationIndex from '../src/data/material-stations.json';
import {skills, skillById} from '../src/data/osce/skills';
import {modes} from '../src/data/osce/types';
import {
  ARCHIVE_COHORTS, curricula, generalResources, latestChecklist, neighbours, numberedCount, oscePath, resolvePath,
  skillForTopic, skillResources, sourcesPath, stationPath, curriculumPath,
} from '../src/lib/osce';
import {curricula as homeCurricula} from '../src/data/curricula';

test('setiap stase merujuk skill yang terdaftar, id unik per OSCE', () => {
  assert.equal(new Set(skills.map(s => s.id)).size, skills.length, 'id skill unik');
  for (const c of curricula) for (const o of c.osces) {
    assert.equal(new Set(o.stations.map(s => s.id)).size, o.stations.length, `${o.id}: id stase unik`);
    for (const s of o.stations) {
      if (s.rest) { assert.equal(s.skills.length, 0); continue; }
      assert.ok(s.skills.length > 0, `${o.id}/${s.id} punya skill`);
      for (const x of s.skills) assert.ok(skillById.has(x.skill), `${o.id}/${s.id}: skill ${x.skill}`);
    }
  }
});

test('jumlah stase sesuai sumber: Fase I 14, Mini OSCE 4, KKD 1 8 + 2 istirahat', () => {
  const k21 = curricula.find(c => c.id === 'k2021')!, k26 = curricula.find(c => c.id === 'k2026')!;
  assert.equal(numberedCount(k21.osces.find(o => o.id === 'osce-fase-1')!), 14);
  assert.equal(numberedCount(k21.osces.find(o => o.id === 'mini-osce-4')!), 4);
  const kkd = k26.osces[0];
  assert.equal(numberedCount(kkd), 8);
  assert.equal(kkd.stations.filter(s => s.rest).length, 2);
  assert.equal(kkd.minutesPerStation, 10);
  assert.equal(kkd.format.max, 3);
});

test('semua topik arsip OSCE Fase I 2021–2024 terpetakan ke skill stase yang sama', () => {
  const fase1 = curricula[0].osces[0];
  for (const e of stationIndex.filter(x => x.phase === 'fase-1' && ARCHIVE_COHORTS.includes(x.cohort))) {
    for (const st of e.stations) for (const t of st.topics) {
      const skill = skillForTopic(t.title);
      assert.ok(skill, `${e.cohort} stase ${st.number}: topik "${t.title}" belum dipetakan`);
      if (['saraf-kranial', 'mmse'].includes(skill)) continue; // sudah dihapus dari OSCE, hanya tersisa di arsip
      const station = fase1.stations.find(s => s.sourceStation === st.number)!;
      assert.ok(station.skills.some(x => x.skill === skill), `${skill} seharusnya ada di stase ${st.number}`);
    }
  }
});

test('skill yang dipakai ulang di KKD 1 berbagi id dengan Kurikulum 2021 (tanpa menulis ulang)', () => {
  const fase1 = curricula[0].osces[0], kkd = curricula[1].osces[0];
  const shared = (no: string, skill: string) => {
    const s = kkd.stations.find(x => x.no === no)!;
    assert.ok(s.skills.some(x => x.skill === skill), `KKD ${no} memakai ${skill}`);
    assert.ok(fase1.stations.some(x => x.skills.some(y => y.skill === skill)), `${skill} juga ada di Fase I`);
  };
  shared('01', 'jantung'); shared('01', 'paru'); shared('02', 'abdomen'); shared('03', 'tanda-vital'); shared('03', 'antropometri');
  shared('06', 'lokomotor-pembalutan'); shared('07', 'ekg'); shared('08', 'bls');
  assert.ok(kkd.stations.find(x => x.no === '06')!.skills[0].scope, 'lokomotor KKD diberi keterangan cakupan');
});

test('sumber per skill tidak berduplikat dan mencatat angkatan', () => {
  for (const s of skills) {
    const res = skillResources(s.id);
    const keys = res.filter(r => r.url).map(r => `${r.type}|${r.url}`);
    assert.equal(new Set(keys).size, keys.length, `${s.id}: tautan unik`);
    for (const r of res) assert.ok(r.years.length > 0 && r.years.every(y => ARCHIVE_COHORTS.includes(y)));
  }
  assert.ok(skillResources('jantung').some(r => r.type === 'checklist' && r.url), 'jantung punya checklist');
  assert.equal(latestChecklist('antropometri')?.years.at(-1), '2024');
  assert.equal(skillResources('komunikasi-dasar').length, 0, 'skill baru 2026 belum punya sumber');
  const g = generalResources();
  assert.equal(new Set(g.map(r => r.url)).size, g.length, 'bahan lintas stase unik');
});

test('URL pulang-pergi: setiap rute latihan bisa di-resolve kembali', () => {
  for (const c of curricula) {
    assert.equal(resolvePath(curriculumPath(c))?.c.id, c.id);
    assert.ok(resolvePath(sourcesPath(c)) && 'sources' in resolvePath(sourcesPath(c))!);
    for (const o of c.osces) {
      assert.equal((resolvePath(oscePath(c, o)) as {o?: {id: string}}).o?.id, o.id);
      for (const s of o.stations) for (const m of [undefined, ...modes]) {
        const r = resolvePath(stationPath(c, o, s, m)) as {s?: {id: string}; mode?: string};
        assert.equal(r.s?.id, s.id); assert.equal(r.mode, m);
      }
    }
  }
  assert.equal(resolvePath('/kurikulum/2030'), null);
  assert.equal(resolvePath('/kurikulum/2021/osce-fase-1/stase-99'), null);
  assert.equal(resolvePath('/kurikulum/2021/osce-fase-1/stase-01/ujian'), null);
});

test('navigasi stase melewati stase istirahat', () => {
  const kkd = curricula[1].osces[0];
  const s4 = kkd.stations.find(s => s.no === '04')!;
  assert.equal(neighbours(kkd, s4).next?.no, '05');
  assert.equal(neighbours(kkd, kkd.stations[0]).prev, undefined);
});

test('ringkasan beranda diturunkan dari model yang sama', () => {
  assert.deepEqual(homeCurricula.map(c => c.stations.length), [14, 10]);
  assert.equal(homeCurricula[1].stations.filter(s => s.rest).length, 2);
});
