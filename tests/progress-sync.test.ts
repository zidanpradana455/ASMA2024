import {test} from 'node:test';
import assert from 'node:assert/strict';
import {mergeSkills, type SkillProgress} from '../src/lib/progress';

const t1 = '2026-12-01T10:00:00.000Z', t2 = '2026-12-05T10:00:00.000Z';

test('gabung progres: skill yang hanya ada di satu sisi tetap ada', () => {
  const a: Record<string, SkillProgress> = {anamnesis: {materi: {checked: ['s1'], done: false, at: t1}}};
  const b: Record<string, SkillProgress> = {rjp: {pretest: {correct: 2, total: 3, best: 67, at: t2}}};
  assert.deepEqual(mergeSkills(a, b), {...a, ...b});
  assert.deepEqual(mergeSkills({}, {}), {});
});

test('gabung progres: catatan terbaru menang, skor terbaik tetap yang tertinggi', () => {
  const lokal: Record<string, SkillProgress> = {rjp: {
    pretest: {correct: 3, total: 3, best: 100, at: t1},
    materi: {checked: ['a'], done: false, at: t1},
    simulasi: {best: 90, grade: 'A', attempts: 4, at: t2},
  }};
  const akun: Record<string, SkillProgress> = {rjp: {
    pretest: {correct: 1, total: 3, best: 33, at: t2},
    materi: {checked: ['a', 'b'], done: true, at: t2},
    simulasi: {best: 70, grade: 'B', attempts: 2, at: t1},
  }};
  const m = mergeSkills(lokal, akun).rjp;
  assert.deepEqual(m.pretest, {correct: 1, total: 3, best: 100, at: t2});
  assert.deepEqual(m.materi, akun.rjp.materi);
  assert.deepEqual(m.simulasi, {...lokal.rjp.simulasi!, best: 90, attempts: 4});
  // urutan tidak berpengaruh
  assert.deepEqual(mergeSkills(akun, lokal), mergeSkills(lokal, akun));
});
