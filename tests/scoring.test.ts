import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readdirSync} from 'node:fs';
import {bellAt, bellClip, descriptorFor, gradeFor, itemLevels, mmss, peerSummaryText, quizScore, rubricScore, simulationProblems, simulationResult} from '../src/lib/scoring';
import {parseProgress, skillCompletion} from '../src/lib/progress';
import type {Rubric, ScoringFormat, Simulation} from '../src/data/osce/types';
import demo from '../src/content/demo';
import {manifest} from '../src/content/manifest';
import {skillById} from '../src/data/osce/skills';

const kts: ScoringFormat = {id: 'kts', min: 0, max: 3, description: ''};

test('skor pretest', () => {
  const qs = demo.pretest!;
  assert.deepEqual(quizScore(qs, [2, 1, 2]), {correct: 3, total: 3, pct: 100});
  assert.deepEqual(quizScore(qs, [0, 1, null]), {correct: 1, total: 3, pct: 33});
});

test('skor rubrik memakai bobot dan menandai critical item bernilai minimum', () => {
  const r: Rubric = demo.rubrics![0];
  const s = rubricScore(r, kts, {hh: 0, intro: 3, consent: 2});
  // bobot: hh 1, intro 1, consent 2 → maks (1+1+2)×3 = 12; didapat 0 + 3 + 4 = 7
  assert.equal(s.max, 12); assert.equal(s.got, 7); assert.equal(s.pct, 58);
  assert.deepEqual(s.criticalFails, ['Cuci tangan']);
  assert.ok(s.complete);
  const partial = rubricScore(r, kts, {intro: 1});
  assert.equal(partial.answered, 1); assert.ok(!partial.complete); assert.deepEqual(partial.criticalFails, []);
});

test('item dengan level terbatas atau sel gabungan dinilai dari level yang tersedia', () => {
  const r: Rubric = {id: 'x', title: 'x', source: 's', official: true, items: [
    {id: 'a', name: 'Dua level', weight: 1, levels: [0, 1], descriptors: {0: 'tidak', 1: 'ya'}},
    {id: 'b', name: 'Gabungan', weight: 2, levels: [0, 1, 3], mergedLevels: [[1, 2]], descriptors: {0: 'nol', 1: 'satu-dua', 3: 'tiga'}},
  ]};
  assert.deepEqual(itemLevels(r.items[0], kts), [0, 1]);
  assert.deepEqual(itemLevels(r.items[1], kts), [0, 1, 2, 3]);
  assert.equal(descriptorFor(r.items[1], 2), 'satu-dua');
  const s = rubricScore(r, kts, {a: 1, b: 3});
  assert.equal(s.max, 1 * 1 + 2 * 3); assert.equal(s.got, 7); assert.equal(s.pct, 100);
  assert.deepEqual(itemLevels({id: 'c', name: 'c'}, kts), [0, 1, 2, 3]);
});

test('simulasi: jalur terbaik 100%, struktur valid', () => {
  const sim = demo.simulasi![0];
  assert.deepEqual(simulationProblems(sim), []);
  const best = simulationResult(sim, [{step: 's1', choice: 'a'}, {step: 's2', choice: 'a'}]);
  assert.equal(best.pct, 100); assert.equal(best.grade, 'A');
  const worst = simulationResult(sim, [{step: 's1', choice: 'b'}, {step: 's2', choice: 'b'}]);
  assert.equal(worst.pct, 0); assert.equal(worst.grade, 'D');
  const broken: Simulation = {...sim, steps: [{...sim.steps[0], choices: [{...sim.steps[0].choices[0], next: 'hilang'}]}]};
  assert.ok(simulationProblems(broken).some(p => p.includes('hilang')));
  assert.equal(gradeFor(85), 'A'); assert.equal(gradeFor(70), 'B'); assert.equal(gradeFor(55), 'C'); assert.equal(gradeFor(54), 'D');
});

test('bel timer: mulai, sisa 3 menit, habis', () => {
  assert.equal(bellAt(600, 600, 180, false), 0);
  assert.equal(bellAt(600, 600, 180, true), 1);
  assert.equal(bellAt(600, 181, 180, true), 1);
  assert.equal(bellAt(600, 180, 180, true), 2);
  assert.equal(bellAt(600, 0, 180, true), 3);
  assert.equal(mmss(600), '10:00'); assert.equal(mmss(179.2), '03:00'); assert.equal(mmss(-4), '00:00');
});

test('ringkasan peer memuat skor, global rating, dan critical item', () => {
  const r = demo.rubrics![0];
  const score = rubricScore(r, kts, {hh: 0, intro: 3, consent: 2});
  const text = peerSummaryText({station: 'Stase 01', rubric: r.title, examiner: 'A', candidate: 'B', date: '1 Des 2026', score, global: '4', elapsed: '08:12', notes: 'Bagus', items: r.items.map(i => ({name: i.name, score: ({hh: 0, intro: 3, consent: 2} as Record<string, number>)[i.id], feedback: i.id === 'hh' ? 'Cuci tangan dulu' : ' '})), max: 3});
  assert.match(text, /Skor: 7\/12 \(58%\)/);
  assert.match(text, /Global rating: 4/);
  assert.match(text, /Critical item belum terpenuhi: Cuci tangan/);
  assert.match(text, /Catatan: Bagus/);
  assert.match(text, /0\/3\n {3}Feedback: Cuci tangan dulu/);
  assert.equal(text.match(/Feedback:/g)!.length, 1, 'feedback kosong tidak ditulis');
});

test('progres: data rusak atau versi lain diabaikan', () => {
  assert.deepEqual(parseProgress(null), {v: 1, skills: {}, peer: []});
  assert.deepEqual(parseProgress('{bukan json'), {v: 1, skills: {}, peer: []});
  assert.deepEqual(parseProgress('{"v":2,"skills":{},"peer":[]}'), {v: 1, skills: {}, peer: []});
  assert.equal(parseProgress('{"v":1,"skills":{"paru":{}},"peer":[]}').skills.paru !== undefined, true);
  assert.equal(skillCompletion({pretest: {correct: 1, total: 2, best: 50, at: ''}}, {pretest: true, materi: true, simulasi: false}), 50);
  assert.equal(skillCompletion(undefined, {pretest: false, materi: false, simulasi: false}), 0);
});

test('manifest konten cocok dengan file di src/content/skills', async () => {
  const files = readdirSync('src/content/skills').filter(f => f.endsWith('.ts')).map(f => f.replace(/\.ts$/, ''));
  assert.deepEqual(files.sort(), Object.keys(manifest).sort(), 'setiap file konten terdaftar di manifest dan sebaliknya');
  for (const id of files) {
    assert.ok(skillById.has(id), `file konten ${id} harus sesuai id skill`);
    const content = (await import(`../src/content/skills/${id}.ts`)).default;
    const m = manifest[id];
    assert.equal(content.status, m.status);
    assert.equal(content.pretest?.length ?? 0, m.pretest ?? 0, `${id}: jumlah soal`);
    assert.equal(content.materi?.topics.length ?? 0, m.materi ?? 0, `${id}: jumlah topik materi`);
    assert.equal(content.simulasi?.length ?? 0, m.simulasi ?? 0, `${id}: jumlah simulasi`);
    assert.equal(content.rubrics?.length ?? 0, m.rubrics ?? 0, `${id}: jumlah rubrik`);
    assert.ok((content.rubrics?.length ?? 0) <= 1, `${id}: pemilih checklist peer memilih per skill, jadi satu skill satu rubrik`);
    for (const q of content.pretest || []) assert.ok(q.answer >= 0 && q.answer < q.options.length, `${id}/${q.id}: kunci jawaban valid`);
    for (const s of content.simulasi || []) assert.deepEqual(simulationProblems(s), [], `${id}/${s.id}`);
  }
});

test('bellClip: suara pengumuman tiap bel', () => {
  assert.equal(bellClip(0, 180), null);
  assert.equal(bellClip(1, 180), '/audio/bel/mulai.mp3');
  assert.equal(bellClip(2, 180), '/audio/bel/sisa-3-menit.mp3');
  assert.equal(bellClip(2, 120), null, 'ambang selain 3 menit memakai bunyi bel biasa');
  assert.equal(bellClip(3, 180), '/audio/bel/habis.mp3');
});
