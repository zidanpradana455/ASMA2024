import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync, readdirSync} from 'node:fs';
import {curricula} from '../src/data/osce/curricula';
import {skillById} from '../src/data/osce/skills';
import {peerScenarios} from '../src/data/osce/peer-scenarios';
import {manifest} from '../src/content/manifest';
import {descriptorFor, itemLevels, rubricScore} from '../src/lib/scoring';
import type {Rubric, SkillContent} from '../src/data/osce/types';

const fase1 = curricula[0].osces.find(o => o.id === 'osce-fase-1')!;
const kkd = curricula[1].osces.find(o => o.id === 'osce-kkd-1')!;
const SRC = 'content-src/osce-fase-1';
const load = async (skill: string) => (await import(`../src/content/skills/${skill}.ts`)).default as SkillContent;
const fase1Rubrics = async (skill: string) => ((await load(skill)).rubrics || []).filter(r => r.osce === 'osce-fase-1');
const sources = readdirSync(SRC).filter(f => f.endsWith('.json')).map(f => ({skill: f.replace(/\.json$/, ''), c: JSON.parse(readFileSync(`${SRC}/${f}`, 'utf8'))}));
const clean = (s: unknown) => String(s ?? '').replace(/\s+/g, ' ').trim();
// Skill tanpa checklist sendiri: topik gabungan, tanda vital & teknik injeksi (bagian dari checklist lain)
const NO_CHECKLIST = new Set(['tht', 'mata', 'neurologi', 'tanda-vital', 'teknik-injeksi']);

test('OSCE Fase I: skala checklist resmi 0–3 dengan global rating, tidak lagi sementara', () => {
  assert.equal(fase1.format.min, 0); assert.equal(fase1.format.max, 3);
  assert.ok(!fase1.format.pending);
  assert.deepEqual(fase1.format.globalRating!.options.map(o => o.label), ['Fail', 'Borderline', 'Pass', 'Excellent']);
});

test('setiap skill OSCE Fase I punya rubrik dari checklist resmi angkatan 2024', async () => {
  let rubrics = 0, items = 0;
  for (const s of fase1.stations) for (const {skill} of s.skills) {
    if (NO_CHECKLIST.has(skill)) continue;
    assert.ok(manifest[skill]?.rubrics, `${s.id}/${skill} terdaftar di manifest`);
    const rs = await fase1Rubrics(skill);
    assert.ok(rs.length, `${s.id}/${skill} punya rubrik OSCE Fase I`);
    rubrics += rs.length; items += rs.reduce((n, r) => n + r.items.length, 0);
  }
  // 31 checklist disalin; saraf kranial (10 item) sudah tidak diujikan
  assert.deepEqual({rubrics, items, sources: sources.length}, {rubrics: 30, items: 487, sources: 31});
  assert.ok(!fase1.stations.some(s => s.skills.some(x => ['saraf-kranial', 'mmse'].includes(x.skill))), 'saraf kranial dan MMSE tidak tampil di OSCE');
  for (const {skill} of sources) assert.ok(skillById.has(skill), `${skill}.json sesuai id skill`);
});

test('rubrik identik dengan salinan checklist di content-src/osce-fase-1', async () => {
  for (const {skill, c} of sources) {
    const [r] = await fase1Rubrics(skill);
    assert.ok(r.official, `${skill} resmi`);
    assert.ok(r.source.includes(c.pdf) && r.source.includes(c.cohort), `${skill}: sumber menyebut PDF & angkatan`);
    assert.equal(r.items.length, c.items.length, `${skill}: jumlah item`);
    c.items.forEach((o: {no: number; text: string; section?: string; points?: string[]; critical?: boolean}, i: number) => {
      const it = r.items[i];
      assert.equal(it.id, `i${o.no}`);
      if (clean(o.text)) assert.equal(it.name, clean(o.text), `${skill}/${it.id}: teks`);
      assert.equal(it.competency, clean(o.section) || undefined, `${skill}/${it.id}: kelompok`);
      assert.deepEqual(it.points, o.points?.length ? o.points.map(clean) : undefined, `${skill}/${it.id}: sub-butir`);
      assert.equal(!!it.critical, !!o.critical, `${skill}/${it.id}: critical`);
    });
  }
});

test('skor maksimal 100% dan deskriptor hanya untuk level yang ada', async () => {
  for (const {skill} of sources) for (const r of await fase1Rubrics(skill)) {
    const all = Object.fromEntries(r.items.map(i => [i.id, Math.max(...itemLevels(i, fase1.format))]));
    const s = rubricScore(r, fase1.format, all);
    assert.equal(s.pct, 100, `${r.id}: skor maksimal 100%`);
    assert.equal(s.max, r.items.length * 3, `${r.id}: skor maksimal = item × 3`);
    for (const it of r.items) for (const k of Object.keys(it.descriptors || {})) {
      assert.ok(itemLevels(it, fase1.format).includes(Number(k)), `${r.id}/${it.id}: deskriptor ${k} di luar skala`);
      assert.ok(descriptorFor(it, Number(k))?.trim(), `${r.id}/${it.id}: deskriptor ${k} kosong`);
    }
  }
});

test('glosarium berisi "nilai 0–3" dipecah menjadi deskriptor (Hidung)', async () => {
  const [r] = await fase1Rubrics('hidung');
  const i3 = r.items.find(i => i.id === 'i3')!;
  assert.match(i3.descriptors![0], /tidak menanyakan/);
  assert.match(i3.descriptors![3], /semua poin/);
  assert.ok(i3.guide && !/nilai\s*0/i.test(i3.guide), 'sisa glosarium tanpa kriteria skor');
  const i8 = r.items.find(i => i.id === 'i8')!;
  assert.deepEqual(Object.keys(i8.descriptors!).map(Number), [0, 2, 3], 'level tanpa deskriptor tidak dibuat-buat');
});

test('skill KKD 1 yang sama dengan Fase I tetap punya checklist Fase I (peer KKD 1 kini memakai checklist 2026 per stase)', async () => {
  const borrowed: string[] = [];
  for (const s of kkd.stations) for (const {skill} of s.skills) {
    const rs: Rubric[] = await fase1Rubrics(skill).catch(() => []);
    if (rs.length) borrowed.push(skill);
  }
  assert.deepEqual([...new Set(borrowed)].sort(), ['abdomen', 'antropometri', 'bls', 'ekg', 'jantung', 'lokomotor-pembalutan', 'paru']);
});

test('setiap checklist Fase I punya skenario peer, termasuk semua skenario dari simulasinya', async () => {
  const skills = fase1.stations.flatMap(s => s.skills.map(x => x.skill)).filter(x => !NO_CHECKLIST.has(x));
  assert.deepEqual(Object.keys(peerScenarios).sort(), [...skills].sort());
  for (const skill of skills) {
    const cases = peerScenarios[skill], ids = cases.map(c => c.id);
    assert.equal(new Set(ids).size, ids.length, `${skill}: id skenario unik`);
    for (const c of cases) assert.ok(c.title && c.prompt && c.findings?.length, `${skill}/${c.id}: lengkap`);
    for (const sim of (await load(skill)).simulasi || []) assert.ok(ids.includes(sim.id), `${skill}: skenario simulasi ${sim.id} dipakai di peer`);
  }
});
