import {test} from 'node:test';
import assert from 'node:assert/strict';
import {existsSync, readFileSync, readdirSync} from 'node:fs';
import {curricula} from '../src/data/osce/curricula';
import {peerScenarios} from '../src/data/osce/peer-scenarios';
import {stationRubrics, type ChecklistSource} from '../src/lib/station-checklist';
import {rubricScore} from '../src/lib/scoring';

const kkd = curricula[1].osces.find(o => o.id === 'osce-kkd-1')!;
const SRC = 'content-src/osce-kkd-1';
const stations = kkd.stations.filter(s => !s.rest);
const source = (id: string) => JSON.parse(readFileSync(`${SRC}/${id}.json`, 'utf8')) as ChecklistSource;
const rubricsOf = (id: string) => {
  const s = stations.find(x => x.id === id)!;
  return stationRubrics(source(id), {osce: kkd.id, stationId: s.id, skills: s.skills.map(x => x.skill), pdfUrl: s.checklist!.pdf, scenarios: peerScenarios});
};

test('setiap stase KKD 1 punya checklist 2026: PDF asli dan salinan terstruktur', () => {
  assert.equal(kkd.checklistYear, '2026');
  assert.deepEqual(readdirSync(SRC).filter(f => f.endsWith('.json')).sort(), stations.map(s => `${s.id}.json`));
  for (const s of stations) {
    assert.ok(s.checklist, `${s.id} punya checklist`);
    assert.equal(s.checklist!.pdf, `/checklist/osce-kkd-1/${s.id}.pdf`);
    assert.ok(existsSync(`public${s.checklist!.pdf}`), `PDF ${s.id} ada`);
    assert.equal(source(s.id).station, Number(s.no));
  }
});

test('salinan checklist konsisten: skor maksimum, langkah kritis, deskriptor 0–3', () => {
  for (const s of stations) {
    const src = source(s.id);
    for (const it of src.items) {
      assert.equal(it.descriptors.length, 4, `${s.id} butir ${it.no}: 4 deskriptor`);
      assert.ok(src.components.some(c => c.no === it.component), `${s.id} butir ${it.no}: komponen ada`);
      if (it.variant) assert.ok(src.variants?.some(v => v.id === it.variant), `${s.id} butir ${it.no}: pilihan ada`);
    }
    assert.deepEqual(src.items.filter(i => i.critical).map(i => i.no), src.critical.map(c => c.no), `${s.id}: ringkasan critical item cocok`);
    assert.deepEqual(Object.keys(src.globalRating), ['1', '2', '3', '4']);
    for (const {rubric} of rubricsOf(s.id)) {
      const score = rubricScore(rubric, kkd.format, {});
      assert.equal(score.max, src.maxScore, `${rubric.id}: skor maksimum sama dengan yang tercetak`);
      assert.equal(new Set(rubric.items.map(i => i.id)).size, rubric.items.length, `${rubric.id}: id butir unik`);
    }
  }
});

test('stase 1: satu rubrik per pilihan pemeriksaan, masing-masing 16 butir', () => {
  const list = rubricsOf('stase-01');
  assert.deepEqual(list.map(x => x.skill), ['jantung', 'paru']);
  for (const {rubric} of list) assert.equal(rubric.items.length, 16);
  assert.deepEqual(list[0].rubric.items.map(i => i.no).slice(6, 12), ['7A', '8A', '9A', '10A', '11A', '12A']);
  assert.deepEqual(list[1].rubric.items.filter(i => i.critical).map(i => i.no), ['1', '6', '12B', '14']);
  assert.ok(!list[0].rubric.practice, 'pilihan varian sudah jadi rubrik, tidak ditanya ulang');
});

test('rubrik KKD 1 bukan pinjaman, memuat global rating, PDF, dan skenario tanpa pembalutan', () => {
  assert.deepEqual(kkd.format.globalRating!.options.map(o => o.value), ['1', '2', '3', '4']);
  for (const s of stations) for (const {rubric} of rubricsOf(s.id)) {
    assert.equal(rubric.osce, kkd.id);
    assert.equal(rubric.pdf, s.checklist!.pdf);
    assert.ok(rubric.globalGuide?.['2'], 'deskripsi borderline ada');
    assert.ok(rubric.items.filter(i => i.critical).every(i => i.guide?.includes('Standar wajib')), 'critical item membawa standar wajib');
    assert.ok(!(rubric.cases || []).some(c => /pembalut/i.test(c.id) || c.itemNotes), 'skenario tanpa pembalutan dan tanpa catatan butir Fase I');
  }
  assert.deepEqual(rubricsOf('stase-06')[0].rubric.practice?.options, ['Bahu–siku', 'Panggul–lutut', 'Tulang belakang lumbal–panggul']);
  assert.equal(rubricsOf('stase-08')[0].rubric.items.length, 15);
  assert.ok(!rubricsOf('stase-08')[0].rubric.items.some(i => /kebersihan tangan/i.test(i.name)), 'BHD tidak menilai kebersihan tangan');
});
