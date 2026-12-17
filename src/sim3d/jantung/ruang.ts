// Ruang station OSCE, mengikuti foto "Setting Ruang OSCE Fase I":
// partisi putih berangka aluminium gelap dengan kaca di atas, lantai keramik putih 40 cm,
// jendela berbingkai gelap dengan tirai kuning di dinding belakang, AC di atasnya,
// bed periksa vinyl biru tua berkaki krom, kabinet putih berlaptop, meja alat kayu cokelat,
// meja dokter kayu muda berpanel gelap dengan kursi merah marun, meja penguji di dekat pintu.
// Satuan meter. Sumbu: x ke kanan (dilihat dari pintu), z ke arah pintu, y ke atas.
import * as THREE from 'three';
import {teksturAngka, teksturJam, teksturKayu, teksturKertas, teksturLantai, teksturLayar, teksturPoster} from './tekstur';

export const RUANG = {xMin: -2.1, xMax: 2.1, zMin: -2.6, zMax: 2.6, tinggi: 3.0};
/** Bed periksa: kepala di x kecil, pasien telentang dengan sisi kanannya menghadap ruangan (+z). */
export const BED = {xKepala: -1.95, xKaki: -0.05, z: -2.1, lebar: 0.66, yKasur: 0.74, xEngsel: -1.15};
export const PINTU = {x: 1.35, lebar: 0.9};

export type Tempat = {pos: THREE.Vector3; lihat: THREE.Vector3};
export const TEMPAT: Record<string, Tempat> = {
  luar: {pos: new THREE.Vector3(0.75, 1.6, 3.35), lihat: new THREE.Vector3(0.62, 1.45, 2.66)},
  pintu: {pos: new THREE.Vector3(1.35, 1.6, 2.05), lihat: new THREE.Vector3(1.6, 0.95, 1.2)},
  penguji: {pos: new THREE.Vector3(0.95, 1.6, 1.25), lihat: new THREE.Vector3(1.45, 0.78, 1.25)},
  mejaDokter: {pos: new THREE.Vector3(-0.55, 1.2, 1.32), lihat: new THREE.Vector3(-1.3, 1.1, 0.72)},
  wastafel: {pos: new THREE.Vector3(-1.35, 1.6, -0.35), lihat: new THREE.Vector3(-2.05, 0.95, -0.35)},
  mejaAlat: {pos: new THREE.Vector3(0.3, 1.6, -0.8), lihat: new THREE.Vector3(0.3, 0.78, -1.55)},
  bed: {pos: new THREE.Vector3(-1.3, 1.62, -1.3), lihat: new THREE.Vector3(-1.45, 0.85, -2.1)},
};
/** Kursi: posisi dudukan dan arah hadap (yaw, 0 = menghadap -z). */
export const KURSI = {
  dokter: {pos: new THREE.Vector3(-0.55, 0.47, 1.3), yaw: 0},
  pasien: {pos: new THREE.Vector3(-1.38, 0.47, 0.72), yaw: -Math.PI / 2},
  penguji: {pos: new THREE.Vector3(1.9, 0.47, 1.25), yaw: Math.PI / 2},
};

export type Ruang = {
  interaktif: THREE.Object3D[];
  pintu: THREE.Group;
  sandaran: THREE.Group;
  sketsel: THREE.Group[];
  selimutLipat: THREE.Object3D; selimutNaik: THREE.Object3D;
  daftarHadir: {tex: THREE.CanvasTexture; kanvas: HTMLCanvasElement; yTabel: number};
  alat: Record<'stetoskop' | 'penggaris' | 'spidol', THREE.Object3D>;
  rintangan: THREE.Box2[];
  buang: () => void;
};

export function bangunRuang(scene: THREE.Scene, soal: {judul: string; isi: string}): Ruang {
  const sumber: {dispose: () => void}[] = [];
  const tex = (c: HTMLCanvasElement, ulang?: [number, number]) => {
    const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4;
    if (ulang) { t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(...ulang); }
    sumber.push(t); return t;
  };
  const bahanCache = new Map<string, THREE.MeshStandardMaterial>();
  const bahan = (warna: string, kasar = 0.8, logam = 0) => {
    const k = `${warna}|${kasar}|${logam}`;
    let m = bahanCache.get(k);
    if (!m) { m = new THREE.MeshStandardMaterial({color: warna, roughness: kasar, metalness: logam}); bahanCache.set(k, m); sumber.push(m); }
    return m;
  };
  const kotak = (w: number, h: number, d: number, m: THREE.Material, x = 0, y = 0, z = 0, induk: THREE.Object3D = scene, bayang = true) => {
    const k = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), m); k.position.set(x, y, z);
    k.castShadow = bayang; k.receiveShadow = true; induk.add(k); sumber.push(k.geometry); return k;
  };
  const silinder = (r: number, h: number, m: THREE.Material, x = 0, y = 0, z = 0, induk: THREE.Object3D = scene, seg = 20) => {
    const k = new THREE.Mesh(new THREE.CylinderGeometry(r, r, h, seg), m); k.position.set(x, y, z);
    k.castShadow = true; induk.add(k); sumber.push(k.geometry); return k;
  };
  const interaktif: THREE.Object3D[] = [];
  const tandai = (o: THREE.Object3D, aksi: string, nama: string) => { o.traverse(c => { c.userData.aksi = aksi; c.userData.nama = nama; }); interaktif.push(o); };
  const rintangan: THREE.Box2[] = [];
  const halang = (x0: number, z0: number, x1: number, z1: number) => rintangan.push(new THREE.Box2(new THREE.Vector2(x0, z0), new THREE.Vector2(x1, z1)));

  const {xMin, xMax, zMin, zMax, tinggi} = RUANG;
  const lebar = xMax - xMin, panjang = zMax - zMin;
  const aluminium = bahan('#3a3d40', 0.45, 0.6), putihPanel = bahan('#f3f4f1', 0.9), krom = bahan('#d6dadd', 0.18, 0.95);

  // ---------- cahaya ----------
  scene.add(new THREE.HemisphereLight('#ffffff', '#c9cdc8', 1.15));
  const jendelaCahaya = new THREE.DirectionalLight('#fff6e6', 1.6);
  jendelaCahaya.position.set(0.4, 4.2, -5.5); jendelaCahaya.target.position.set(-0.3, 0.4, 0);
  jendelaCahaya.castShadow = true; jendelaCahaya.shadow.mapSize.set(2048, 2048);
  Object.assign(jendelaCahaya.shadow.camera, {left: -3, right: 3, top: 3.5, bottom: -3.5, near: 1, far: 12});
  jendelaCahaya.shadow.bias = -0.0004; jendelaCahaya.shadow.normalBias = 0.03;
  scene.add(jendelaCahaya, jendelaCahaya.target);
  for (const [x, z] of [[-0.9, -1.2], [0.6, 1.0]]) {
    const l = new THREE.PointLight('#ffffff', 5, 7, 1.6); l.position.set(x, tinggi - 0.15, z); scene.add(l);
  }

  // ---------- lantai dan plafon ----------
  const lantai = new THREE.Mesh(new THREE.PlaneGeometry(lebar, panjang + 2), new THREE.MeshStandardMaterial({map: tex(teksturLantai(), [lebar / 0.8, (panjang + 2) / 0.8]), roughness: 0.35}));
  lantai.rotation.x = -Math.PI / 2; lantai.position.z = 1; lantai.receiveShadow = true; scene.add(lantai); sumber.push(lantai.geometry, lantai.material as THREE.Material);
  const plafon = new THREE.Mesh(new THREE.PlaneGeometry(lebar, panjang + 2), bahan('#f7f7f4', 0.95));
  plafon.rotation.x = Math.PI / 2; plafon.position.set(0, tinggi, 1); scene.add(plafon); sumber.push(plafon.geometry);
  for (let x = xMin + 0.6; x < xMax; x += 0.6) kotak(0.015, 0.01, panjang, bahan('#d9dbd8', 0.6), x, tinggi - 0.005, 0, scene, false);
  for (let z = zMin + 0.6; z < zMax; z += 0.6) kotak(lebar, 0.01, 0.015, bahan('#d9dbd8', 0.6), 0, tinggi - 0.005, z, scene, false);
  for (const [x, z] of [[-0.9, -1.2], [0.6, 1.0]]) {
    const l = new THREE.Mesh(new THREE.PlaneGeometry(0.58, 0.58), new THREE.MeshBasicMaterial({color: '#ffffff'}));
    l.rotation.x = Math.PI / 2; l.position.set(x, tinggi - 0.012, z); scene.add(l); sumber.push(l.geometry, l.material as THREE.Material);
  }

  // ---------- partisi (kiri, kanan, depan) ----------
  const kacaAtas = new THREE.MeshStandardMaterial({color: '#9fb0b5', roughness: 0.1, metalness: 0.2, transparent: true, opacity: 0.35}); sumber.push(kacaAtas);
  const partisi = (panjangP: number, induk: THREE.Group, lubang?: {dari: number; sampai: number}) => {
    for (let s = -panjangP / 2; s < panjangP / 2 - 0.01; s += 1.2) {
      const a = s, b = Math.min(panjangP / 2, s + 1.2), tengah = (a + b) / 2, w = b - a;
      if (lubang && tengah > lubang.dari && tengah < lubang.sampai) continue;
      kotak(w - 0.04, 2.15, 0.06, putihPanel, tengah, 1.075, 0, induk);
    }
    if (lubang) {
      // ambang atas pintu
      const w = lubang.sampai - lubang.dari;
      kotak(w, 0.12, 0.06, putihPanel, (lubang.dari + lubang.sampai) / 2, 2.09, 0, induk);
    }
    for (let s = -panjangP / 2; s <= panjangP / 2 + 0.001; s += 1.2) kotak(0.05, tinggi, 0.08, aluminium, s, tinggi / 2, 0, induk);
    kotak(panjangP, 0.05, 0.08, aluminium, 0, 2.17, 0, induk);
    kotak(panjangP, 0.05, 0.08, aluminium, 0, 0.03, 0, induk);
    const k = new THREE.Mesh(new THREE.PlaneGeometry(panjangP, tinggi - 2.2), kacaAtas); k.position.set(0, (tinggi + 2.2) / 2, 0); induk.add(k); sumber.push(k.geometry);
  };
  const kiri = new THREE.Group(); kiri.position.set(xMin, 0, 0); kiri.rotation.y = Math.PI / 2; scene.add(kiri); partisi(panjang, kiri);
  const kanan = new THREE.Group(); kanan.position.set(xMax, 0, 0); kanan.rotation.y = -Math.PI / 2; scene.add(kanan); partisi(panjang, kanan);
  const depan = new THREE.Group(); depan.position.set(0, 0, zMax); scene.add(depan);
  partisi(lebar, depan, {dari: PINTU.x - PINTU.lebar / 2, sampai: PINTU.x + PINTU.lebar / 2});
  // papan tulis di partisi kiri
  kotak(0.02, 1.05, 2.3, bahan('#fbfcfb', 0.25), xMin + 0.05, 1.45, 0.5);
  kotak(0.03, 1.11, 2.36, aluminium, xMin + 0.04, 1.45, 0.5);
  // nomor station di luar
  const angka = new THREE.Mesh(new THREE.PlaneGeometry(0.22, 0.22), new THREE.MeshBasicMaterial({map: tex(teksturAngka(6))}));
  angka.position.set(PINTU.x - 0.75, 1.95, zMax + 0.045); depan.parent!.add(angka); sumber.push(angka.geometry);

  // pintu (daun pintu berengsel di sisi kanan lubang)
  const pintu = new THREE.Group(); pintu.position.set(PINTU.x + PINTU.lebar / 2, 0, zMax); scene.add(pintu);
  kotak(PINTU.lebar - 0.02, 2.02, 0.04, bahan('#e8e9e6', 0.6), -(PINTU.lebar - 0.02) / 2, 1.01, 0, pintu);
  kotak(0.12, 0.03, 0.05, krom, -PINTU.lebar + 0.12, 1.0, 0.04, pintu);
  kotak(0.12, 0.03, 0.05, krom, -PINTU.lebar + 0.12, 1.0, -0.04, pintu);
  tandai(pintu, 'pintu', 'Pintu station');

  // lembar soal di partisi luar, sebelah pintu
  const soalKertas = teksturKertas(soal.judul, soal.isi.split('\n'));
  const lembarSoal = new THREE.Mesh(new THREE.PlaneGeometry(0.3, 0.42), new THREE.MeshStandardMaterial({map: tex(soalKertas.kanvas), roughness: 0.9}));
  lembarSoal.position.set(0.62, 1.45, zMax + 0.045); scene.add(lembarSoal); sumber.push(lembarSoal.geometry);
  tandai(lembarSoal, 'soal', 'Lembar soal');
  // koridor: tirai lipat biru dan kursi tunggu
  for (let i = 0; i < 3; i++) {
    const p = kotak(0.5, 1.6, 0.025, bahan('#2d5d9a', 0.9), -1.4 + i * 0.47, 0.95, zMax + 1.6 + (i % 2) * 0.12);
    p.rotation.y = (i % 2 ? -1 : 1) * 0.35;
  }
  const lantaiKoridor = new THREE.Mesh(new THREE.PlaneGeometry(6, 3), bahan('#e4e6e3', 0.5));
  lantaiKoridor.rotation.x = -Math.PI / 2; lantaiKoridor.position.set(0, -0.001, zMax + 1.5); scene.add(lantaiKoridor); sumber.push(lantaiKoridor.geometry);
  kotak(6, tinggi, 0.1, putihPanel, 0, tinggi / 2, zMax + 2.9);

  // ---------- dinding belakang: jendela, tirai kuning, AC ----------
  kotak(lebar, 1.05, 0.15, putihPanel, 0, 0.525, zMin);
  kotak(lebar, 0.35, 0.15, putihPanel, 0, tinggi - 0.175, zMin);
  const langit = document.createElement('canvas'); langit.width = 16; langit.height = 128;
  { const g = langit.getContext('2d')!; const gr = g.createLinearGradient(0, 0, 0, 128); gr.addColorStop(0, '#cfe3ef'); gr.addColorStop(0.55, '#e7f0ec'); gr.addColorStop(0.62, '#7fa36a'); gr.addColorStop(1, '#4f7a46'); g.fillStyle = gr; g.fillRect(0, 0, 16, 128); }
  const luar = new THREE.Mesh(new THREE.PlaneGeometry(lebar + 2, 2.2), new THREE.MeshBasicMaterial({map: tex(langit)}));
  luar.position.set(0, 1.8, zMin - 0.6); scene.add(luar); sumber.push(luar.geometry);
  const kaca = new THREE.Mesh(new THREE.PlaneGeometry(lebar, 1.6), new THREE.MeshStandardMaterial({color: '#cfdde3', roughness: 0.05, metalness: 0.1, transparent: true, opacity: 0.18}));
  kaca.position.set(0, 1.85, zMin); scene.add(kaca); sumber.push(kaca.geometry, kaca.material as THREE.Material);
  const bingkai = bahan('#2b2d2f', 0.5, 0.3);
  for (let i = 0; i <= 4; i++) kotak(0.07, 1.6, 0.12, bingkai, xMin + (i * lebar) / 4, 1.85, zMin + 0.02);
  for (let i = 0; i <= 8; i++) kotak(0.035, 1.6, 0.06, bingkai, xMin + (i * lebar) / 8, 1.85, zMin + 0.02);
  for (const y of [1.06, 2.25, 2.64]) kotak(lebar, 0.06, 0.12, bingkai, 0, y, zMin + 0.02);
  const tiraiBahan = new THREE.MeshStandardMaterial({color: '#d8a640', roughness: 0.95, side: THREE.DoubleSide}); sumber.push(tiraiBahan);
  for (const [x, w] of [[xMin + 0.35, 0.6], [-0.2, 0.42], [xMax - 0.3, 0.5]] as const) {
    const g = new THREE.PlaneGeometry(w, 1.55, 24, 1);
    const p = g.attributes.position; for (let i = 0; i < p.count; i++) p.setZ(i, Math.sin(p.getX(i) * 40) * 0.025);
    g.computeVertexNormals();
    const t = new THREE.Mesh(g, tiraiBahan); t.position.set(x, 1.86, zMin + 0.12); t.castShadow = true; scene.add(t); sumber.push(g);
  }
  kotak(lebar, 0.03, 0.03, krom, 0, 2.66, zMin + 0.12);
  // AC
  kotak(0.85, 0.27, 0.2, bahan('#f4f5f3', 0.5), 0.7, 2.78, zMin + 0.18);
  kotak(0.78, 0.03, 0.02, bahan('#cfd3d0', 0.5), 0.7, 2.67, zMin + 0.285);

  // ---------- bed periksa ----------
  const bedPanjang = BED.xKaki - BED.xKepala, bedTengah = (BED.xKaki + BED.xKepala) / 2;
  const vinyl = bahan('#20325e', 0.55), rangka = bahan('#e7e9ea', 0.35, 0.3);
  const bed = new THREE.Group(); scene.add(bed);
  kotak(bedPanjang, 0.06, BED.lebar, rangka, bedTengah, BED.yKasur - 0.1, BED.z, bed);
  for (const x of [BED.xKepala + 0.06, BED.xKaki - 0.06]) for (const dz of [-1, 1]) silinder(0.022, BED.yKasur - 0.1, krom, x, (BED.yKasur - 0.1) / 2, BED.z + dz * (BED.lebar / 2 - 0.05), bed);
  for (const x of [BED.xKepala + 0.06, BED.xKaki - 0.06]) kotak(0.03, 0.03, BED.lebar - 0.1, krom, x, 0.2, BED.z, bed);
  kotak(bedPanjang - 0.12, 0.03, 0.03, krom, bedTengah, 0.2, BED.z + BED.lebar / 2 - 0.05, bed);
  // bagian kaki (datar) dan sandaran kepala (berengsel)
  const kakiP = BED.xKaki - BED.xEngsel;
  kotak(kakiP, 0.08, BED.lebar, vinyl, BED.xEngsel + kakiP / 2, BED.yKasur - 0.04, BED.z, bed);
  const sandaran = new THREE.Group(); sandaran.position.set(BED.xEngsel, BED.yKasur - 0.04, BED.z); bed.add(sandaran);
  const kepalaP = BED.xEngsel - BED.xKepala;
  kotak(kepalaP, 0.08, BED.lebar, vinyl, -kepalaP / 2, 0, 0, sandaran);
  const bantal = kotak(0.32, 0.09, 0.5, bahan('#f4f1ea', 0.95), -kepalaP + 0.2, 0.08, 0, sandaran);
  bantal.scale.set(1, 1, 1);
  kotak(0.06, 0.05, 0.05, krom, 0.05, -0.08, BED.lebar / 2 - 0.02, sandaran); // tuas pengatur
  tandai(bed, 'bed', 'Bed periksa');
  halang(BED.xKepala - 0.05, BED.z - BED.lebar / 2 - 0.1, BED.xKaki + 0.05, BED.z + BED.lebar / 2 + 0.1);
  // bangku tangga
  const tangga = new THREE.Group(); tangga.position.set(-0.6, 0, BED.z + 0.62); scene.add(tangga);
  kotak(0.4, 0.03, 0.26, bahan('#3a3f45', 0.7), 0, 0.22, 0, tangga);
  for (const dx of [-0.17, 0.17]) for (const dz of [-0.1, 0.1]) silinder(0.01, 0.22, krom, dx, 0.11, dz, tangga, 8);
  // selimut
  const selimutBahan = bahan('#d9e4ec', 0.95);
  const selimutLipat = kotak(0.3, 0.08, 0.5, selimutBahan, BED.xKaki - 0.22, BED.yKasur + 0.04, BED.z);
  tandai(selimutLipat, 'selimut', 'Selimut');
  const selimutNaik = new THREE.Mesh(new THREE.BoxGeometry(1.0, 0.035, BED.lebar + 0.06), selimutBahan);
  selimutNaik.position.set(BED.xKaki - 0.52, BED.yKasur + 0.17, BED.z); selimutNaik.visible = false; selimutNaik.castShadow = true; scene.add(selimutNaik); sumber.push(selimutNaik.geometry);
  tandai(selimutNaik, 'selimut', 'Selimut');

  // kabinet putih berlaptop, di samping kaki bed
  const kabinet = new THREE.Group(); kabinet.position.set(1.15, 0, -2.25); scene.add(kabinet);
  kotak(0.5, 0.82, 0.45, bahan('#f2f3f1', 0.5), 0, 0.47, 0, kabinet);
  kotak(0.52, 0.06, 0.47, bahan('#3e4b8c', 0.6), 0, 0.03, 0, kabinet);
  for (const y of [0.72, 0.52]) kotak(0.42, 0.005, 0.005, bahan('#bbbdbb'), 0, y, 0.226, kabinet);
  laptop(kabinet, 0, 0.88, 0, Math.PI * 0.05);
  halang(0.88, -2.5, 1.42, -2.0);

  // tempat sampah injak hijau dan kuning
  for (const [x, warna] of [[-1.85, '#8fbf7a'], [-1.85, '#e7cf4f']] as const) {
    const zz = warna === '#8fbf7a' ? -0.95 : -1.27;
    silinder(0.14, 0.38, bahan(warna, 0.5), x, 0.19, zz, scene, 24);
    silinder(0.145, 0.03, bahan('#cfd4cf', 0.4), x, 0.395, zz, scene, 24);
  }

  // meja alat kayu cokelat: stetoskop, penggaris, spidol, sanitizer, kotak sarung tangan
  const kayuTua = new THREE.MeshStandardMaterial({map: tex(teksturKayu([118, 70, 38], 11)), roughness: 0.6}); sumber.push(kayuTua);
  const mejaAlat = new THREE.Group(); mejaAlat.position.set(0.3, 0, -1.6); scene.add(mejaAlat);
  kotak(0.62, 0.035, 0.44, kayuTua, 0, 0.76, 0, mejaAlat);
  kotak(0.6, 0.72, 0.03, kayuTua, 0, 0.38, -0.2, mejaAlat);
  for (const dx of [-0.29, 0.29]) kotak(0.03, 0.74, 0.42, kayuTua, dx, 0.37, 0, mejaAlat);
  halang(-0.05, -1.86, 0.65, -1.34);
  const atasMeja = 0.78;
  silinder(0.03, 0.14, bahan('#cfe6f2', 0.2), -0.22, atasMeja + 0.07, -0.08, mejaAlat);
  silinder(0.012, 0.03, bahan('#f2f2f2', 0.4), -0.22, atasMeja + 0.155, -0.08, mejaAlat);
  kotak(0.13, 0.07, 0.24, bahan('#4a8fd1', 0.6), 0.22, atasMeja + 0.035, -0.08, mejaAlat);
  // stetoskop
  const stetoskop = new THREE.Group(); stetoskop.position.set(-0.05, atasMeja + 0.01, 0.06); mejaAlat.add(stetoskop);
  const selang = new THREE.Mesh(new THREE.TorusGeometry(0.075, 0.006, 8, 40, Math.PI * 1.7), bahan('#1d1f22', 0.5));
  selang.rotation.x = Math.PI / 2; stetoskop.add(selang); sumber.push(selang.geometry);
  const diafragma = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.022, 0.012, 24), krom); diafragma.position.set(0.09, 0.006, 0.03); stetoskop.add(diafragma); sumber.push(diafragma.geometry);
  tandai(stetoskop, 'ambil-stetoskop', 'Stetoskop');
  const penggaris = kotak(0.3, 0.003, 0.035, bahan('#f0f0ea', 0.4), 0.05, atasMeja + 0.003, 0.17, mejaAlat);
  tandai(penggaris, 'ambil-penggaris', 'Penggaris');
  const spidol = silinder(0.007, 0.13, bahan('#1e3f8a', 0.4), 0.2, atasMeja + 0.008, 0.14, mejaAlat, 10);
  spidol.rotation.z = Math.PI / 2; tandai(spidol, 'ambil-spidol', 'Spidol kulit');

  // sketsel (tirai lipat biru) di sisi kaki bed; dibentang untuk menutup bed dari pintu
  const sketsel: THREE.Group[] = [];
  const kainBiru = bahan('#2f62a3', 0.9);
  for (let i = 0; i < 3; i++) {
    const g = new THREE.Group(); scene.add(g); sketsel.push(g);
    kotak(0.52, 1.55, 0.02, kainBiru, 0, 0.95, 0, g);
    kotak(0.56, 0.025, 0.025, krom, 0, 1.74, 0, g);
    for (const dx of [-0.27, 0.27]) silinder(0.011, 1.75, krom, dx, 0.875, 0, g, 8);
    tandai(g, 'sketsel', 'Sketsel');
  }

  // wastafel di partisi kiri, poster cuci tangan, dispenser sabun
  const wastafel = new THREE.Group(); wastafel.position.set(xMin + 0.04, 0, -0.35); wastafel.rotation.y = Math.PI / 2; scene.add(wastafel);
  kotak(0.55, 0.18, 0.42, bahan('#ffffff', 0.2), 0, 0.82, 0.21, wastafel);
  kotak(0.45, 0.02, 0.3, bahan('#dfe7ea', 0.15), 0, 0.915, 0.22, wastafel);
  silinder(0.05, 0.7, bahan('#ffffff', 0.25), 0, 0.37, 0.12, wastafel);
  kotak(0.03, 0.18, 0.03, krom, 0, 1.0, 0.04, wastafel);
  kotak(0.03, 0.03, 0.12, krom, 0, 1.08, 0.1, wastafel);
  kotak(0.1, 0.18, 0.08, bahan('#f5f5f5', 0.4), 0.33, 1.15, 0.04, wastafel);
  const poster = new THREE.Mesh(new THREE.PlaneGeometry(0.36, 0.5), new THREE.MeshStandardMaterial({map: tex(teksturPoster()), roughness: 0.8}));
  poster.position.set(0, 1.5, 0.045); wastafel.add(poster); sumber.push(poster.geometry, poster.material as THREE.Material);
  tandai(wastafel, 'wastafel', 'Wastafel');
  halang(xMin, -0.65, xMin + 0.5, -0.05);

  // TV di partisi kanan, jam di partisi kiri
  kotak(0.05, 0.62, 1.05, bahan('#111214', 0.3, 0.2), xMax - 0.06, 1.95, -0.7);
  const jam = new THREE.Mesh(new THREE.CircleGeometry(0.15, 40), new THREE.MeshStandardMaterial({map: tex(teksturJam()), roughness: 0.6}));
  jam.position.set(xMin + 0.06, 2.35, 1.4); jam.rotation.y = Math.PI / 2; scene.add(jam); sumber.push(jam.geometry, jam.material as THREE.Material);

  // ---------- meja dokter (kayu muda, panel gelap, kaki besi abu) ----------
  const kayuMuda = new THREE.MeshStandardMaterial({map: tex(teksturKayu([214, 178, 128], 5)), roughness: 0.55}); sumber.push(kayuMuda);
  const mejaD = new THREE.Group(); mejaD.position.set(-0.75, 0, 0.72); scene.add(mejaD);
  kotak(1.2, 0.03, 0.62, kayuMuda, 0, 0.745, 0, mejaD);
  kotak(1.14, 0.45, 0.02, bahan('#3b3e42', 0.6), 0, 0.5, -0.27, mejaD);
  for (const dx of [-0.57, 0.57]) { kotak(0.04, 0.72, 0.04, bahan('#8d9196', 0.4, 0.6), dx, 0.37, -0.26, mejaD); kotak(0.04, 0.72, 0.04, bahan('#8d9196', 0.4, 0.6), dx, 0.37, 0.26, mejaD); }
  kotak(0.21, 0.297, 0.002, bahan('#fbfbf8', 0.9), 0.15, 0.762, 0.02, mejaD).rotation.x = -Math.PI / 2;
  silinder(0.005, 0.14, bahan('#1d3f8a', 0.4), 0.32, 0.765, 0.02, mejaD, 8).rotation.x = Math.PI / 2;
  tandai(mejaD, 'meja-dokter', 'Meja dokter');
  halang(-1.38, 0.38, -0.12, 1.06);
  kursi(KURSI.dokter.pos, KURSI.dokter.yaw);
  kursi(KURSI.pasien.pos, KURSI.pasien.yaw);
  halang(KURSI.pasien.pos.x - 0.28, KURSI.pasien.pos.z - 0.28, KURSI.pasien.pos.x + 0.28, KURSI.pasien.pos.z + 0.28);

  // ---------- meja penguji ----------
  const mejaP = new THREE.Group(); mejaP.position.set(1.45, 0, 1.25); scene.add(mejaP);
  kotak(0.6, 0.03, 1.2, kayuMuda, 0, 0.745, 0, mejaP);
  kotak(0.02, 0.45, 1.14, bahan('#2c5b8f', 0.6), -0.27, 0.5, 0, mejaP);
  for (const dz of [-0.57, 0.57]) for (const dx of [-0.26, 0.26]) kotak(0.04, 0.72, 0.04, bahan('#c8cbce', 0.3, 0.7), dx, 0.37, dz, mejaP);
  laptop(mejaP, 0.08, 0.76, -0.3, -Math.PI / 2 - 0.15);
  // daftar hadir
  const hadir = teksturKertas('Daftar hadir peserta', ['Station 6 · Pemeriksaan jantung', 'Sesi pagi'], {tabel: 8});
  const texHadir = tex(hadir.kanvas);
  const lembarHadir = new THREE.Mesh(new THREE.PlaneGeometry(0.21, 0.297), new THREE.MeshStandardMaterial({map: texHadir, roughness: 0.9}));
  lembarHadir.rotation.x = -Math.PI / 2; lembarHadir.rotation.z = Math.PI / 2; lembarHadir.position.set(-0.12, 0.762, 0.15); mejaP.add(lembarHadir);
  sumber.push(lembarHadir.geometry, lembarHadir.material as THREE.Material);
  const pena = silinder(0.005, 0.14, bahan('#1d3f8a', 0.4), -0.12, 0.768, 0.36, mejaP, 8); pena.rotation.x = Math.PI / 2;
  tandai(lembarHadir, 'ttd', 'Daftar hadir'); tandai(pena, 'ttd', 'Daftar hadir');
  halang(1.12, 0.62, 2.1, 1.88);
  kursi(KURSI.penguji.pos, KURSI.penguji.yaw);

  function kursi(p: THREE.Vector3, yaw: number) {
    const g = new THREE.Group(); g.position.set(p.x, 0, p.z); g.rotation.y = yaw; scene.add(g);
    const merah = bahan('#7a1420', 0.75);
    kotak(0.44, 0.07, 0.44, merah, 0, p.y - 0.02, 0, g);
    const sand = kotak(0.42, 0.42, 0.06, merah, 0, p.y + 0.3, 0.22, g); sand.rotation.x = -0.12;
    for (const dx of [-0.2, 0.2]) {
      silinder(0.01, p.y, krom, dx, p.y / 2, -0.19, g, 8);
      const b = silinder(0.01, p.y + 0.55, krom, dx, (p.y + 0.55) / 2, 0.21, g, 8); b.rotation.x = -0.06;
    }
  }
  function laptop(induk: THREE.Object3D, x: number, y: number, z: number, yaw: number) {
    const g = new THREE.Group(); g.position.set(x, y, z); g.rotation.y = yaw; induk.add(g);
    kotak(0.33, 0.018, 0.23, bahan('#2a2c30', 0.4, 0.4), 0, 0.009, 0, g);
    const layar = new THREE.Group(); layar.position.set(0, 0.018, -0.11); layar.rotation.x = -0.25; g.add(layar);
    kotak(0.33, 0.22, 0.012, bahan('#2a2c30', 0.4, 0.4), 0, 0.11, 0, layar);
    const m = new THREE.Mesh(new THREE.PlaneGeometry(0.3, 0.19), new THREE.MeshBasicMaterial({map: tex(teksturLayar())}));
    m.position.set(0, 0.11, 0.007); layar.add(m); sumber.push(m.geometry, m.material as THREE.Material);
  }

  return {
    interaktif, pintu, sandaran, sketsel, selimutLipat, selimutNaik,
    daftarHadir: {tex: texHadir, kanvas: hadir.kanvas, yTabel: hadir.yTabel},
    alat: {stetoskop, penggaris, spidol}, rintangan,
    buang: () => { for (const s of sumber) s.dispose(); },
  };
}

/** Posisi tiga panel sketsel: f = 0 terlipat di dekat dinding, f = 1 terbentang menutup sisi bed yang menghadap pintu. */
export function aturSketsel(panel: THREE.Group[], f: number) {
  panel.forEach((g, i) => {
    const lipat = {x: 1.75, z: -1.0 - i * 0.04, yaw: Math.PI / 2};
    const buka = {x: 0.75, z: -0.95 - i * 0.5, yaw: Math.PI / 2 + (i % 2 ? 0.25 : -0.25)};
    g.position.set(lipat.x + (buka.x - lipat.x) * f, 0, lipat.z + (buka.z - lipat.z) * f);
    g.rotation.y = lipat.yaw + (buka.yaw - lipat.yaw) * f;
  });
}
