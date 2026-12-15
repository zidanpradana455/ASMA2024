// Simulasi 3D first-person: stase OSCE pemeriksaan jantung.
// Ruang periksa, pasien di bed, wastafel, tirai. Pemeriksaan dada dan leher dilakukan dengan mengeklik permukaan tubuh.
import * as THREE from 'three';
import {
  AREA_KATUP, BIDANG, KASUS, NAMA_BATAS, PERTANYAAN_TEMUAN, PILIHAN_EDUKASI, URUTAN_KATUP,
  areaKatup, jarak, namaLokasi, palpasi, perkusi, puncakJvp, tinggiVertikal, tunjukVena,
  type AreaKatup, type Batas, type Kasus, type Titik,
} from './kasus';
import {nilai, rekamanBaru, type Rekaman, type Tahap} from './skor';
import {Suara} from './suara';
import {teksturDada, teksturLantai, teksturPoster} from './tekstur';

const MENIT = 15;
const DENGAR_DETIK = 2.5;
type Tampilan = 'ruang' | 'dada' | 'leher';
type Alat = 'palpasi' | 'perkusi' | 'stetoskop' | 'batas' | 'vena' | 'jvp';

const esc = (s: string) => s.replace(/[&<>"']/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'})[c]!);
const mmss = (d: number) => `${Math.floor(d / 60)}:${String(Math.floor(d % 60)).padStart(2, '0')}`;
const geraKurang = () => typeof matchMedia === 'function' && matchMedia('(prefers-reduced-motion: reduce)').matches;

export type OpsiSimulasi = {onKeluar?: () => void};

/** Memasang simulasi di dalam elemen. Mengembalikan fungsi pembersih. */
export function mulaiSimulasi(akar: HTMLElement, opsi: OpsiSimulasi = {}): () => void {
  akar.classList.add('s3');
  akar.innerHTML = `
    <div class="s3-kanvas"></div>
    <div class="s3-atas">
      <button class="s3-tombol s3-keluar" type="button">Keluar</button>
      <div class="s3-judul"><b>Pemeriksaan jantung</b><span class="s3-sub"></span></div>
      <button class="s3-tombol s3-ceklis-buka" type="button" hidden>Checklist</button>
      <div class="s3-waktu" hidden>15:00</div>
      <button class="s3-tombol utama s3-selesai" type="button" hidden>Selesai</button>
    </div>
    <aside class="s3-ceklis" hidden></aside>
    <div class="s3-gelembung" hidden></div>
    <div class="s3-label" hidden></div>
    <aside class="s3-panel" hidden></aside>
    <div class="s3-bawah">
      <div class="s3-info" hidden></div>
      <div class="s3-karotis" hidden><i></i><span>Denyut karotis</span></div>
      <div class="s3-alat" hidden></div>
    </div>
    <p class="s3-petunjuk" hidden></p>
    <div class="s3-toast" role="status" aria-live="polite"></div>
    <div class="s3-layar"></div>`;
  const $ = <T extends HTMLElement>(s: string) => akar.querySelector(s) as T;
  const ui = {
    kanvas: $<HTMLDivElement>('.s3-kanvas'), sub: $<HTMLSpanElement>('.s3-sub'), waktu: $<HTMLDivElement>('.s3-waktu'),
    selesai: $<HTMLButtonElement>('.s3-selesai'), keluar: $<HTMLButtonElement>('.s3-keluar'), ceklisBuka: $<HTMLButtonElement>('.s3-ceklis-buka'),
    ceklis: $<HTMLElement>('.s3-ceklis'), gelembung: $<HTMLDivElement>('.s3-gelembung'), label: $<HTMLDivElement>('.s3-label'),
    panel: $<HTMLElement>('.s3-panel'), info: $<HTMLDivElement>('.s3-info'), karotis: $<HTMLDivElement>('.s3-karotis'),
    alat: $<HTMLDivElement>('.s3-alat'), petunjuk: $<HTMLParagraphElement>('.s3-petunjuk'), toast: $<HTMLDivElement>('.s3-toast'), layar: $<HTMLDivElement>('.s3-layar'),
  };

  let sesi: {hentikan: () => void} | null = null;
  let pilihanKasus = KASUS[0].id, pilihanBelajar = true;

  const keluar = () => { if (opsi.onKeluar) opsi.onKeluar(); else menu(); };
  ui.keluar.addEventListener('click', keluar);
  ui.ceklisBuka.addEventListener('click', () => { ui.ceklis.hidden = !ui.ceklis.hidden; });

  function menu() {
    sesi?.hentikan(); sesi = null;
    for (const e of [ui.waktu, ui.selesai, ui.ceklisBuka, ui.ceklis, ui.panel, ui.info, ui.alat, ui.karotis, ui.gelembung, ui.petunjuk]) e.hidden = true;
    ui.sub.textContent = 'Simulasi 3D';
    ui.layar.innerHTML = `<div class="s3-kartu s3-mulai">
      <h1>Stase pemeriksaan jantung</h1>
      <p>Masuk ke ruang periksa sebagai dokter. Lakukan anamnesis singkat, cuci tangan, minta izin, lalu periksa jantung dan JVP pasien seperti di OSCE. Di akhir kamu mendapat nilai per item checklist.</p>
      <fieldset><legend>Kasus</legend>${KASUS.map(k => `<label class="s3-pilih"><input type="radio" name="kasus" value="${k.id}" ${k.id === pilihanKasus ? 'checked' : ''}><span><b>${esc(k.judul)}</b><small>${esc(k.pasien)}, ${k.usia} tahun</small></span></label>`).join('')}</fieldset>
      <fieldset><legend>Mode</legend>
        <label class="s3-pilih"><input type="radio" name="mode" value="belajar" ${pilihanBelajar ? 'checked' : ''}><span><b>Belajar</b><small>Garis bantu, penjelasan temuan, dan checklist berjalan</small></span></label>
        <label class="s3-pilih"><input type="radio" name="mode" value="ujian" ${pilihanBelajar ? '' : 'checked'}><span><b>Ujian</b><small>Tanpa bantuan, waktu ${MENIT} menit</small></span></label>
      </fieldset>
      <ul class="s3-cara"><li>Seret layar untuk melihat sekeliling. Di laptop, W A S D atau tombol panah untuk berjalan.</li><li>Klik pasien, wastafel, tirai, atau pengatur bed untuk berinteraksi.</li><li>Pakai headphone supaya bunyi jantung dan perkusi terdengar jelas.</li></ul>
      <button class="s3-tombol utama besar" type="button" data-mulai>Masuk ruang periksa</button>
      <p class="s3-kecil">Prototipe latihan. Gambaran stase sebelum praktik, bukan pengganti latihan dengan manekin, pasien simulasi, atau checklist resmi.</p>
    </div>`;
    ui.layar.hidden = false;
    ui.layar.querySelector<HTMLButtonElement>('[data-mulai]')!.addEventListener('click', () => {
      pilihanKasus = (ui.layar.querySelector<HTMLInputElement>('input[name=kasus]:checked')?.value) || KASUS[0].id;
      pilihanBelajar = ui.layar.querySelector<HTMLInputElement>('input[name=mode]:checked')?.value !== 'ujian';
      mainkan(KASUS.find(k => k.id === pilihanKasus) || KASUS[0], pilihanBelajar);
    });
  }

  function mainkan(kasus: Kasus, belajar: boolean) {
    sesi?.hentikan();
    ui.layar.innerHTML = ''; ui.layar.hidden = true;
    sesi = buatSesi(kasus, belajar);
  }

  // ---------------------------------------------------------------------------------------------
  function buatSesi(kasus: Kasus, belajar: boolean) {
    const rek: Rekaman = rekamanBaru();
    const suara = new Suara(kasus.nadi);
    suara.mulai();
    const pembersih: (() => void)[] = [];
    const on = <K extends keyof HTMLElementEventMap>(t: EventTarget, ev: K | string, fn: (e: any) => void, o?: AddEventListenerOptions) => {
      t.addEventListener(ev, fn, o); pembersih.push(() => t.removeEventListener(ev, fn, o));
    };

    ui.sub.textContent = `${kasus.pasien}, ${kasus.usia} th · ${belajar ? 'mode belajar' : 'mode ujian'}`;
    ui.waktu.hidden = false; ui.selesai.hidden = false;
    ui.ceklisBuka.hidden = !belajar; ui.ceklis.hidden = !belajar || innerWidth < 900;
    ui.petunjuk.hidden = false;
    ui.petunjuk.textContent = 'Seret untuk melihat · klik pasien untuk mulai';

    // ---------- keadaan ----------
    let sudut = 90, sudutTampil = 90; // sandaran bed (derajat)
    let tirai = false, tiraiTampil = 0;
    let baju = true, selimut = false, menoleh = false, toleh = 0;
    let tanganBersih = false, pernahSentuh = false;
    let tampilan: Tampilan = 'ruang';
    let alat: Alat = 'palpasi', batasAktif: Batas = 'kanan';
    let hangat = false, bell = false, karotis = false;
    let stet: {p: Titik; area?: AreaKatup; mulai: number; karotis: boolean; dikredit: boolean} | null = null;
    let salahVena = 0;
    let selesai = false;
    const mulaiWaktu = performance.now();
    let peringatan3 = false;
    const sudah = new Set<string>();

    const catat = (id: string) => { if (!rek.aksiPertama) rek.aksiPertama = id; sudah.add(id); };
    const tahap = (t: Tahap) => { if (!rek.tahap.includes(t)) rek.tahap.push(t); if (sudut > 45) rek.dadaSudutSalah = true; };

    // ---------- tampilan teks ----------
    let tToast = 0;
    const toast = (teks: string, jenis: 'info' | 'saran' | 'baik' = 'info') => {
      ui.toast.textContent = teks; ui.toast.className = `s3-toast tampil ${jenis}`;
      clearTimeout(tToast); tToast = window.setTimeout(() => { ui.toast.className = 's3-toast'; }, 3600);
    };
    const saran = (teks: string) => { if (belajar) toast(teks, 'saran'); };
    let tGelembung = 0;
    const bicara = (dokter: string | null, pasien: string | null) => {
      ui.gelembung.innerHTML = `${dokter ? `<p class="dokter"><b>Kamu</b>${esc(dokter)}</p>` : ''}${pasien ? `<p><b>${esc(kasus.pasien)}</b>${esc(pasien)}</p>` : ''}`;
      ui.gelembung.hidden = false;
      clearTimeout(tGelembung); tGelembung = window.setTimeout(() => { ui.gelembung.hidden = true; }, 6500);
    };
    const info = (html: string) => { ui.info.innerHTML = html; ui.info.hidden = !html; };

    // ---------- three.js ----------
    const renderer = new THREE.WebGLRenderer({antialias: true, powerPreference: 'high-performance'});
    renderer.setPixelRatio(Math.min(devicePixelRatio || 1, 2));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 1.05;
    renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    ui.kanvas.appendChild(renderer.domElement);
    const scene = new THREE.Scene();
    scene.background = new THREE.Color('#dfe7e1');
    const camera = new THREE.PerspectiveCamera(60, 1, 0.02, 30);
    camera.rotation.order = 'YXZ';

    const bahan = (warna: string, kasar = 0.8, logam = 0) => new THREE.MeshStandardMaterial({color: warna, roughness: kasar, metalness: logam});
    const kotak = (w: number, h: number, d: number, m: THREE.Material, x = 0, y = 0, z = 0, induk: THREE.Object3D = scene) => {
      const k = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), m); k.position.set(x, y, z); k.castShadow = k.receiveShadow = true; induk.add(k); return k;
    };
    const bola = (r: number, m: THREE.Material, x = 0, y = 0, z = 0, induk: THREE.Object3D = scene) => {
      const b = new THREE.Mesh(new THREE.SphereGeometry(r, 28, 20), m); b.position.set(x, y, z); b.castShadow = true; induk.add(b); return b;
    };
    const interaktif: THREE.Object3D[] = [];
    const tandai = (o: THREE.Object3D, aksi: string, nama: string) => { o.traverse(c => { c.userData.aksi = aksi; c.userData.nama = nama; }); interaktif.push(o); };

    // cahaya
    scene.add(new THREE.HemisphereLight('#ffffff', '#b7c4ba', 1.25));
    const matahari = new THREE.DirectionalLight('#fff3e0', 2.1);
    matahari.position.set(-1.2, 3.4, -2.6); matahari.target.position.set(-0.3, 0.8, 0.2);
    matahari.castShadow = true; matahari.shadow.mapSize.set(2048, 2048);
    Object.assign(matahari.shadow.camera, {left: -2.5, right: 2.5, top: 2.5, bottom: -2.5, near: 0.5, far: 9});
    matahari.shadow.bias = -0.0004; matahari.shadow.normalBias = 0.02;
    scene.add(matahari, matahari.target);
    const lampuPeriksa = new THREE.SpotLight('#ffffff', 7, 4, 0.55, 0.6, 1.4);
    lampuPeriksa.position.set(-0.3, 2.6, -1.1); lampuPeriksa.target.position.set(-0.45, 0.9, 0);
    scene.add(lampuPeriksa, lampuPeriksa.target);

    // ruangan
    const lantaiTex = new THREE.CanvasTexture(teksturLantai());
    lantaiTex.wrapS = lantaiTex.wrapT = THREE.RepeatWrapping; lantaiTex.repeat.set(5, 4.5); lantaiTex.colorSpace = THREE.SRGBColorSpace;
    const lantai = new THREE.Mesh(new THREE.PlaneGeometry(5.2, 4.6), new THREE.MeshStandardMaterial({map: lantaiTex, roughness: 0.55}));
    lantai.rotation.x = -Math.PI / 2; lantai.position.z = 0.1; lantai.receiveShadow = true; scene.add(lantai);
    const dinding = new THREE.Mesh(new THREE.BoxGeometry(5.2, 2.8, 4.6), new THREE.MeshStandardMaterial({color: '#f4f6f2', roughness: 0.95, side: THREE.BackSide}));
    dinding.position.set(0, 1.4, 0.1); dinding.receiveShadow = true; scene.add(dinding);
    const lis = bahan('#d3e3d8', 0.9);
    kotak(5.18, 0.9, 0.02, lis, 0, 0.45, -2.19); kotak(5.18, 0.9, 0.02, lis, 0, 0.45, 2.39);
    kotak(0.02, 0.9, 4.58, lis, -2.59, 0.45, 0.1); kotak(0.02, 0.9, 4.58, lis, 2.59, 0.45, 0.1);
    // jendela
    const langit = document.createElement('canvas'); langit.width = 8; langit.height = 64;
    { const g = langit.getContext('2d')!; const gr = g.createLinearGradient(0, 0, 0, 64); gr.addColorStop(0, '#9fc9e6'); gr.addColorStop(0.7, '#dcecf3'); gr.addColorStop(1, '#cfe3c9'); g.fillStyle = gr; g.fillRect(0, 0, 8, 64); }
    const langitTex = new THREE.CanvasTexture(langit); langitTex.colorSpace = THREE.SRGBColorSpace;
    const kaca = new THREE.Mesh(new THREE.PlaneGeometry(1.5, 1.05), new THREE.MeshBasicMaterial({map: langitTex}));
    kaca.position.set(-0.5, 1.65, -2.185); scene.add(kaca);
    const bingkai = bahan('#ffffff', 0.5);
    kotak(1.62, 0.06, 0.06, bingkai, -0.5, 2.2, -2.17); kotak(1.62, 0.06, 0.06, bingkai, -0.5, 1.1, -2.17);
    kotak(0.06, 1.12, 0.06, bingkai, -1.28, 1.65, -2.17); kotak(0.06, 1.12, 0.06, bingkai, 0.28, 1.65, -2.17); kotak(0.04, 1.1, 0.05, bingkai, -0.5, 1.65, -2.17);
    // pintu
    kotak(0.05, 2.05, 0.95, bahan('#b9cfc2', 0.7), 2.575, 1.025, 1.55);
    kotak(0.06, 0.03, 0.16, bahan('#8a948f', 0.3, 0.8), 2.53, 1.0, 1.2);
    // lampu plafon
    const panel = new THREE.Mesh(new THREE.PlaneGeometry(1.1, 0.5), new THREE.MeshBasicMaterial({color: '#ffffff'}));
    panel.rotation.x = Math.PI / 2; panel.position.set(-0.2, 2.79, 0.1); scene.add(panel);
    // lemari dan jam
    kotak(0.55, 0.9, 0.45, bahan('#e6ece8', 0.7), -1.95, 0.45, -1.6);
    kotak(0.5, 0.02, 0.4, bahan('#cfdcd4', 0.6), -1.95, 0.91, -1.6);
    const jam = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.16, 0.03, 40), bahan('#ffffff', 0.4));
    jam.rotation.x = Math.PI / 2; jam.position.set(1.1, 2.15, -2.17); scene.add(jam);
    kotak(0.01, 0.1, 0.01, bahan('#17211C'), 1.1, 2.18, -2.15); kotak(0.07, 0.01, 0.01, bahan('#17211C'), 1.13, 2.15, -2.15);

    // wastafel dengan poster cuci tangan
    const wastafel = new THREE.Group(); scene.add(wastafel);
    kotak(0.66, 0.84, 0.46, bahan('#e9eeeb', 0.6), -1.45, 0.42, 2.15, wastafel);
    kotak(0.5, 0.07, 0.36, bahan('#ffffff', 0.25), -1.45, 0.875, 2.13, wastafel);
    kotak(0.4, 0.02, 0.26, bahan('#dfe7ea', 0.2), -1.45, 0.905, 2.12, wastafel);
    kotak(0.03, 0.2, 0.03, bahan('#c6ccd0', 0.2, 0.9), -1.45, 1.0, 2.3, wastafel);
    kotak(0.03, 0.03, 0.12, bahan('#c6ccd0', 0.2, 0.9), -1.45, 1.09, 2.25, wastafel);
    kotak(0.07, 0.14, 0.07, bahan('#7fb69a', 0.4), -1.22, 0.98, 2.26, wastafel);
    const posterTex = new THREE.CanvasTexture(teksturPoster()); posterTex.colorSpace = THREE.SRGBColorSpace;
    const poster = new THREE.Mesh(new THREE.PlaneGeometry(0.46, 0.63), new THREE.MeshStandardMaterial({map: posterTex, roughness: 0.8}));
    poster.position.set(-1.45, 1.55, 2.385); poster.rotation.y = Math.PI; wastafel.add(poster);
    tandai(wastafel, 'wastafel', 'Wastafel: cuci tangan');

    // troli alat
    kotak(0.5, 0.02, 0.36, bahan('#cfd8d3', 0.3, 0.6), 1.1, 0.8, 1.2);
    for (const [x, z] of [[0.88, 1.05], [1.32, 1.05], [0.88, 1.35], [1.32, 1.35]]) kotak(0.02, 0.8, 0.02, bahan('#aab3ae', 0.3, 0.7), x, 0.4, z);
    const selangStet = new THREE.Mesh(new THREE.TorusGeometry(0.09, 0.008, 8, 40), bahan('#21302a', 0.6));
    selangStet.rotation.x = Math.PI / 2; selangStet.position.set(1.05, 0.82, 1.2); scene.add(selangStet);

    // tirai
    const tiraiGeo = new THREE.PlaneGeometry(2.9, 2.05, 60, 1);
    { const p = tiraiGeo.attributes.position; for (let i = 0; i < p.count; i++) p.setZ(i, Math.sin(p.getX(i) * 22) * 0.04); tiraiGeo.computeVertexNormals(); }
    const tiraiMesh = new THREE.Mesh(tiraiGeo, new THREE.MeshStandardMaterial({color: '#a7cbb8', roughness: 0.95, side: THREE.DoubleSide}));
    tiraiMesh.rotation.y = Math.PI / 2; tiraiMesh.castShadow = true;
    const tiraiGrup = new THREE.Group(); tiraiGrup.add(tiraiMesh); tiraiGrup.position.set(1.55, 1.3, -1.05); scene.add(tiraiGrup);
    tiraiMesh.position.z = 1.45; // pusat relatif terhadap rel
    kotak(0.03, 0.03, 3.1, bahan('#c6ccd0', 0.3, 0.8), 1.55, 2.36, 0.4);
    tandai(tiraiGrup, 'tirai', 'Tirai');

    // bed
    const bed = new THREE.Group(); scene.add(bed);
    const putih = bahan('#eef1ef', 0.45), kasur = bahan('#8fb9a3', 0.85), besi = bahan('#b3bcb7', 0.3, 0.7);
    kotak(2.02, 0.1, 0.9, putih, -0.04, 0.52, 0, bed);
    for (const [x, z] of [[-0.98, -0.38], [0.9, -0.38], [-0.98, 0.38], [0.9, 0.38]]) {
      kotak(0.05, 0.5, 0.05, besi, x, 0.25, z, bed); bola(0.035, bahan('#2c3430'), x, 0.035, z, bed);
    }
    kotak(1.0, 0.12, 0.88, kasur, 0.46, 0.63, 0, bed);
    kotak(0.04, 0.32, 0.86, putih, 0.98, 0.72, 0, bed);
    const sandaran = new THREE.Group(); sandaran.position.set(-0.04, 0.63, 0); bed.add(sandaran);
    kotak(1.0, 0.12, 0.88, kasur, -0.5, 0, 0, sandaran);
    kotak(0.04, 0.36, 0.86, putih, -1.02, 0.08, 0, sandaran);
    const bantal = kotak(0.3, 0.08, 0.52, bahan('#ffffff', 0.9), -0.84, 0.095, 0, sandaran);
    bantal.scale.set(1, 1, 1);
    const pengatur = new THREE.Group(); scene.add(pengatur);
    kotak(0.14, 0.2, 0.04, bahan('#2f3b35', 0.4), 0.32, 0.8, 0.5, pengatur);
    bola(0.02, bahan('#3fae78', 0.3), 0.32, 0.84, 0.525, pengatur); bola(0.02, bahan('#e0e6e2', 0.3), 0.32, 0.77, 0.525, pengatur);
    kotak(0.9, 0.03, 0.03, besi, 0.35, 0.86, 0.47, bed);
    tandai(pengatur, 'bed', 'Pengatur sandaran bed');

    // ---------- pasien ----------
    const Y0 = 0.06; // permukaan sandaran (lokal)
    const XN = -0.56; // incisura jugularis (lokal x)
    const TORSO = {cy: Y0 + 0.105, a: 0.19, b: 0.105};
    const LEHER = {cy: Y0 + 0.1, r: 0.058};
    const kulitBahan = bahan('#b47a55', 0.7);
    const bajuBahan = bahan('#3f6e96', 0.9);
    const pasien = new THREE.Group(); sandaran.add(pasien);
    const badan = new THREE.Mesh(new THREE.CylinderGeometry(1, 1, 1, 48), kulitBahan);
    badan.rotation.z = Math.PI / 2; badan.scale.set(TORSO.b, 0.58, TORSO.a); badan.position.set(-0.29, TORSO.cy, 0); badan.castShadow = true; pasien.add(badan);
    for (const s of [-1, 1]) { const b = bola(1, kulitBahan, -0.535, TORSO.cy, s * 0.16, pasien); b.scale.set(0.07, 0.085, 0.08); }
    const leher = new THREE.Mesh(new THREE.CylinderGeometry(LEHER.r - 0.003, LEHER.r - 0.003, 0.17, 32), kulitBahan);
    leher.rotation.z = Math.PI / 2; leher.position.set(XN - 0.075, LEHER.cy, 0); pasien.add(leher);
    // kepala
    const kepala = new THREE.Group(); kepala.position.set(XN - 0.235, Y0 + 0.11, 0); pasien.add(kepala);
    const tengkorak = bola(0.105, kulitBahan, 0, 0, 0, kepala); tengkorak.scale.set(1.1, 1, 0.92);
    const rambut = bola(0.108, bahan('#1f1a17', 0.95), -0.018, -0.014, 0, kepala); rambut.scale.set(1.1, 0.98, 0.95);
    const gelap = bahan('#2a1d16', 0.6);
    for (const s of [-1, 1]) {
      const m = kotak(0.004, 0.002, 0.018, gelap, 0.012, 0.099, s * 0.034, kepala); m.castShadow = false; // mata (terpejam santai)
      kotak(0.005, 0.003, 0.024, bahan('#241812', 0.9), -0.008, 0.1, s * 0.035, kepala); // alis
      const t = bola(1, kulitBahan, 0.01, 0.0, s * 0.098, kepala); t.scale.set(0.03, 0.022, 0.012); // telinga
    }
    const hidung = new THREE.Mesh(new THREE.ConeGeometry(0.014, 0.03, 12), kulitBahan); hidung.position.set(0.038, 0.112, 0); kepala.add(hidung);
    kotak(0.006, 0.004, 0.034, bahan('#7a3f33', 0.6), 0.072, 0.093, 0, kepala);
    // lengan
    for (const s of [-1, 1]) {
      const l = new THREE.Mesh(new THREE.CapsuleGeometry(0.04, 0.5, 8, 16), kulitBahan);
      l.rotation.z = Math.PI / 2; l.position.set(-0.24, Y0 + 0.05, s * 0.255); l.castShadow = true; pasien.add(l);
    }
    // baju
    const bajuGrup = new THREE.Group(); pasien.add(bajuGrup);
    const bajuBadan = new THREE.Mesh(new THREE.CylinderGeometry(1, 1, 1, 48), bajuBahan);
    bajuBadan.rotation.z = Math.PI / 2; bajuBadan.scale.set(TORSO.b + 0.012, 0.6, TORSO.a + 0.012); bajuBadan.position.set(-0.285, TORSO.cy, 0); bajuBadan.castShadow = true; bajuGrup.add(bajuBadan);
    for (const s of [-1, 1]) {
      const b = bola(1, bajuBahan, -0.535, TORSO.cy, s * 0.16, bajuGrup); b.scale.set(0.08, 0.095, 0.09);
      const lengan = new THREE.Mesh(new THREE.CylinderGeometry(0.052, 0.052, 0.17, 20), bajuBahan);
      lengan.rotation.z = Math.PI / 2; lengan.position.set(-0.45, Y0 + 0.05, s * 0.255); bajuGrup.add(lengan);
    }
    kotak(0.56, 0.004, 0.012, bahan('#f2f2ee', 0.6), -0.3, TORSO.cy + TORSO.b + 0.013, 0, bajuGrup);
    // tubuh bawah (tidak ikut sandaran)
    const celana = bahan('#3b4048', 0.9);
    const panggul = bola(1, celana, 0.02, 0.73, 0, bed); panggul.scale.set(0.14, 0.1, 0.2);
    for (const s of [-1, 1]) {
      const k = new THREE.Mesh(new THREE.CapsuleGeometry(0.068, 0.72, 8, 16), celana);
      k.rotation.z = Math.PI / 2; k.position.set(0.45, 0.76, s * 0.1); k.castShadow = true; bed.add(k);
      kotak(0.06, 0.1, 0.08, kulitBahan, 0.88, 0.8, s * 0.1, bed);
    }
    const selimutBahan = bahan('#cfe0ea', 0.95);
    const selimutLipat = kotak(0.22, 0.07, 0.94, selimutBahan, 0.84, 0.86, 0, bed);
    const selimutNaik = kotak(0.98, 0.05, 0.96, selimutBahan, 0.47, 0.85, 0, bed);
    selimutNaik.visible = false;
    tandai(pasien, 'pasien', kasus.pasien); tandai(panggul, 'pasien', kasus.pasien);

    // ---------- permukaan dada dan leher (bisa diklik) ----------
    const tekstur = teksturDada();
    const texKulit = new THREE.CanvasTexture(tekstur.kulit), texBantu = new THREE.CanvasTexture(tekstur.bantu);
    for (const t of [texKulit, texBantu]) { t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; }
    const alpha = (() => {
      const c = tekstur.kulit; const d = c.getContext('2d')!.getImageData(0, 0, c.width, c.height);
      return (u: number, v: number) => d.data[(Math.floor((1 - v) * (c.height - 1)) * c.width + Math.floor(u * (c.width - 1))) * 4 + 3] > 40;
    })();
    const NX = 72, NY = 88;
    const lebarCm = BIDANG.xMax - BIDANG.xMin, tinggiCm = BIDANG.yMax - BIDANG.yMin;
    const posisiLokal = (x: number, y: number, angkat = 0.0025) => {
      const Z = -x / 100;
      const dada = TORSO.cy + (TORSO.b + angkat) * Math.sqrt(Math.max(0, 1 - (Z / (TORSO.a + angkat)) ** 2));
      const rl = LEHER.r + angkat;
      const lh = LEHER.cy + rl * Math.sqrt(Math.max(0, 1 - (Math.min(Math.abs(Z), rl) / rl) ** 2));
      const t = Math.min(1, Math.max(0, (y + 2) / 4)); const s = t * t * (3 - 2 * t);
      return new THREE.Vector3(XN + y / 100, lh + (dada - lh) * s, Z);
    };
    const dadaGeo = new THREE.BufferGeometry();
    const pos = new Float32Array((NX + 1) * (NY + 1) * 3), uv = new Float32Array((NX + 1) * (NY + 1) * 2);
    const dasarY = new Float32Array((NX + 1) * (NY + 1));
    const cmVert: Titik[] = [];
    for (let j = 0; j <= NY; j++) for (let i = 0; i <= NX; i++) {
      const n = j * (NX + 1) + i;
      const x = BIDANG.xMin + (i / NX) * lebarCm, y = BIDANG.yMin + (j / NY) * tinggiCm;
      const v = posisiLokal(x, y);
      pos.set([v.x, v.y, v.z], n * 3); dasarY[n] = v.y; cmVert.push({x, y});
      uv.set([i / NX, 1 - j / NY], n * 2);
    }
    const idx: number[] = [];
    for (let j = 0; j < NY; j++) for (let i = 0; i < NX; i++) {
      const a = j * (NX + 1) + i, b = a + 1, c = a + NX + 1, d = c + 1;
      idx.push(a, c, b, b, c, d);
    }
    dadaGeo.setIndex(idx); dadaGeo.setAttribute('position', new THREE.BufferAttribute(pos, 3)); dadaGeo.setAttribute('uv', new THREE.BufferAttribute(uv, 2));
    dadaGeo.computeVertexNormals();
    const dadaBahan = new THREE.MeshStandardMaterial({map: belajar ? texBantu : texKulit, roughness: 0.62, alphaTest: 0.5, transparent: false, side: THREE.DoubleSide});
    const dada = new THREE.Mesh(dadaGeo, dadaBahan); dada.castShadow = false; dada.receiveShadow = true; pasien.add(dada);
    tandai(dada, 'pasien', kasus.pasien);
    // vertex yang bergerak: ictus cordis, vena leher, napas
    const vIctus: [number, number][] = [], vJvp: number[] = [], vVje: [number, number][] = [];
    cmVert.forEach((p, n) => {
      const d = jarak(p, kasus.ictus); if (d < 2.6) vIctus.push([n, Math.cos((d / 2.6) * Math.PI / 2) ** 2]);
      if (p.x < -1.9 && p.x > -3.9 && p.y < 0.3 && p.y > -12.5) vJvp.push(n);
      const t = (p.y + 12) / 11.2; const xg = -4.7 + 0.6 * t;
      if (t >= 0 && t <= 1 && Math.abs(p.x - xg) < 0.7) vVje.push([n, Math.cos((Math.abs(p.x - xg) / 0.7) * Math.PI / 2)]);
    });

    // penanda klik
    const penanda: THREE.Object3D[] = [];
    const cincinGeo = new THREE.RingGeometry(0.0045, 0.0075, 24), titikGeo = new THREE.CircleGeometry(0.005, 20);
    const pasang = (p: Titik, warna: string, cincin = false, simpan = true) => {
      const m = new THREE.Mesh(cincin ? cincinGeo : titikGeo, new THREE.MeshBasicMaterial({color: warna, side: THREE.DoubleSide, depthTest: true}));
      const v = posisiLokal(p.x, p.y, 0.006);
      m.position.copy(v); m.lookAt(posisiLokal(p.x, p.y, 0.05)); // menghadap keluar permukaan
      pasien.add(m);
      if (simpan) { penanda.push(m); if (penanda.length > 60) { const o = penanda.shift()!; pasien.remove(o); } }
      return m;
    };
    const tandaBatas = new Map<Batas, THREE.Object3D>();
    const kepalaStet = new THREE.Group();
    { const d = new THREE.Mesh(new THREE.CylinderGeometry(0.016, 0.016, 0.01, 28), bahan('#c9cfd2', 0.2, 0.9)); d.position.y = 0.005; kepalaStet.add(d);
      const t = new THREE.Mesh(new THREE.CylinderGeometry(0.005, 0.005, 0.04, 10), bahan('#c9cfd2', 0.2, 0.9)); t.position.y = 0.03; kepalaStet.add(t); }
    kepalaStet.visible = false; pasien.add(kepalaStet);

    // ---------- kamera dan gerak ----------
    const kaki = {x: 1.15, z: 1.75}; // posisi awal: dekat pintu
    const fp = {pos: new THREE.Vector3(kaki.x, 1.6, kaki.z), yaw: 0, pitch: -0.18};
    const arahKe = (p: THREE.Vector3, dari: THREE.Vector3) => { const d = p.clone().sub(dari); return {yaw: Math.atan2(-d.x, -d.z), pitch: Math.atan2(d.y, Math.hypot(d.x, d.z))}; };
    Object.assign(fp, arahKe(new THREE.Vector3(-0.3, 0.9, 0), fp.pos));
    let orbit: {lokal: THREE.Vector3; jarak: number; azim: number; elev: number; azim0: number; elev0: number} | null = null;
    let tween: {dari: THREE.Vector3; ke: THREE.Vector3; qDari: THREE.Quaternion; qKe: THREE.Quaternion; t0: number; lama: number; selesai?: () => void} | null = null;
    const keDunia = (v: THREE.Vector3) => { pasien.updateWorldMatrix(true, false); return pasien.localToWorld(v.clone()); };
    const qLihat = (dari: THREE.Vector3, ke: THREE.Vector3) => new THREE.Quaternion().setFromRotationMatrix(new THREE.Matrix4().lookAt(dari, ke, new THREE.Vector3(0, 1, 0))); // konvensi kamera: -z menghadap target
    const mulaiTween = (ke: THREE.Vector3, qKe: THREE.Quaternion, selesai?: () => void) => {
      tween = {dari: camera.position.clone(), ke, qDari: camera.quaternion.clone(), qKe, t0: performance.now(), lama: geraKurang() ? 1 : 700, selesai};
    };
    const posisiOrbit = () => {
      if (!orbit) return null;
      const target = keDunia(orbit.lokal);
      const p = new THREE.Vector3().setFromSphericalCoords(orbit.jarak, Math.PI / 2 - orbit.elev, orbit.azim).add(target);
      return {p, target};
    };
    const PANDANG: Record<string, {target: Titik; angkat: number; arah: () => THREE.Vector3; jarak: number}> = {
      dada: {target: {x: 2, y: 19}, angkat: 0, arah: () => new THREE.Vector3(0.05, 1, 0.5), jarak: 0.55},
      depan: {target: {x: 0, y: 12}, angkat: 0, arah: () => new THREE.Vector3(1, 0.55, 0.12), jarak: 0.75},
      tangensial: {target: {x: 4, y: 17}, angkat: 0.01, arah: () => new THREE.Vector3(0.05, 0.1, 1), jarak: 0.5},
      leher: {target: {x: -2.5, y: -2}, angkat: 0, arah: () => new THREE.Vector3(0.45, 1, 0.75), jarak: 0.36},
    };
    const pandang = (nama: keyof typeof PANDANG, selesaiFn?: () => void) => {
      const p = PANDANG[nama];
      const lokal = posisiLokal(p.target.x, p.target.y, p.angkat);
      // arah ditentukan di ruang lokal pasien, lalu diubah ke dunia
      const ujung = keDunia(lokal.clone().add(p.arah().normalize().multiplyScalar(p.jarak)));
      const target = keDunia(lokal);
      const off = ujung.clone().sub(target);
      const sph = new THREE.Spherical().setFromVector3(off);
      orbit = {lokal, jarak: p.jarak, azim: sph.theta, elev: Math.PI / 2 - sph.phi, azim0: sph.theta, elev0: Math.PI / 2 - sph.phi};
      mulaiTween(ujung, qLihat(ujung, target), selesaiFn);
    };

    const tombolTekan = new Set<string>();
    on(window, 'keydown', (e: KeyboardEvent) => {
      if ((e.target as HTMLElement)?.closest('input,select,textarea')) return;
      tombolTekan.add(e.key.toLowerCase());
      if (e.key === 'Escape') { if (!ui.panel.hidden) tutupPanel(); else if (tampilan !== 'ruang') keRuang(); }
    });
    on(window, 'keyup', (e: KeyboardEvent) => tombolTekan.delete(e.key.toLowerCase()));
    on(window, 'blur', () => tombolTekan.clear());

    // seret = lihat sekeliling; klik tanpa seret = interaksi
    const kanvasEl = renderer.domElement;
    let seret: {x: number; y: number; jauh: number; id: number} | null = null;
    const jari = new Map<number, {x: number; y: number}>();
    let cubit = 0;
    on(kanvasEl, 'pointerdown', (e: PointerEvent) => {
      jari.set(e.pointerId, {x: e.clientX, y: e.clientY});
      if (jari.size === 2) { const [a, b] = [...jari.values()]; cubit = Math.hypot(a.x - b.x, a.y - b.y); seret = null; return; }
      seret = {x: e.clientX, y: e.clientY, jauh: 0, id: e.pointerId};
      kanvasEl.setPointerCapture(e.pointerId);
    });
    on(kanvasEl, 'pointermove', (e: PointerEvent) => {
      if (jari.has(e.pointerId)) jari.set(e.pointerId, {x: e.clientX, y: e.clientY});
      if (jari.size === 2 && orbit) {
        const [a, b] = [...jari.values()]; const d = Math.hypot(a.x - b.x, a.y - b.y);
        if (cubit) orbit.jarak = Math.min(0.9, Math.max(0.16, orbit.jarak * (cubit / d))); cubit = d; return;
      }
      if (!seret || seret.id !== e.pointerId) { arahkan(e); return; }
      const dx = e.clientX - seret.x, dy = e.clientY - seret.y;
      seret.jauh += Math.abs(dx) + Math.abs(dy); seret.x = e.clientX; seret.y = e.clientY;
      if (seret.jauh < 6) return;
      ui.label.hidden = true;
      const k = e.pointerType === 'touch' ? 0.006 : 0.0045;
      if (orbit && tampilan !== 'ruang') {
        orbit.azim = Math.min(orbit.azim0 + 0.9, Math.max(orbit.azim0 - 0.9, orbit.azim - dx * k));
        orbit.elev = Math.min(1.45, Math.max(Math.max(0.05, orbit.elev0 - 0.6), orbit.elev + dy * k));
      } else if (!tween) {
        fp.yaw -= dx * k; fp.pitch = Math.min(1.2, Math.max(-1.25, fp.pitch - dy * k));
      }
    });
    const lepas = (e: PointerEvent) => {
      jari.delete(e.pointerId); if (jari.size < 2) cubit = 0;
      if (seret && seret.id === e.pointerId && seret.jauh < 6) klik(e);
      if (seret?.id === e.pointerId) seret = null;
    };
    on(kanvasEl, 'pointerup', lepas); on(kanvasEl, 'pointercancel', (e: PointerEvent) => { jari.delete(e.pointerId); seret = null; });
    on(kanvasEl, 'wheel', (e: WheelEvent) => { if (orbit && tampilan !== 'ruang') { e.preventDefault(); orbit.jarak = Math.min(0.9, Math.max(0.16, orbit.jarak * (1 + Math.sign(e.deltaY) * 0.1))); } }, {passive: false});
    on(kanvasEl, 'pointerleave', () => { ui.label.hidden = true; });

    const raycaster = new THREE.Raycaster();
    const ndc = new THREE.Vector2();
    const sinar = (e: PointerEvent) => {
      const r = kanvasEl.getBoundingClientRect();
      ndc.set(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1);
      raycaster.setFromCamera(ndc, camera);
    };
    const kenaDada = (e: PointerEvent): Titik | null => {
      sinar(e);
      const h = raycaster.intersectObject(dada, false)[0];
      if (!h?.uv || !alpha(h.uv.x, h.uv.y)) return null;
      return {x: BIDANG.xMin + h.uv.x * lebarCm, y: BIDANG.yMin + (1 - h.uv.y) * tinggiCm};
    };
    const kenaBenda = (e: PointerEvent) => {
      sinar(e);
      const h = raycaster.intersectObjects(interaktif, true).find(x => x.object.visible && x.object.userData.aksi && (x.object !== dada || (x.uv && alpha(x.uv.x, x.uv.y))));
      return h ? {aksi: h.object.userData.aksi as string, nama: h.object.userData.nama as string, jarak: h.distance} : null;
    };
    function arahkan(e: PointerEvent) {
      if (e.pointerType === 'touch' || tween) return;
      if (tampilan === 'ruang') {
        const b = kenaBenda(e);
        if (b) { ui.label.textContent = b.nama; ui.label.style.transform = `translate(${e.clientX + 14}px, ${e.clientY + 12}px)`; ui.label.hidden = false; kanvasEl.style.cursor = 'pointer'; }
        else { ui.label.hidden = true; kanvasEl.style.cursor = ''; }
      } else {
        const p = kenaDada(e);
        kanvasEl.style.cursor = p ? 'crosshair' : '';
        if (p && belajar) { ui.label.textContent = namaLokasi(p); ui.label.style.transform = `translate(${e.clientX + 14}px, ${e.clientY + 12}px)`; ui.label.hidden = false; }
        else ui.label.hidden = true;
      }
    }

    function klik(e: PointerEvent) {
      if (selesai) return;
      if (tampilan === 'ruang') {
        const b = kenaBenda(e);
        if (!b) { tutupPanel(); return; }
        if (b.aksi === 'pasien') { jalanKe('pasien'); bukaPanelPasien(); }
        else if (b.aksi === 'wastafel') { jalanKe('wastafel'); cuciTangan(); }
        else if (b.aksi === 'tirai') aturTirai(!tirai);
        else if (b.aksi === 'bed') { jalanKe('pasien'); bukaPanelBed(); }
        return;
      }
      const p = kenaDada(e);
      if (p) periksa(p);
    }

    // sisi kanan pasien, sedikit ke arah kaki dari dada (mengikuti sudut sandaran)
    const TEMPAT = {
      pasien: {pos: () => { const d = keDunia(posisiLokal(2, 10)); return new THREE.Vector3(Math.max(-0.75, d.x + 0.2), 1.6, 1.0); }, lihat: () => keDunia(posisiLokal(2, 8))},
      wastafel: {pos: () => new THREE.Vector3(-1.45, 1.6, 1.5), lihat: () => new THREE.Vector3(-1.45, 0.95, 2.2)},
    };
    function jalanKe(t: keyof typeof TEMPAT) {
      const {lihat} = TEMPAT[t], p = TEMPAT[t].pos();
      if (p.distanceTo(fp.pos) < 0.05) return;
      fp.pos.copy(p); Object.assign(fp, arahKe(lihat(), p));
      const q = new THREE.Quaternion().setFromEuler(new THREE.Euler(fp.pitch, fp.yaw, 0, 'YXZ'));
      mulaiTween(p.clone(), q);
    }

    // ---------- tindakan ----------
    function sentuh() {
      if (!tanganBersih && !rek.sentuhTanpaCuci) { rek.sentuhTanpaCuci = true; saran('Kamu menyentuh pasien sebelum mencuci tangan. Cuci tangan dulu di wastafel.'); }
      if (!rek.izin && !rek.sentuhTanpaIzin) { rek.sentuhTanpaIzin = true; saran('Jelaskan pemeriksaan dan minta izin sebelum menyentuh pasien.'); }
      pernahSentuh = true; rek.cuciSetelah = false;
    }

    let mencuci = false;
    function cuciTangan() {
      if (mencuci) return;
      catat('cuci'); mencuci = true; tutupPanel();
      const langkah = ['Telapak dengan telapak', 'Punggung tangan', 'Sela-sela jari', 'Punggung jari', 'Ibu jari diputar', 'Ujung jari di telapak'];
      suara.gesek(3.2, true);
      ui.layar.hidden = false;
      ui.layar.innerHTML = `<div class="s3-kartu s3-cuci"><h2>Cuci tangan 6 langkah</h2><ol>${langkah.map(l => `<li>${l}</li>`).join('')}</ol><div class="s3-bar"><i></i></div></div>`;
      const items = [...ui.layar.querySelectorAll('li')];
      const bar = ui.layar.querySelector<HTMLElement>('.s3-bar i')!;
      const lama = geraKurang() ? 1200 : 3000, t0 = performance.now();
      const jalan = () => {
        const f = Math.min(1, (performance.now() - t0) / lama);
        bar.style.width = `${f * 100}%`;
        items.forEach((li, i) => li.classList.toggle('aktif', i <= Math.floor(f * 6)));
        if (f < 1 && !selesai) { requestAnimationFrame(jalan); return; }
        ui.layar.hidden = true; ui.layar.innerHTML = ''; mencuci = false;
        if (selesai) return;
        if (!pernahSentuh) rek.cuciSebelum = true; else rek.cuciSetelah = true;
        tanganBersih = true;
        toast('Tangan sudah bersih.', 'baik');
      };
      requestAnimationFrame(jalan);
    }

    function aturTirai(tutup: boolean) {
      catat('tirai'); tirai = tutup;
      toast(tutup ? 'Tirai ditutup. Privasi pasien terjaga.' : 'Tirai dibuka.');
      if (!ui.panel.hidden && ui.panel.dataset.jenis === 'pasien') bukaPanelPasien();
    }

    function aturSudut(s: number) {
      catat('bed'); sudut = s;
      const teks: Record<number, string> = {0: 'Pasien berbaring telentang.', 30: 'Sandaran bed dinaikkan 30°.', 45: 'Sandaran bed 45° (semierect).', 90: 'Pasien duduk tegak.'};
      toast(teks[s] || `Sandaran ${s}°`);
      if (tampilan === 'leher') setTimeout(() => {
        if (tampilan !== 'leher') return;
        pandang('leher');
        if (belajar) info(`<b>Leher kanan</b> ${esc(puncakJvp(kasus, sudut).teks)}`);
      }, geraKurang() ? 0 : 900);
      if (tampilan === 'ruang' && fp.pos.distanceTo(TEMPAT.pasien.pos()) < 1.2) setTimeout(() => { if (tampilan === 'ruang' && !selesai) jalanKe('pasien'); }, geraKurang() ? 0 : 900);
      if (tampilan === 'dada' && s > 45) { saran('Untuk inspeksi sampai auskultasi, baringkan pasien (0–30°).'); }
      if (!ui.panel.hidden) ui.panel.dataset.jenis === 'bed' ? bukaPanelBed() : bukaPanelPasien();
      if (tampilan !== 'ruang') susunAlat();
    }

    const AKSI: {grup: string; id: string; teks: () => string; jalan: () => void}[] = [
      {grup: 'Komunikasi', id: 'salam', teks: () => 'Beri salam dan perkenalkan diri', jalan: () => { rek.salam = true; bicara('Selamat pagi, Pak. Saya dokter muda yang akan memeriksa Bapak hari ini.', kasus.dialog.salam); }},
      {grup: 'Komunikasi', id: 'identitas', teks: () => 'Tanyakan identitas', jalan: () => { rek.identitas = true; bicara('Boleh saya tahu nama lengkap dan usia Bapak?', kasus.dialog.identitas); }},
      {grup: 'Anamnesis', id: 'keluhan', teks: () => 'Tanyakan keluhan (pertanyaan terbuka)', jalan: () => { bicara('Apa yang Bapak rasakan sehingga datang hari ini?', kasus.dialog.keluhan); }},
      {grup: 'Anamnesis', id: 'oldcarts', teks: () => 'Gali keluhan (OLDCARTS)', jalan: () => { bicara('Sejak kapan, berapa lama, kapan muncul, apa yang memperberat dan memperingan, seberapa berat?', kasus.dialog.oldcarts); }},
      {grup: 'Anamnesis', id: 'riwayat', teks: () => 'Riwayat dahulu, keluarga, gaya hidup', jalan: () => { bicara('Apakah Bapak punya darah tinggi, kencing manis, atau sakit jantung? Di keluarga? Merokok?', kasus.dialog.riwayat); }},
      {grup: 'Anamnesis', id: 'resume', teks: () => 'Buat resume, tanyakan koreksi', jalan: () => { bicara('Jadi yang Bapak alami… Apakah ada yang ingin dikoreksi atau ditambahkan?', kasus.dialog.resume); }},
      {grup: 'Persiapan', id: 'izin', teks: () => 'Jelaskan pemeriksaan dan minta izin', jalan: () => { rek.izin = true; bicara('Saya akan memeriksa jantung Bapak: melihat, meraba, mengetuk, dan mendengarkan dada, lalu melihat pembuluh vena di leher. Boleh, Pak?', '“Iya Dok, silakan.”'); }},
      {grup: 'Persiapan', id: 'baju', teks: () => baju ? 'Minta pasien membuka baju' : 'Persilakan berpakaian kembali', jalan: () => {
        if (baju) {
          if (!tirai) { rek.bukaTanpaTirai = true; saran('Tutup tirai dulu sebelum pasien membuka baju.'); }
          baju = false; rek.bukaBaju = true; rek.berpakaian = false;
          bicara('Mohon maaf, Pak, bajunya dibuka dulu ya.', '“Baik, Dok.”');
        } else { baju = true; rek.berpakaian = true; bicara('Pemeriksaan sudah selesai, silakan berpakaian kembali, Pak.', '“Terima kasih, Dok.”'); }
      }},
      {grup: 'Persiapan', id: 'selimut', teks: () => selimut ? 'Lipat selimut' : 'Tutup tubuh bawah dengan selimut', jalan: () => { selimut = !selimut; if (selimut) rek.selimut = true; bicara(null, selimut ? '“Terima kasih, Dok.”' : null); }},
      {grup: 'Persiapan', id: 'menoleh', teks: () => menoleh ? 'Minta pasien menghadap lurus' : 'Minta pasien menoleh ke kiri', jalan: () => { menoleh = !menoleh; bicara(menoleh ? 'Pak, kepalanya menoleh sedikit ke kiri, ya.' : 'Kepalanya lurus lagi, Pak.', '“Begini, Dok?”'); }},
      {grup: 'Periksa', id: 'dada', teks: () => 'Periksa dada', jalan: () => masukDada()},
      {grup: 'Periksa', id: 'leher', teks: () => 'Periksa JVP di leher', jalan: () => masukLeher()},
      {grup: 'Periksa', id: 'sandaran', teks: () => `Atur sandaran bed (sekarang ${sudut}°)`, jalan: () => bukaPanelBed()},
      {grup: 'Penutup', id: 'hasil', teks: () => 'Sampaikan hasil pemeriksaan', jalan: () => formTemuan()},
      {grup: 'Penutup', id: 'edukasi', teks: () => 'Beri edukasi', jalan: () => formEdukasi()},
    ];
    const ANAMNESIS = ['keluhan', 'oldcarts', 'riwayat', 'resume'];

    function tutupPanel() { ui.panel.hidden = true; ui.panel.innerHTML = ''; delete ui.panel.dataset.jenis; }
    function bukaPanelPasien() {
      ui.panel.dataset.jenis = 'pasien';
      const grup = [...new Set(AKSI.map(a => a.grup))];
      ui.panel.innerHTML = `<div class="s3-panel-kepala"><b>${esc(kasus.pasien)}</b><button class="s3-x" type="button" aria-label="Tutup">×</button></div>
        <p class="s3-kecil">${tirai ? 'Tirai tertutup' : 'Tirai terbuka'} · sandaran ${sudut}° · ${baju ? 'berbaju' : 'dada terbuka'}</p>
        ${grup.map(g => `<h3>${g}</h3><div class="s3-aksi">${AKSI.filter(a => a.grup === g).map(a => `<button type="button" data-aksi="${a.id}" class="${sudah.has(a.id) && !['baju', 'selimut', 'menoleh', 'dada', 'leher', 'sandaran'].includes(a.id) ? 'sudah' : ''}">${esc(a.teks())}</button>`).join('')}</div>`).join('')}`;
      ui.panel.hidden = false;
      ui.panel.querySelector('.s3-x')!.addEventListener('click', tutupPanel);
      ui.panel.querySelectorAll<HTMLButtonElement>('[data-aksi]').forEach(b => b.addEventListener('click', () => {
        const a = AKSI.find(x => x.id === b.dataset.aksi)!;
        catat(a.id);
        if (ANAMNESIS.includes(a.id) && !rek.anamnesis.includes(a.id)) rek.anamnesis.push(a.id);
        a.jalan();
        if (!['dada', 'leher', 'sandaran', 'hasil', 'edukasi'].includes(a.id)) bukaPanelPasien();
      }));
    }
    function bukaPanelBed() {
      ui.panel.dataset.jenis = 'bed';
      ui.panel.innerHTML = `<div class="s3-panel-kepala"><b>Sandaran bed</b><button class="s3-x" type="button" aria-label="Tutup">×</button></div>
        <div class="s3-aksi s3-sudut">${[0, 30, 45, 90].map(s => `<button type="button" data-sudut="${s}" ${s === sudut ? 'aria-pressed="true"' : ''}>${s}°<small>${s === 0 ? 'telentang' : s === 45 ? 'semierect' : s === 90 ? 'duduk' : ''}</small></button>`).join('')}</div>
        <button type="button" class="s3-teks" data-pasien>Kembali ke tindakan pasien</button>`;
      ui.panel.hidden = false;
      ui.panel.querySelector('.s3-x')!.addEventListener('click', tutupPanel);
      ui.panel.querySelector('[data-pasien]')!.addEventListener('click', bukaPanelPasien);
      ui.panel.querySelectorAll<HTMLButtonElement>('[data-sudut]').forEach(b => b.addEventListener('click', () => aturSudut(Number(b.dataset.sudut))));
    }

    // ---------- pemeriksaan ----------
    function masukDada() {
      if (baju) { toast('Baju pasien masih terpasang. Minta izin, lalu minta pasien membuka baju.', 'saran'); return; }
      tutupPanel(); tampilan = 'dada';
      if (alat === 'vena' || alat === 'jvp') alat = 'palpasi';
      if (sudut > 45) saran('Pasien masih duduk. Baringkan dulu (0–30°) supaya pemeriksaan dada nyaman dan tepat.');
      pandang('dada'); susunAlat();
      ui.petunjuk.textContent = 'Pilih alat di bawah, lalu klik permukaan dada · seret untuk memutar · gulir untuk mendekat';
    }
    function masukLeher() {
      tutupPanel(); tampilan = 'leher'; alat = 'vena'; lepasStetoskop();
      pandang('leher'); susunAlat();
      ui.petunjuk.textContent = 'Atur sandaran dan posisi kepala, lalu tunjuk vena dan ukur puncak pulsasinya';
      if (belajar) { const j = puncakJvp(kasus, sudut); info(`<b>Leher kanan</b> ${esc(j.teks)}`); }
    }
    function keRuang() {
      tampilan = 'ruang'; orbit = null; lepasStetoskop(); karotis = false;
      ui.alat.hidden = true; ui.karotis.hidden = true; info('');
      const q = new THREE.Quaternion().setFromEuler(new THREE.Euler(fp.pitch, fp.yaw, 0, 'YXZ'));
      mulaiTween(fp.pos.clone(), q, () => { if (!selesai && tampilan === 'ruang') bukaPanelPasien(); });
      ui.petunjuk.textContent = 'Seret untuk melihat · klik pasien, wastafel, tirai, atau pengatur bed';
    }

    function lepasStetoskop() { stet = null; kepalaStet.visible = false; suara.stetoskop(null); }

    function susunAlat() {
      const tombol = (id: string, teks: string, aktif: boolean, extra = '') => `<button type="button" data-a="${id}" ${aktif ? 'aria-pressed="true"' : ''} ${extra}>${teks}</button>`;
      let html = '';
      if (tampilan === 'dada') {
        html = `<div class="s3-baris">
          ${tombol('i-depan', 'Inspeksi dari kaki bed', false)}${tombol('i-tangen', 'Inspeksi sejajar dada', false)}
          ${tombol('palpasi', 'Palpasi', alat === 'palpasi')}${tombol('perkusi', 'Perkusi', alat === 'perkusi')}
          ${tombol('batas', 'Tandai batas', alat === 'batas')}${tombol('stetoskop', 'Stetoskop', alat === 'stetoskop')}
          ${tombol('dekat', 'Pandangan dada', false)}${tombol('ruang', 'Kembali', false, 'class="s3-kembali"')}</div>`;
        if (alat === 'batas') html += `<div class="s3-baris sub">${(['kanan', 'atas', 'bawah'] as Batas[]).map(b => tombol(`b-${b}`, NAMA_BATAS[b], batasAktif === b)).join('')}</div>`;
        if (alat === 'stetoskop') html += `<div class="s3-baris sub">${tombol('hangat', hangat ? 'Stetoskop hangat' : 'Hangatkan stetoskop', hangat)}${tombol('bell', bell ? 'Bell' : 'Diafragma', false)}${tombol('karotis', 'Raba karotis', karotis)}${tombol('lepas', 'Lepas stetoskop', false)}</div>`;
      } else if (tampilan === 'leher') {
        html = `<div class="s3-baris">${tombol('vena', 'Tunjuk vena jugularis', alat === 'vena')}${tombol('jvp', 'Ukur puncak pulsasi', alat === 'jvp')}
          ${tombol('toleh', menoleh ? 'Kepala menoleh kiri' : 'Minta menoleh ke kiri', menoleh)}${tombol('ruang', 'Kembali', false, 'class="s3-kembali"')}</div>
          <div class="s3-baris sub"><span>Sandaran</span>${[0, 30, 45, 90].map(s => tombol(`s-${s}`, `${s}°`, sudut === s)).join('')}</div>`;
      }
      ui.alat.innerHTML = html; ui.alat.hidden = !html;
      ui.karotis.hidden = !(tampilan === 'dada' && karotis);
      ui.alat.querySelectorAll<HTMLButtonElement>('[data-a]').forEach(b => b.addEventListener('click', () => tombolAlat(b.dataset.a!)));
    }

    function tombolAlat(id: string) {
      if (id === 'ruang') { keRuang(); return; }
      if (id === 'dekat') { pandang('dada'); return; }
      if (id === 'i-depan' || id === 'i-tangen') {
        const jenis = id === 'i-depan' ? 'depan' : 'tangensial';
        tahap('inspeksi'); if (!rek.inspeksi.includes(jenis)) rek.inspeksi.push(jenis);
        pandang(jenis);
        if (jenis === 'depan') info(belajar ? '<b>Inspeksi</b> Bentuk dada normal dan simetris, tidak ada jejas atau tanda radang. Perhatikan juga gerak napas kedua sisi.' : '<b>Inspeksi</b> Amati bentuk dan kesimetrisan dada.');
        else info(belajar ? `<b>Inspeksi tangensial</b> Perhatikan pulsasi kecil di dinding dada. Pada kasus ini pulsasi ictus cordis tampak di ${esc(kasus.ictusTeks)}.` : '<b>Inspeksi tangensial</b> Cari pulsasi ictus cordis.');
        return;
      }
      if (id.startsWith('b-')) { batasAktif = id.slice(2) as Batas; susunAlat(); return; }
      if (id.startsWith('s-')) { aturSudut(Number(id.slice(2))); return; }
      if (id === 'hangat') { if (!hangat) { hangat = true; rek.hangat = true; suara.gesek(0.8); toast('Diafragma stetoskop digosok sampai hangat.', 'baik'); } susunAlat(); return; }
      if (id === 'bell') { bell = !bell; if (stet) aturBunyi(stet.p); susunAlat(); return; }
      if (id === 'karotis') {
        karotis = !karotis;
        if (karotis) { sentuh(); toast('Tangan kiri meraba a. carotis dextra dengan lembut. S1 terdengar bersamaan dengan denyutnya.'); }
        if (stet) stet.karotis = stet.karotis && karotis;
        susunAlat(); return;
      }
      if (id === 'lepas') { lepasStetoskop(); info(''); return; }
      if (id === 'toleh') { catat('menoleh'); menoleh = !menoleh; bicara(menoleh ? 'Pak, kepalanya menoleh sedikit ke kiri, ya.' : 'Kepalanya lurus lagi, Pak.', '“Begini, Dok?”'); susunAlat(); return; }
      alat = id as Alat;
      if (alat !== 'stetoskop') lepasStetoskop();
      susunAlat();
      const bantu: Partial<Record<Alat, string>> = {
        palpasi: 'Raba dengan ujung jari: cari ictus cordis, lalu raba keempat area katup.',
        perkusi: 'Ketuk berurutan dan dengarkan perubahan sonor menjadi redup.',
        batas: 'Pilih batas yang ingin ditandai, lalu klik titik tempat bunyi berubah menjadi redup.',
        stetoskop: 'Klik area katup untuk menempelkan stetoskop. Dengarkan beberapa detik di tiap area.',
        vena: 'Klik lokasi vena jugularis eksterna atau interna kanan.',
        jvp: 'Klik puncak pulsasi vena jugularis tertinggi yang terlihat.',
      };
      if (belajar && bantu[alat]) info(`<b>${alat[0].toUpperCase() + alat.slice(1)}</b> ${bantu[alat]}`);
    }

    function aturBunyi(p: Titik) {
      const dekat = (a: Titik, skala: number) => Math.max(0, 1 - jarak(p, a) / skala);
      const leherP = p.y < 0;
      const umum = leherP ? 0.25 : Math.min(1, Math.max(0.15, 1.25 - jarak(p, {x: 3, y: 13}) / 18));
      suara.stetoskop({s1: umum * (0.5 + 0.5 * dekat(kasus.ictus, 10)), s2: umum * (0.5 + 0.5 * dekat({x: 0, y: 7}, 9)), napas: 0.4 + Math.abs(p.x) / 16, bell});
    }

    function periksa(p: Titik) {
      if (tampilan === 'leher') {
        if (alat === 'vena') {
          const hasil = tunjukVena(p);
          const benar = hasil === 'eksterna' || hasil === 'interna';
          if (sudut >= 30 && sudut <= 60) rek.jvpSudutBenar = true;
          if (menoleh) rek.menoleh = true;
          if (benar) {
            if (!rek.vena) rek.vena = salahVena ? 'benar-setelah-salah' : 'benar';
            pasang(p, '#2f55c8', true);
            info(`<b>Vena jugularis ${hasil}</b> ${hasil === 'eksterna' ? 'Superfisial, menyilang m. sternocleidomastoideus.' : 'Di bawah m. sternocleidomastoideus; yang terlihat adalah pulsasinya.'}`);
          } else {
            salahVena++;
            info(hasil === 'kiri' ? '<b>Sisi kiri</b> Pemeriksa berdiri di kanan pasien: nilai vena jugularis <b>dextra</b>.' : belajar ? '<b>Bukan vena jugularis</b> VJE menyilang m. sternocleidomastoideus; pulsasi VJI di antara dua kepala otot itu, di atas klavikula.' : '<b>Lokasi ditunjuk</b>');
          }
          return;
        }
        if (alat === 'jvp') {
          if (sudut >= 30 && sudut <= 60) rek.jvpSudutBenar = true;
          if (menoleh) rek.menoleh = true;
          const pk = puncakJvp(kasus, sudut);
          if (pk.y === null) { info(`<b>Puncak pulsasi tidak tampak</b> ${esc(pk.teks)}`); return; }
          const h = Math.round(tinggiVertikal(p.y, sudut) * 2) / 2;
          rek.jvpUkur = h;
          pasang(p, '#c8892f', true);
          let teks = `<b>Tinggi vertikal titik ini terhadap angulus sterni ${h.toFixed(1)} cm</b>`;
          if (belajar) {
            const benar = Math.abs(p.y - pk.y) < 1.2;
            teks += benar ? ' Tepat di puncak pulsasi.' : ` Puncak pulsasi sebenarnya ${p.y < pk.y ? 'lebih rendah' : 'lebih tinggi'}. Perhatikan gerakan di dasar leher kanan.`;
          }
          info(teks);
          return;
        }
        return;
      }
      if (p.y < -0.5) { info('<b>Leher</b> Untuk menilai vena jugularis, pilih “Periksa JVP di leher” di menu pasien.'); return; }
      if (alat === 'palpasi') {
        sentuh(); tahap('palpasi');
        const h = palpasi(kasus, p);
        if (h.ictus) rek.ictusDitemukan = true;
        if (h.katup && !rek.palpasiKatup.includes(h.katup)) rek.palpasiKatup.push(h.katup);
        pasang(p, h.ictus ? '#1C5B41' : '#5c8f75');
        const tambahan = h.katup && !h.teks.includes('Area katup') ? ` Area katup ${AREA_KATUP[h.katup].nama.toLowerCase()}: tidak ada thrill atau heaving.` : '';
        info(`<b>Palpasi${belajar ? ` · ${esc(namaLokasi(p))}` : ''}</b> ${esc(h.teks)}${tambahan}`);
        return;
      }
      if (alat === 'perkusi') {
        sentuh(); tahap('perkusi'); rek.ketukan++;
        const b = perkusi(kasus, p);
        suara.ketuk(b);
        pasang(p, b === 'redup' ? '#6b7b8c' : b === 'timpani' ? '#b9a24a' : '#f4f4ef');
        const teks: Record<string, string> = {sonor: 'Sonor', redup: 'Redup', timpani: 'Timpani', tulang: 'Ketukan di atas tulang, bunyinya tidak bisa dinilai'};
        info(`<b>${teks[b]}</b>${belajar ? ` · ${esc(namaLokasi(p))}` : ''}`);
        return;
      }
      if (alat === 'batas') {
        sentuh(); tahap('perkusi');
        const benar = jarak(p, kasus.batas[batasAktif]) <= 2.3;
        if (benar) { if (!rek.batasBenar.includes(batasAktif)) rek.batasBenar.push(batasAktif); rek.batasSalah = rek.batasSalah.filter(b => b !== batasAktif); }
        else { rek.batasBenar = rek.batasBenar.filter(b => b !== batasAktif); if (!rek.batasSalah.includes(batasAktif)) rek.batasSalah.push(batasAktif); }
        const lama = tandaBatas.get(batasAktif); if (lama) pasien.remove(lama);
        const warna: Record<Batas, string> = {kanan: '#c0392b', atas: '#8e44ad', bawah: '#d35400'};
        tandaBatas.set(batasAktif, pasang(p, warna[batasAktif], true, false));
        info(`<b>${NAMA_BATAS[batasAktif]} ditandai</b>${belajar ? (benar ? ` Tepat: ${esc(kasus.batasTeks[batasAktif])}.` : ` Belum tepat. Lanjutkan perkusi sampai bunyi sonor berubah menjadi redup.`) : ` di ${esc(namaLokasi(p))}`}`);
        return;
      }
      if (alat === 'stetoskop') {
        sentuh(); tahap('auskultasi');
        if (!hangat && !rek.stetoskopDingin) { rek.stetoskopDingin = true; bicara(null, '“Aduh, dingin, Dok!”'); }
        stet = {p, area: areaKatup(p), mulai: suara.sekarang(), karotis, dikredit: false};
        kepalaStet.visible = true; kepalaStet.position.copy(posisiLokal(p.x, p.y, 0.002)); kepalaStet.lookAt(posisiLokal(p.x, p.y, 1)); kepalaStet.rotateX(Math.PI / 2);
        aturBunyi(p);
        info(`<b>Mendengarkan${belajar ? ` · ${esc(namaLokasi(p))}` : ''}</b> <span class="s3-dengar"><i></i></span>`);
      }
    }

    // ---------- formulir penutup ----------
    function modal(html: string, kirim: (f: HTMLFormElement) => void) {
      tutupPanel();
      ui.layar.innerHTML = `<form class="s3-kartu s3-form">${html}<div class="s3-tombol-baris"><button type="button" class="s3-tombol" data-batal>Batal</button><button class="s3-tombol utama">Sampaikan</button></div></form>`;
      ui.layar.hidden = false;
      const f = ui.layar.querySelector('form')!;
      f.querySelector('[data-batal]')!.addEventListener('click', () => { ui.layar.hidden = true; ui.layar.innerHTML = ''; });
      f.addEventListener('submit', e => { e.preventDefault(); kirim(f); ui.layar.hidden = true; ui.layar.innerHTML = ''; });
      f.querySelector<HTMLElement>('input')?.focus();
    }
    function formTemuan() {
      modal(`<h2>Sampaikan hasil pemeriksaan</h2><p class="s3-kecil">Pilih temuanmu. Pasien akan mendengar ringkasan dengan bahasa awam.</p>
        ${PERTANYAAN_TEMUAN.map(q => `<fieldset><legend>${esc(q.label)}</legend>${q.pilihan.map(p => `<label class="s3-opsi"><input type="radio" name="${q.id}" value="${p.id}" ${rek.temuan?.[q.id] === p.id ? 'checked' : ''} required><span>${esc(p.teks)}</span></label>`).join('')}</fieldset>`).join('')}`,
      f => {
        const d = new FormData(f); rek.temuan = Object.fromEntries(PERTANYAAN_TEMUAN.map(q => [q.id, String(d.get(q.id) || '')]));
        const abnormal = rek.temuan.kesimpulan === 'kardiomegali';
        bicara(abnormal ? 'Dari pemeriksaan, jantung Bapak tampaknya membesar. Kami perlu pemeriksaan lanjutan seperti rontgen dada dan rekam jantung.' : 'Hasil pemeriksaan jantung Bapak dalam batas normal: bentuk dada normal, letak dan ukuran jantung normal, bunyi jantung teratur.', abnormal ? '“Oh begitu, Dok. Baik, saya ikuti.”' : '“Syukurlah, Dok.”');
      });
    }
    function formEdukasi() {
      modal(`<h2>Edukasi untuk pasien</h2><p class="s3-kecil">Pilih semua edukasi yang sesuai untuk pasien ini.</p>
        <fieldset>${PILIHAN_EDUKASI.map(p => `<label class="s3-opsi"><input type="checkbox" name="e" value="${p.id}" ${rek.edukasi?.includes(p.id) ? 'checked' : ''}><span>${esc(p.teks)}</span></label>`).join('')}</fieldset>`,
      f => {
        rek.edukasi = new FormData(f).getAll('e').map(String);
        bicara('Bapak perlu menjaga pola makan, tidak merokok, kontrol tekanan darah, dan kontrol ke dokter untuk pemeriksaan lanjutan.', '“Baik, Dok. Terima kasih banyak.”');
      });
    }

    // ---------- selesai dan hasil ----------
    const konfirmasiSelesai = () => {
      tutupPanel();
      ui.layar.innerHTML = `<div class="s3-kartu"><h2>Akhiri station?</h2><p>Pastikan pasien sudah berpakaian, tanganmu sudah dicuci, dan hasil serta edukasi sudah disampaikan.</p>
        <div class="s3-tombol-baris"><button type="button" class="s3-tombol" data-lanjut>Lanjutkan</button><button type="button" class="s3-tombol utama" data-akhiri>Akhiri dan lihat nilai</button></div></div>`;
      ui.layar.hidden = false;
      ui.layar.querySelector('[data-lanjut]')!.addEventListener('click', () => { ui.layar.hidden = true; ui.layar.innerHTML = ''; });
      ui.layar.querySelector('[data-akhiri]')!.addEventListener('click', () => akhiri(false));
    };
    on(ui.selesai, 'click', konfirmasiSelesai);

    function akhiri(waktuHabis: boolean) {
      if (selesai) return;
      selesai = true; lepasStetoskop(); tutupPanel();
      rek.bajuTerbukaAkhir = !baju;
      const h = nilai(rek, kasus);
      ui.alat.hidden = true; ui.info.hidden = true; ui.karotis.hidden = true; ui.petunjuk.hidden = true; ui.selesai.hidden = true;
      const titik = (n: number) => `<span class="s3-skor" aria-label="${n} dari 3">${[0, 1, 2].map(i => `<i class="${i < n ? 's3-penuh' : ''}"></i>`).join('')}</span>`;
      ui.layar.innerHTML = `<div class="s3-kartu s3-hasil">
        <p class="s3-kecil">${waktuHabis ? 'Waktu habis. ' : ''}${esc(kasus.judul)} · ${belajar ? 'mode belajar' : 'mode ujian'}</p>
        <div class="s3-nilai"><b>${h.total}<small>/${h.maks}</small></b><span class="rating ${h.rating.toLowerCase()}">${h.rating}</span><span>${h.persen}%</span></div>
        <p class="s3-kecil">Global rating di sini perkiraan dari persentase, bukan keputusan penguji.</p>
        <h2>Pembahasan kasus</h2><p>${esc(kasus.catatan)}</p>
        <h2>Nilai per item checklist</h2>
        <ol class="s3-item">${h.items.map(i => `<li><div><span>${i.no}. ${esc(i.teks)}</span>${titik(i.skor)}</div>${i.catatan.length ? `<ul>${i.catatan.map(c => `<li>${esc(c)}</li>`).join('')}</ul>` : ''}</li>`).join('')}</ol>
        <div class="s3-tombol-baris"><button type="button" class="s3-tombol" data-menu>Ganti kasus atau mode</button><button type="button" class="s3-tombol utama" data-ulang>Ulangi kasus ini</button></div>
      </div>`;
      ui.layar.hidden = false;
      ui.layar.scrollTop = 0;
      ui.layar.querySelector('[data-ulang]')!.addEventListener('click', () => mainkan(kasus, belajar));
      ui.layar.querySelector('[data-menu]')!.addEventListener('click', menu);
    }

    function gambarCeklis() {
      if (!belajar || ui.ceklis.hidden) return;
      const h = nilai(rek, kasus);
      ui.ceklis.innerHTML = `<h2>Checklist berjalan <span>${h.total}/${h.maks}</span></h2><ol>${h.items.map(i => `<li class="n${i.skor}"><span>${esc(i.teks)}</span><b>${i.skor}</b></li>`).join('')}</ol>`;
    }

    // ---------- ukuran dan loop ----------
    const ro = new ResizeObserver(() => {
      const w = ui.kanvas.clientWidth, h = ui.kanvas.clientHeight;
      if (!w || !h) return;
      renderer.setSize(w, h, false); camera.aspect = w / h;
      camera.fov = w < h ? 72 : 60; camera.updateProjectionMatrix();
    });
    ro.observe(ui.kanvas);

    let raf = 0, sebelum = performance.now(), tCeklis = 0;
    const tmpQ = new THREE.Quaternion();
    const loop = () => {
      raf = requestAnimationFrame(loop);
      const now = performance.now(), dt = Math.min(0.05, (now - sebelum) / 1000); sebelum = now;
      const ease = (a: number, b: number, k: number) => a + (b - a) * Math.min(1, dt * k);
      const gerak = geraKurang() ? 1000 : 4;

      // bed, kepala, selimut, tirai, baju
      sudutTampil = ease(sudutTampil, sudut, gerak);
      sandaran.rotation.z = -(sudutTampil * Math.PI) / 180;
      toleh = ease(toleh, menoleh ? 1 : 0, gerak);
      kepala.rotation.x = -0.6 * toleh;
      selimutLipat.visible = !selimut; selimutNaik.visible = selimut;
      tiraiTampil = ease(tiraiTampil, tirai ? 1 : 0, gerak);
      tiraiMesh.scale.x = 0.12 + 0.88 * tiraiTampil; tiraiMesh.position.z = 0.15 + 1.3 * tiraiTampil;
      bajuGrup.visible = baju;

      // berjalan
      if (tampilan === 'ruang' && !tween && !selesai) {
        const maju = (+tombolTekan.has('w') || +tombolTekan.has('arrowup')) - (+tombolTekan.has('s') || +tombolTekan.has('arrowdown'));
        const samping = (+tombolTekan.has('d') || +tombolTekan.has('arrowright')) - (+tombolTekan.has('a') || +tombolTekan.has('arrowleft'));
        if (maju || samping) {
          const v = new THREE.Vector3(samping, 0, -maju).normalize().applyAxisAngle(new THREE.Vector3(0, 1, 0), fp.yaw).multiplyScalar(1.5 * dt);
          const p = fp.pos.clone().add(v);
          p.x = Math.min(2.3, Math.max(-2.3, p.x)); p.z = Math.min(2.05, Math.max(-1.85, p.z));
          if (p.x > -1.2 && p.x < 1.1 && Math.abs(p.z) < 0.62) p.z = Math.sign(p.z || 1) * 0.62; // tidak menembus bed
          fp.pos.copy(p);
          tutupPanel();
        }
      }

      // kamera
      if (tween) {
        const k = Math.min(1, (now - tween.t0) / tween.lama), s = k * k * (3 - 2 * k);
        camera.position.lerpVectors(tween.dari, tween.ke, s);
        tmpQ.slerpQuaternions(tween.qDari, tween.qKe, s); camera.quaternion.copy(tmpQ);
        if (k >= 1) { const f = tween.selesai; tween = null; f?.(); }
      } else if (orbit && tampilan !== 'ruang') {
        const o = posisiOrbit()!; camera.position.copy(o.p); camera.lookAt(o.target);
      } else {
        camera.position.copy(fp.pos); camera.rotation.set(fp.pitch, fp.yaw, 0, 'YXZ');
      }

      // denyut: ictus cordis, vena jugularis, napas
      suara.tick();
      const tNow = suara.sekarang(), fase = tNow - suara.s1Terakhir, per = suara.periode;
      const ictus = Math.exp(-(((fase - 0.07) / 0.05) ** 2));
      const napas = Math.sin(((now / 1000) % 4) / 4 * Math.PI * 2);
      const P = dadaGeo.attributes.position as THREE.BufferAttribute;
      for (let n = 0; n < P.count; n++) {
        const y = cmVert[n].y;
        P.setY(n, dasarY[n] + (y > 0 ? 0.0012 * napas * Math.min(1, y / 15) : 0));
      }
      for (const [n, w] of vIctus) P.setY(n, P.getY(n) + 0.0022 * w * ictus);
      const pk = puncakJvp(kasus, sudutTampil);
      const atas = pk.y ?? (Math.sin((sudutTampil * Math.PI) / 180) < 0.2 ? -12.5 : 0.5);
      const faseVena = ((fase + 0.12) % per) / per; // gelombang a sebelum S1, v saat akhir sistole
      const gel = Math.exp(-(((faseVena - 0.03) / 0.05) ** 2)) + 0.7 * Math.exp(-(((faseVena - 0.45) / 0.07) ** 2));
      for (const n of vJvp) {
        const y = cmVert[n].y, x = cmVert[n].x;
        if (y < atas) continue;
        const tepi = Math.cos(((x + 2.9) / 1.0) * Math.PI / 2) ** 2;
        const ujung = Math.min(1, (y - atas) / 1.2);
        P.setY(n, P.getY(n) + 0.0016 * tepi * ujung * (0.35 + gel));
      }
      for (const [n, w] of vVje) if (cmVert[n].y >= atas) P.setY(n, P.getY(n) + 0.0011 * w * (0.8 + 0.2 * gel));
      P.needsUpdate = true; dadaGeo.computeVertexNormals();

      // stetoskop: hitung lama mendengarkan di area katup
      if (stet) {
        stet.karotis = stet.karotis || karotis;
        const lama = tNow - stet.mulai;
        const bar = ui.info.querySelector<HTMLElement>('.s3-dengar i');
        if (bar) bar.style.width = `${Math.min(100, (lama / DENGAR_DETIK) * 100)}%`;
        if (!stet.dikredit && lama >= DENGAR_DETIK) {
          stet.dikredit = true;
          if (stet.area) {
            if (!rek.auskultasi.includes(stet.area)) rek.auskultasi.push(stet.area);
            if (karotis && !rek.denganKarotis.includes(stet.area)) rek.denganKarotis.push(stet.area);
          }
          const deskripsi = stet.area ? `Area ${AREA_KATUP[stet.area].nama.toLowerCase()}: S1 dan S2 tunggal, reguler, ${kasus.nadi}×/menit, tidak ada bising${stet.area === 'mitral' || stet.area === 'trikuspid' ? '; S1 lebih keras dari S2' : '; S2 lebih keras dari S1'}.` : 'Bunyi jantung terdengar lebih jauh di sini. Pindahkan stetoskop ke area katup.';
          info(`<b>${stet.area ? `Area ${AREA_KATUP[stet.area].nama}` : 'Mendengarkan'}</b> ${belajar ? esc(deskripsi) : 'Dengarkan S1, S2, irama, dan ada tidaknya bising.'}`);
        }
      }
      if (karotis && tampilan === 'dada') ui.karotis.classList.toggle('denyut', fase >= 0 && fase < 0.14);

      // waktu
      const sisa = Math.max(0, MENIT * 60 - (now - mulaiWaktu) / 1000);
      if (!selesai) {
        ui.waktu.textContent = mmss(sisa);
        ui.waktu.classList.toggle('mepet', sisa <= 180);
        if (sisa <= 180 && !peringatan3) { peringatan3 = true; toast('Sisa waktu 3 menit.', 'saran'); }
        if (sisa <= 0) akhiri(true);
        if (now - tCeklis > 800) { tCeklis = now; gambarCeklis(); }
      }

      renderer.render(scene, camera);
    };
    raf = requestAnimationFrame(loop);

    // pegangan untuk tes otomatis (hanya mode pengembangan)
    if ((import.meta as unknown as {env?: {DEV?: boolean}}).env?.DEV) (akar as unknown as {__s3: unknown}).__s3 = {
      rek, cuci: cuciTangan, tirai: aturTirai, layar: (x: number, y: number) => {
        const v = keDunia(posisiLokal(x, y)).project(camera); const r = kanvasEl.getBoundingClientRect();
        return {x: r.left + ((v.x + 1) / 2) * r.width, y: r.top + ((1 - v.y) / 2) * r.height};
      },
    };

    // posisi awal
    camera.position.copy(fp.pos); camera.rotation.set(fp.pitch, fp.yaw, 0, 'YXZ');
    if (belajar) toast('Mulai dengan menyapa pasien: klik pasien di bed.', 'saran');

    return {
      hentikan() {
        selesai = true;
        cancelAnimationFrame(raf); ro.disconnect(); pembersih.forEach(f => f());
        clearTimeout(tToast); clearTimeout(tGelembung);
        suara.tutup();
        scene.traverse(o => {
          const m = o as THREE.Mesh;
          m.geometry?.dispose();
          const mats = Array.isArray(m.material) ? m.material : m.material ? [m.material] : [];
          for (const x of mats) { (x as THREE.MeshStandardMaterial).map?.dispose(); x.dispose(); }
        });
        texBantu.dispose(); texKulit.dispose();
        renderer.dispose(); renderer.domElement.remove();
        ui.label.hidden = true; ui.gelembung.hidden = true; ui.panel.hidden = true; ui.toast.className = 's3-toast';
      },
    };
  }

  menu();
  return () => { sesi?.hentikan(); sesi = null; akar.innerHTML = ''; akar.classList.remove('s3'); };
}
