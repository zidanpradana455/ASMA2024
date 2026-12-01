import {test} from 'node:test';
import assert from 'node:assert/strict';
import {curricula} from '../src/data/osce/curricula';
import {manifest} from '../src/content/manifest';
import {itemLevels, rubricScore} from '../src/lib/scoring';
import {readFileSync} from 'node:fs';
import {parseNote} from '../src/components/osce/CompetencyNote';
import type {SkillContent} from '../src/data/osce/types';

const mini = curricula[0].osces.find(o => o.id === 'mini-osce-4')!;
const load = async (skill: string) => (await import(`../src/content/skills/${skill}.ts`)).default as SkillContent;

test('Mini OSCE Semester 4: setiap station punya rubrik untuk semua skill-nya', async () => {
  let rubrics = 0, items = 0, cases = 0;
  for (const s of mini.stations) for (const {skill} of s.skills) {
    assert.ok(manifest[skill]?.rubrics, `${s.id}/${skill} terdaftar di manifest`);
    const c = await load(skill);
    rubrics += c.rubrics!.length;
    for (const r of c.rubrics!) { items += r.items.length; cases += r.cases?.length ?? 0; }
  }
  // Rubrik resmi PDF FINAL: ABO 7, Apusan 7, 5 IPM × 7, Mata 6, Muskuloskeletal 7, Neuro 6, THT 7, Radiologi 5, Airway 2 = 82 item
  // Kasus dari JStudyC: 31
  assert.deepEqual({rubrics, items, cases}, {rubrics: 13, items: 82, cases: 31});
});

test('item rubrik lengkap: bobot positif, deskriptor 0–3, tanpa sisa HTML', async () => {
  const html = /<\/?(strong|br|b|i|em|p|div|span)\b[^>]*>/i;
  for (const s of mini.stations) for (const {skill} of s.skills) for (const r of (await load(skill)).rubrics!) {
    assert.ok(r.official, `${r.id} resmi`);
    assert.ok(!html.test(r.scenario || '') && !r.tasks?.some(t => html.test(t)), `${r.id}: skenario/tugas bersih`);
    assert.equal(new Set(r.items.map(i => i.id)).size, r.items.length);
    for (const it of r.items) {
      assert.ok((it.weight ?? 0) > 0, `${r.id}/${it.id} bobot`);
      const keys = Object.keys(it.descriptors || {}).map(Number).sort();
      assert.deepEqual(keys, it.levels ? [...it.levels].filter(l => !(it.mergedLevels || []).some(g => g.includes(l) && l !== Math.min(...g))).sort() : [0, 1, 2, 3], `${r.id}/${it.id} deskriptor sesuai level`);
      assert.ok(keys.includes(0), `${r.id}/${it.id} punya level 0`);
      assert.ok(Object.values(it.descriptors!).every(d => d.trim() && !html.test(d)));
    }
    for (const c of r.cases || []) {
      assert.ok(c.title && c.prompt, `${r.id}/${c.id} judul & prompt`);
      for (const k of Object.keys(c.itemNotes || {})) assert.ok(r.items.some(i => i.id === k), `${r.id}/${c.id}: catatan ${k} merujuk item yang ada`);
      for (const t of Object.values(c.itemNotes || {})) assert.ok(!/â—|â€|Ã/.test(t), `${r.id}/${c.id}: karakter rusak sudah dibersihkan`);
    }
    const all = Object.fromEntries(r.items.map(i => [i.id, Math.max(...itemLevels(i, mini.format))]));
    assert.equal(rubricScore(r, mini.format, all).pct, 100, `${r.id}: skor maksimal 100%`);
  }
});

test('format Mini OSCE: skor 0–3 dan global rating kategori', () => {
  assert.equal(mini.minutesPerStation, 12);
  assert.deepEqual(mini.format.globalRating!.options.map(o => o.label), ['Tidak lulus', 'Borderline', 'Lulus', 'Superior']);
});

test('catatan kompetensi dipecah menjadi judul dan daftar', () => {
  const b = parseNote('PERSIAPAN ALAT\n1. Memeriksa alat\n2. Menyalakan lampu\n- butir\nTujuan: mendeteksi parasit');
  assert.deepEqual(b.map(x => x.kind), ['h', 'ol', 'ul', 'kv']);
  assert.equal((b[1] as {items: string[]}).items.length, 2);
});

test('item rubrik identik dengan rubrik resmi di content-src/mini-osce-2026', async () => {
  for (const s of mini.stations) for (const {skill} of s.skills) for (const r of (await load(skill)).rubrics!) {
    const o = JSON.parse(readFileSync(`content-src/mini-osce-2026/${r.id}.json`, 'utf8'));
    assert.equal(r.items.length, o.items.length, `${r.id}: jumlah item`);
    r.items.forEach((it, i) => {
      const oi = o.items[i];
      assert.equal(it.weight, oi.weight, `${r.id}/${it.id}: bobot`);
      assert.equal(it.competency ?? it.name, oi.competency.replace(/\s+/g, ' ').trim(), `${r.id}/${it.id}: kompetensi`);
      for (const [k, v] of Object.entries(oi.descriptors)) assert.equal(it.descriptors![Number(k)], String(v).trim(), `${r.id}/${it.id}: deskriptor ${k}`);
    });
    assert.ok(r.source.includes(o.pdf), `${r.id}: sumber menyebut ${o.pdf}`);
  }
});
