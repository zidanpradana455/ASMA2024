import {test} from 'node:test';
import assert from 'node:assert/strict';
import {existsSync, readFileSync, readdirSync} from 'node:fs';
import {skillById} from '../src/data/osce/skills';
import {simAspects, type SkillContent} from '../src/data/osce/types';
import {simulationProblems} from '../src/lib/scoring';

// Aturan di content-src/konten/README.md, dicek untuk setiap file konten.
const SRC = 'content-src/konten';
const files = existsSync(SRC) ? readdirSync(SRC).filter(f => f.endsWith('.json')) : [];
const read = (f: string) => JSON.parse(readFileSync(`${SRC}/${f}`, 'utf8')) as SkillContent & {sources?: {title: string; url?: string}[]};

for (const f of files) {
  const skill = f.replace(/\.json$/, '');
  const c = read(f);

  test(`${skill}: konten terdaftar, berstatus, dan mencantumkan sumber`, async () => {
    assert.ok(skillById.has(skill), 'id skill dikenal');
    assert.ok(c.status === 'draft' || (c.status === 'reviewed' && c.reviewedBy), 'status draft, atau reviewed dengan peninjau');
    assert.ok(c.sources?.length && c.sources.every(s => s.title && s.url), 'sumber yang dibaca dicantumkan dengan tautan');
    const built = (await import(`../src/content/skills/${skill}.ts`)).default as SkillContent;
    assert.deepEqual(built.pretest, c.pretest, 'file skill sudah digabung ulang (node scripts/import-konten.mjs)');
    assert.deepEqual(built.materi, c.materi);
    assert.deepEqual(built.simulasi, c.simulasi);
  });

  test(`${skill}: pretest 10 soal, 4 pilihan, kunci tersebar`, () => {
    const qs = c.pretest!;
    assert.equal(qs.length, 10);
    assert.equal(new Set(qs.map(q => q.id)).size, qs.length, 'id unik');
    for (const q of qs) {
      assert.equal(q.options.length, 4, `${q.id}: 4 pilihan`);
      assert.equal(new Set(q.options).size, 4, `${q.id}: pilihan tidak kembar`);
      assert.ok(q.answer >= 0 && q.answer < 4, `${q.id}: kunci valid`);
      assert.ok(q.question.trim() && q.explanation.trim(), `${q.id}: soal & pembahasan terisi`);
      assert.ok(!q.options.some(o => /semua (benar|salah)|semua jawaban/i.test(o)), `${q.id}: tanpa "semua benar/salah"`);
    }
    const pos = [0, 1, 2, 3].map(k => qs.filter(q => q.answer === k).length);
    assert.ok(Math.max(...pos) <= 4 && pos.filter(Boolean).length >= 3, `posisi kunci tersebar: ${pos.join('/')}`);
  });

  test(`${skill}: materi 6–9 topik dengan langkah dan satu peringatan`, () => {
    const t = c.materi!.topics;
    assert.ok(t.length >= 6 && t.length <= 9, `${t.length} topik`);
    assert.equal(new Set(t.map(x => x.id)).size, t.length, 'id topik unik');
    assert.ok(t.some(x => x.steps?.length), 'ada langkah yang bisa dicentang');
    assert.ok(t.some(x => x.redFlag), 'ada topik kesalahan umum');
    assert.ok(c.materi!.alat?.length, 'daftar alat');
    for (const x of t) assert.ok(x.body.trim(), `${x.id}: isi`);
  });

  test(`${skill}: 2 simulasi valid, satu pilihan terbaik per langkah`, () => {
    const sims = c.simulasi!;
    assert.equal(sims.length, 2);
    for (const s of sims) {
      assert.deepEqual(simulationProblems(s), [], `${s.id}: alur valid`);
      assert.ok(s.steps.length >= 6 && s.steps.length <= 8, `${s.id}: ${s.steps.length} langkah`);
      assert.ok(s.steps.some(st => st.choices.every(ch => ch.next === null)), `${s.id}: punya langkah akhir`);
      for (const st of s.steps) {
        assert.ok(st.choices.length >= 2 && st.choices.length <= 4, `${s.id}/${st.id}: 2–4 pilihan`);
        assert.equal(st.choices.filter(ch => ch.best).length, 1, `${s.id}/${st.id}: tepat satu terbaik`);
        const sum = (ch: (typeof st.choices)[number]) => Object.values(ch.scores).reduce((n, v) => n + (v || 0), 0);
        const best = st.choices.find(ch => ch.best)!;
        assert.ok(st.choices.every(ch => sum(ch) <= sum(best)), `${s.id}/${st.id}: pilihan terbaik bernilai tertinggi`);
        for (const ch of st.choices) {
          assert.ok(ch.text.trim() && ch.feedback.trim(), `${s.id}/${st.id}/${ch.id}: teks & umpan balik`);
          for (const [a, v] of Object.entries(ch.scores)) {
            assert.ok((simAspects as string[]).includes(a), `${s.id}/${st.id}/${ch.id}: aspek ${a}`);
            assert.ok(Number.isInteger(v) && v! >= 0 && v! <= 2, `${s.id}/${st.id}/${ch.id}: skor ${a} 0–2`);
          }
        }
      }
    }
  });
}

test('ada konten pilot Stase 2 (paru, jantung, abdomen)', () => {
  for (const s of ['paru', 'jantung', 'abdomen']) assert.ok(files.includes(`${s}.json`), `${s}.json`);
});
