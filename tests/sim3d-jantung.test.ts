import {test} from 'node:test';
import assert from 'node:assert/strict';
import {AREA_KATUP, KASUS, areaKatup, palpasi, perkusi, puncakJvp, tinggiVertikal, tunjukVena} from '../src/sim3d/jantung/kasus';
import {nilai, rekamanBaru, rekamanSempurna} from '../src/sim3d/jantung/skor';

test('simulasi 3D jantung: rekaman sempurna mendapat 45/45 di semua kasus', () => {
  for (const k of KASUS) {
    const h = nilai(rekamanSempurna(k), k);
    assert.equal(h.items.length, 15);
    assert.equal(h.total, 45, h.items.filter(i => i.skor < 3).map(i => `${i.no}: ${i.catatan.join(' ')}`).join('\n'));
    assert.equal(h.rating, 'EXCELLENT');
  }
});

test('simulasi 3D jantung: tidak melakukan apa pun bernilai 0', () => {
  const h = nilai(rekamanBaru(), KASUS[0]);
  assert.equal(h.total, 0);
  assert.equal(h.rating, 'FAIL');
});

test('simulasi 3D jantung: pelanggaran urutan dan profesionalisme menurunkan nilai', () => {
  const k = KASUS[0];
  const r = {...rekamanSempurna(k), sentuhTanpaCuci: true, cuciSebelum: false, sentuhTanpaIzin: true, tahap: ['palpasi', 'inspeksi', 'perkusi', 'auskultasi'] as const};
  const h = nilai({...r, tahap: [...r.tahap]}, k);
  assert.equal(h.items[2].skor, 1); // cuci tangan hanya setelah
  assert.equal(h.items[3].skor, 1); // izin terlambat
  assert.equal(h.items[5].skor, 2); // inspeksi tidak sistematis
  assert.equal(h.items[14].skor, 1); // dua pelanggaran profesionalisme
});

test('simulasi 3D jantung: anatomi area katup, palpasi, dan perkusi', () => {
  for (const [a, info] of Object.entries(AREA_KATUP)) assert.equal(areaKatup(info.titik), a);
  const [normal, besar] = KASUS;
  assert.ok(palpasi(normal, normal.ictus).ictus);
  assert.ok(!palpasi(besar, normal.ictus).ictus, 'ictus kasus kardiomegali bergeser dari SIC 5');
  assert.ok(palpasi(besar, besar.ictus).ictus);
  assert.equal(perkusi(normal, {x: 3, y: 13}), 'redup');
  assert.equal(perkusi(normal, {x: 12, y: 10}), 'sonor');
  assert.equal(perkusi(normal, {x: 12.5, y: 20}), 'sonor');
  assert.equal(perkusi(besar, {x: 12.5, y: 20}), 'redup', 'batas kiri melebar pada kardiomegali');
  // batas kanan normal: redup di parasternal dextra, sonor di midklavikula dextra (SIC 4)
  assert.equal(perkusi(normal, {x: -3, y: 14}), 'redup');
  assert.equal(perkusi(normal, {x: -9, y: 14}), 'sonor');
});

test('simulasi 3D jantung: JVP mengikuti sudut sandaran', () => {
  const k = KASUS[0];
  const p45 = puncakJvp(k, 45);
  assert.ok(p45.y !== null && p45.y < -1 && p45.y > -12);
  assert.ok(Math.abs(tinggiVertikal(p45.y!, 45) - k.jvpCm) < 0.01);
  assert.equal(puncakJvp(k, 0).y, null); // vena terisi penuh saat telentang
  assert.equal(tunjukVena({x: -4.4, y: -6}), 'eksterna');
  assert.equal(tunjukVena({x: -2.9, y: -3}), 'interna');
  assert.equal(tunjukVena({x: 2.9, y: -3}), 'kiri');
});
