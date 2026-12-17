// Simulasi 3D first-person: station OSCE KKD 1, pemeriksaan jantung.
// Alur: 30 detik baca soal → bel → masuk, tanda tangan daftar hadir (10 detik) → anamnesis di meja dokter →
// informed consent → pasien berbaring di bed sementara pemain cuci tangan dan menyiapkan alat → pemeriksaan →
// hasil dan edukasi kembali di meja dokter. Tidak ada garis bantu anatomi: landmark dicari sendiri dengan perabaan.
import * as THREE from 'three';
import {
  KASUS, NAMA_BATAS, PERTANYAAN_TEMUAN, PILIHAN_EDUKASI, areaKatup, jarak, palpasi, perkusi, puncakJvp, rabaan, tinggiVertikal, tunjukVena,
  type AreaKatup, type Batas, type Kasus, type Titik, type Ucapan,
} from './kasus';
import {keCm, keDunia, muatManusia, poseBaring, poseDuduk, posePenguji, tolehKepala, type Manusia} from './manusia';
import {BED, KURSI, RUANG, TEMPAT, aturSketsel, bangunRuang} from './ruang';
import {nilai, rekamanBaru, type Rekaman, type Tahap} from './skor';
import {Suara} from './suara';
import {gambarTtd} from './tekstur';

const MENIT = 10;
const BACA_DETIK = 30;
const TTD_DETIK = 10;
const DENGAR_DETIK = 2.5;
const ASET = '/sim3d/jantung';
type Alat = 'lihat' | 'raba' | 'ketuk' | 'stetoskop' | 'spidol' | 'penggaris';
const NAMA_ALAT: Record<Alat, string> = {lihat: 'Lihat', raba: 'Raba', ketuk: 'Ketuk', stetoskop: 'Stetoskop', spidol: 'Spidol', penggaris: 'Penggaris'};
type Fase = 'baca' | 'masuk' | 'ttd' | 'station' | 'selesai';

const esc = (s: string) => s.replace(/[&<>"']/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'})[c]!);
const mmss = (d: number) => `${Math.floor(d / 60)}:${String(Math.floor(d % 60)).padStart(2, '0')}`;
const geraKurang = () => typeof matchMedia === 'function' && matchMedia('(prefers-reduced-motion: reduce)').matches;
const tunggu = (ms: number) => new Promise<void>(r => setTimeout(r, ms));

export type OpsiSimulasi = {onKeluar?: () => void};

export function mulaiSimulasi(akar: HTMLElement, opsi: OpsiSimulasi = {}): () => void {
  akar.classList.add('s3');
  akar.innerHTML = `
    <div class="s3-kanvas"></div>
    <div class="s3-hud">
      <div class="s3-jam" hidden></div>
      <div class="s3-tujuan" hidden></div>
      <button class="s3-jeda" type="button" aria-label="Jeda" hidden><i></i><i></i></button>
    </div>
    <div class="s3-label" hidden></div>
    <div class="s3-rasa" role="status" aria-live="polite" hidden></div>
    <div class="s3-sub" aria-live="polite" hidden></div>
    <div class="s3-pilihan" hidden></div>
    <div class="s3-bawah"><div class="s3-aksi" hidden></div><div class="s3-hotbar" hidden></div></div>
    <div class="s3-toast" role="status" aria-live="polite"></div>
    <div class="s3-gelap"></div>
    <div class="s3-layar"></div>`;
  const $ = <T extends HTMLElement>(s: string) => akar.querySelector(s) as T;
  const ui = {
    kanvas: $<HTMLDivElement>('.s3-kanvas'), jam: $<HTMLDivElement>('.s3-jam'), tujuan: $<HTMLDivElement>('.s3-tujuan'), jeda: $<HTMLButtonElement>('.s3-jeda'),
    label: $<HTMLDivElement>('.s3-label'), rasa: $<HTMLDivElement>('.s3-rasa'), sub: $<HTMLDivElement>('.s3-sub'), pilihan: $<HTMLDivElement>('.s3-pilihan'),
    aksi: $<HTMLDivElement>('.s3-aksi'), hotbar: $<HTMLDivElement>('.s3-hotbar'), toast: $<HTMLDivElement>('.s3-toast'), gelap: $<HTMLDivElement>('.s3-gelap'), layar: $<HTMLDivElement>('.s3-layar'),
  };

  let sesi: {hentikan: () => void} | null = null;
  let pilihanKasus = KASUS[0].id, latihan = true;
  const keluar = () => { if (opsi.onKeluar) opsi.onKeluar(); else menu(); };

  function menu() {
    sesi?.hentikan(); sesi = null;
    for (const e of [ui.jam, ui.tujuan, ui.jeda, ui.pilihan, ui.aksi, ui.hotbar, ui.sub, ui.rasa]) e.hidden = true;
    ui.layar.innerHTML = `<div class="s3-kartu s3-mulai">
      <p class="s3-eyebrow">OSCE KKD 1 · simulasi 3D</p>
      <h1>Station pemeriksaan jantung</h1>
      <p>Baca soal 30 detik, masuk dan tanda tangan, lalu kerjakan station dalam ${MENIT} menit seperti ujian sungguhan. Tidak ada garis bantu: temukan sela iga dan landmark dengan perabaanmu sendiri.</p>
      <fieldset><legend>Pasien</legend>${KASUS.map(k => `<label class="s3-pilih"><input type="radio" name="kasus" value="${k.id}" ${k.id === pilihanKasus ? 'checked' : ''}><span><b>${esc(k.pasien)}, ${k.usia} tahun</b><small>${esc(k.judul)}</small></span></label>`).join('')}</fieldset>
      <fieldset><legend>Mode</legend>
        <label class="s3-pilih"><input type="radio" name="mode" value="latihan" ${latihan ? 'checked' : ''}><span><b>Latihan</b><small>Ada petunjuk langkah berikutnya dan teguran bila keliru</small></span></label>
        <label class="s3-pilih"><input type="radio" name="mode" value="ujian" ${latihan ? '' : 'checked'}><span><b>Ujian</b><small>Tanpa petunjuk sama sekali</small></span></label>
      </fieldset>
      <p class="s3-kecil">Seret untuk melihat sekeliling, klik benda atau orang untuk berinteraksi, W A S D untuk berjalan. Pakai headphone.</p>
      <div class="s3-tombol-baris"><button class="s3-tombol" type="button" data-keluar>Keluar</button><button class="s3-tombol utama besar" type="button" data-mulai>Mulai</button></div>
      <p class="s3-kecil">Model manusia dari MakeHuman (CC0). Suara dibuat dengan ElevenLabs. Prototipe latihan: gambaran station, bukan pengganti praktik dengan manekin atau pasien simulasi.</p>
    </div>`;
    ui.layar.hidden = false;
    ui.layar.querySelector('[data-keluar]')!.addEventListener('click', keluar);
    ui.layar.querySelector<HTMLButtonElement>('[data-mulai]')!.addEventListener('click', () => {
      pilihanKasus = ui.layar.querySelector<HTMLInputElement>('input[name=kasus]:checked')?.value || KASUS[0].id;
      latihan = ui.layar.querySelector<HTMLInputElement>('input[name=mode]:checked')?.value !== 'ujian';
      mainkan(KASUS.find(k => k.id === pilihanKasus) || KASUS[0]);
    });
  }
  function mainkan(kasus: Kasus) {
    sesi?.hentikan();
    ui.layar.innerHTML = ''; ui.layar.hidden = true;
    sesi = buatSesi(kasus);
  }

  // =============================================================================================
  function buatSesi(kasus: Kasus) {
    const rek: Rekaman = rekamanBaru();
    const suara = new Suara(kasus.nadi);
    suara.mulai();
    const pembersih: (() => void)[] = [];
    const on = (t: EventTarget, ev: string, fn: (e: any) => void, o?: AddEventListenerOptions) => { // eslint-disable-line @typescript-eslint/no-explicit-any
      t.addEventListener(ev, fn, o); pembersih.push(() => t.removeEventListener(ev, fn, o));
    };
    let hidup = true;

    // ---------------- keadaan ----------------
    let fase: Fase = 'baca';
    let mulaiStation = 0, jedaMulai = 0, totalJeda = 0, peringatan3 = false;
    const pasienSt = {tempat: 'kursi' as 'kursi' | 'bed', baju: true, sudut: 0, sudutTampil: 0, toleh: 0, tolehTarget: 0};
    let sketselF = 0, sketselTutup = false, selimut = false;
    let tanganBersih = false, pernahSentuh = false;
    const alatDipegang = new Set<Alat>(['lihat', 'raba', 'ketuk']);
    let alat: Alat = 'raba', batasAktif: Batas = 'kanan';
    let hangat = false, karotis = false;
    let stet: {p: Titik; area?: AreaKatup; mulai: number; dikredit: boolean} | null = null;
    let salahVena = 0, sibuk = false, kagetSudah = false;
    let posisi: keyof typeof TEMPAT | 'bebas' = 'luar';
    let duduk = false;
    let mode: 'ruang' | 'periksa' = 'ruang';

    const catat = (id: string) => { if (!rek.aksiPertama) rek.aksiPertama = id; };
    const tahap = (t: Tahap) => { if (!rek.tahap.includes(t)) rek.tahap.push(t); if (pasienSt.sudut > 45) rek.dadaSudutSalah = true; };

    // ---------------- teks di layar ----------------
    let tToast = 0, tRasa = 0;
    const toast = (teks: string) => {
      if (!latihan) return;
      ui.toast.textContent = teks; ui.toast.className = 's3-toast tampil';
      clearTimeout(tToast); tToast = window.setTimeout(() => { ui.toast.className = 's3-toast'; }, 4200);
    };
    const rasa = (teks: string, lama = 4200) => {
      ui.rasa.textContent = teks; ui.rasa.hidden = false;
      clearTimeout(tRasa); tRasa = window.setTimeout(() => { ui.rasa.hidden = true; }, lama);
    };
    const tujuan = (teks: string) => { ui.tujuan.textContent = teks; ui.tujuan.hidden = !latihan || !teks; };

    // suara rekaman + subtitle
    let audioAktif: HTMLAudioElement | null = null;
    const ucap = (siapa: string, teks: string, berkas?: string) => new Promise<void>(selesai => {
      if (!hidup) { selesai(); return; }
      ui.sub.innerHTML = `<b>${esc(siapa)}</b> ${esc(teks)}`; ui.sub.hidden = false;
      const lamaBaca = Math.max(1400, teks.length * 62);
      let beres = false;
      const akhiri = () => { if (beres) return; beres = true; audioAktif = null; setTimeout(() => { if (ui.sub.innerHTML.includes(esc(teks))) ui.sub.hidden = true; }, 900); selesai(); };
      if (!berkas) { setTimeout(akhiri, lamaBaca); return; }
      const a = new Audio(`${ASET}/suara/${berkas}.mp3`);
      audioAktif?.pause(); audioAktif = a;
      a.onended = akhiri; a.onerror = () => setTimeout(akhiri, lamaBaca);
      a.onloadedmetadata = () => { if (isFinite(a.duration)) setTimeout(akhiri, a.duration * 1000 + 700); }; // pengaman bila 'ended' tidak datang
      a.play().catch(() => setTimeout(akhiri, lamaBaca));
      setTimeout(akhiri, lamaBaca + 9000);
    });
    const kataDokter = (teks: string) => ucap('Kamu', teks).then(() => tunggu(150));
    const kataPasien = (u: Ucapan) => ucap(kasus.pasien, kasus.dialog[u], `${kasus.suara}_${u}`);
    const kataPenguji = (teks: string, berkas: string) => ucap('Penguji', teks, berkas);

    // ---------------- three.js ----------------
    const renderer = new THREE.WebGLRenderer({antialias: true, powerPreference: 'high-performance'});
    renderer.setPixelRatio(Math.min(devicePixelRatio || 1, 1.75));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 1.0;
    renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    ui.kanvas.appendChild(renderer.domElement);
    const scene = new THREE.Scene();
    scene.background = new THREE.Color('#dfe3e0');
    const camera = new THREE.PerspectiveCamera(62, 1, 0.03, 40);
    camera.rotation.order = 'YXZ';

    const soalTeks = `${kasus.soal}\nWaktu ${MENIT} menit.`;
    const ruang = bangunRuang(scene, {judul: `Station 6 · ${kasus.judul}`, isi: soalTeks});
    aturSketsel(ruang.sketsel, 0);

    let pasien: Manusia | null = null, penguji: Manusia | null = null;
    // badan sederhana tak terlihat untuk klik dan hover pada orang (raycast model berkulit terlalu berat untuk tiap gerakan tetikus)
    const bahanProksi = new THREE.MeshBasicMaterial({visible: false});
    const proksiPasien = new THREE.Mesh(new THREE.BoxGeometry(0.5, 1.3, 0.5), bahanProksi);
    const proksiPenguji = new THREE.Mesh(new THREE.BoxGeometry(0.5, 1.3, 0.5), bahanProksi);
    proksiPasien.userData = {aksi: 'pasien', nama: kasus.pasien}; proksiPenguji.userData = {aksi: 'penguji', nama: 'Penguji'};
    scene.add(proksiPasien, proksiPenguji);
    const siap = Promise.all([muatManusia(`${ASET}/pasien.glb`, 'pasien'), muatManusia(`${ASET}/penguji.glb`, 'penguji')]).then(([p, g]) => {
      if (!hidup) { p.buang(); g.buang(); return; }
      pasien = p; penguji = g;
      scene.add(p.akar, g.akar);
      posePenguji(g, KURSI.penguji.pos, KURSI.penguji.yaw);
      ruang.interaktif.push(proksiPasien, proksiPenguji);
      proksiPenguji.position.copy(KURSI.penguji.pos).add(new THREE.Vector3(0, 0.35, 0));
      p.seragam.ictus.value.set(kasus.ictus.x / 100, p.landmark.jugularis.y - kasus.ictus.y / 100, 0);
      terapkanPasien();
    }).catch(() => { if (hidup) rasa('Model 3D gagal dimuat. Muat ulang halaman.', 60000); });

    function terapkanPasien() {
      const p = pasien; if (!p) return;
      if (pasienSt.tempat === 'kursi') {
        poseDuduk(p, KURSI.pasien.pos, KURSI.pasien.yaw);
        tolehKepala(p, duduk ? -32 : -10, 4);
        p.segarkan();
      } else {
        poseBaring(p, BED, pasienSt.sudutTampil, pasienSt.toleh);
      }
      const baju = p.mesh('baju'), tertutup = p.mesh('tubuh_tertutup');
      if (baju) baju.visible = pasienSt.baju;
      if (tertutup) tertutup.visible = !pasienSt.baju;
      if (pasienSt.tempat === 'kursi') { proksiPasien.position.copy(KURSI.pasien.pos).add(new THREE.Vector3(0, 0.35, 0)); proksiPasien.scale.set(1, 1, 1); proksiPasien.rotation.set(0, 0, 0); }
      else { proksiPasien.position.set(BED.xEngsel - 0.05, BED.yKasur + 0.12, BED.z); proksiPasien.scale.set(1, 0.2, 1); proksiPasien.rotation.set(0, 0, Math.PI / 2); proksiPasien.scale.set(1.25, 0.9, 0.9); }
      ruang.selimutNaik.visible = selimut && pasienSt.tempat === 'bed';
      ruang.selimutLipat.visible = !ruang.selimutNaik.visible;
    }

    // ---------------- kamera dan gerak ----------------
    const fp = {pos: TEMPAT.luar.pos.clone(), yaw: 0, pitch: 0};
    const arahKe = (lihat: THREE.Vector3, dari: THREE.Vector3) => { const d = lihat.clone().sub(dari); return {yaw: Math.atan2(-d.x, -d.z), pitch: Math.atan2(d.y, Math.hypot(d.x, d.z))}; };
    Object.assign(fp, arahKe(TEMPAT.luar.lihat, fp.pos));
    let tween: {dari: THREE.Vector3; ke: THREE.Vector3; qDari: THREE.Quaternion; qKe: THREE.Quaternion; t0: number; lama: number; selesai?: () => void} | null = null;
    let orbit: {target: THREE.Vector3; jarak: number; azim: number; elev: number; azim0: number; elev0: number} | null = null;
    const qDariEuler = (pitch: number, yaw: number) => new THREE.Quaternion().setFromEuler(new THREE.Euler(pitch, yaw, 0, 'YXZ'));
    const mulaiTween = (ke: THREE.Vector3, qKe: THREE.Quaternion, selesai?: () => void, lama = 800) => {
      tween = {dari: camera.position.clone(), ke, qDari: camera.quaternion.clone(), qKe, t0: performance.now(), lama: geraKurang() ? 1 : lama, selesai};
    };
    function pergiKe(t: keyof typeof TEMPAT, selesai?: () => void) {
      const tp = TEMPAT[t];
      mode = 'ruang'; orbit = null; posisi = t; duduk = t === 'mejaDokter';
      fp.pos.copy(tp.pos); Object.assign(fp, arahKe(tp.lihat, tp.pos));
      const jauh = camera.position.distanceTo(tp.pos);
      mulaiTween(tp.pos.clone(), qDariEuler(fp.pitch, fp.yaw), () => { selesai?.(); perbaruiUI(); }, 500 + jauh * 380);
      tutupPilihan(); terapkanPasien(); perbaruiUI();
    }

    // sudut pandang pemeriksaan di sisi kanan pasien
    const PANDANG = {
      dada: {titik: {x: 3, y: 13}, arah: new THREE.Vector3(0.1, 1, 0.55), jarak: 0.6},
      depan: {titik: {x: 0, y: 12}, arah: new THREE.Vector3(1, 0.45, 0.04), jarak: 1.0},
      tangensial: {titik: {x: 6, y: 16}, arah: new THREE.Vector3(0.12, 0.06, 1), jarak: 0.5},
      leher: {titik: {x: -3, y: -4}, arah: new THREE.Vector3(0.35, 0.8, 0.9), jarak: 0.42},
    };
    type Pandang = keyof typeof PANDANG;
    let pandangAktif: Pandang = 'dada';
    function pandang(n: Pandang) {
      if (!pasien) return;
      pandangAktif = n;
      const v = PANDANG[n];
      const target = keDunia(pasien, v.titik).pos;
      const arah = v.arah.clone().normalize();
      const ujung = target.clone().addScaledVector(arah, v.jarak);
      const sph = new THREE.Spherical().setFromVector3(arah);
      orbit = {target, jarak: v.jarak, azim: sph.theta, elev: Math.PI / 2 - sph.phi, azim0: sph.theta, elev0: Math.PI / 2 - sph.phi};
      mode = 'periksa';
      mulaiTween(ujung, new THREE.Quaternion().setFromRotationMatrix(new THREE.Matrix4().lookAt(ujung, target, new THREE.Vector3(0, 1, 0))), undefined, 650);
      perbaruiUI();
    }

    const tombol = new Set<string>();
    on(window, 'keydown', (e: KeyboardEvent) => {
      if ((e.target as HTMLElement)?.closest('input,select,textarea,button')) { if (e.key !== 'Escape') return; }
      tombol.add(e.key.toLowerCase());
      if (e.key === 'Escape') { if (!ui.pilihan.hidden) tutupPilihan(); else if (mode === 'periksa') berdiri(); else jeda(); }
      if (mode === 'periksa' && /^[1-6]$/.test(e.key)) { const a = urutAlat().filter(x => alatDipegang.has(x))[Number(e.key) - 1]; if (a) pilihAlat(a); }
    });
    on(window, 'keyup', (e: KeyboardEvent) => tombol.delete(e.key.toLowerCase()));
    on(window, 'blur', () => tombol.clear());

    const kanvasEl = renderer.domElement;
    let seret: {x: number; y: number; jauh: number; id: number} | null = null;
    const jari = new Map<number, {x: number; y: number}>();
    let cubit = 0;
    on(kanvasEl, 'pointerdown', (e: PointerEvent) => {
      suara.mulai();
      jari.set(e.pointerId, {x: e.clientX, y: e.clientY});
      if (jari.size === 2) { const [a, b] = [...jari.values()]; cubit = Math.hypot(a.x - b.x, a.y - b.y); seret = null; return; }
      seret = {x: e.clientX, y: e.clientY, jauh: 0, id: e.pointerId};
      kanvasEl.setPointerCapture(e.pointerId);
    });
    on(kanvasEl, 'pointermove', (e: PointerEvent) => {
      if (jari.has(e.pointerId)) jari.set(e.pointerId, {x: e.clientX, y: e.clientY});
      if (jari.size === 2 && orbit) {
        const [a, b] = [...jari.values()]; const d = Math.hypot(a.x - b.x, a.y - b.y);
        if (cubit) orbit.jarak = Math.min(1.2, Math.max(0.18, orbit.jarak * (cubit / d))); cubit = d; return;
      }
      if (!seret || seret.id !== e.pointerId) { arahkan(e); return; }
      const dx = e.clientX - seret.x, dy = e.clientY - seret.y;
      seret.jauh += Math.abs(dx) + Math.abs(dy); seret.x = e.clientX; seret.y = e.clientY;
      if (seret.jauh < 6) return;
      ui.label.hidden = true;
      const k = e.pointerType === 'touch' ? 0.006 : 0.0042;
      if (orbit && mode === 'periksa') {
        orbit.azim = Math.min(orbit.azim0 + 1.1, Math.max(orbit.azim0 - 1.1, orbit.azim - dx * k));
        orbit.elev = Math.min(1.5, Math.max(0.02, orbit.elev + dy * k));
      } else if (!tween) {
        fp.yaw -= dx * k; fp.pitch = Math.min(1.2, Math.max(-1.3, fp.pitch - dy * k));
      }
    });
    const lepas = (e: PointerEvent) => {
      jari.delete(e.pointerId); if (jari.size < 2) cubit = 0;
      if (seret && seret.id === e.pointerId && seret.jauh < 6) klik(e);
      if (seret?.id === e.pointerId) seret = null;
    };
    on(kanvasEl, 'pointerup', lepas);
    on(kanvasEl, 'pointercancel', (e: PointerEvent) => { jari.delete(e.pointerId); seret = null; });
    on(kanvasEl, 'wheel', (e: WheelEvent) => { if (orbit && mode === 'periksa') { e.preventDefault(); orbit.jarak = Math.min(1.2, Math.max(0.18, orbit.jarak * (1 + Math.sign(e.deltaY) * 0.1))); } }, {passive: false});
    on(kanvasEl, 'pointerleave', () => { ui.label.hidden = true; });

    const raycaster = new THREE.Raycaster();
    const ndc = new THREE.Vector2();
    const sinar = (e: PointerEvent) => {
      const r = kanvasEl.getBoundingClientRect();
      ndc.set(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1);
      raycaster.setFromCamera(ndc, camera);
    };
    const terlihat = (o: THREE.Object3D) => { for (let x: THREE.Object3D | null = o; x; x = x.parent) if (!x.visible) return false; return true; };
    const kenaBenda = (e: PointerEvent) => {
      sinar(e);
      const h = raycaster.intersectObjects(ruang.interaktif, true).find(x => terlihat(x.object));
      return h && h.object.userData.aksi ? {aksi: h.object.userData.aksi as string, nama: h.object.userData.nama as string, hit: h} : null;
    };
    const kenaKulit = (e: PointerEvent) => {
      if (!pasien) return null;
      sinar(e);
      const benda = [...pasien.kulit.filter(terlihat), ...(['baju', 'celana'].map(n => pasien!.mesh(n)).filter((o): o is THREE.Object3D => !!o && terlihat(o)))];
      const h = raycaster.intersectObjects(benda, true)[0];
      if (!h) return null;
      if (!pasien.kulit.includes(h.object as THREE.SkinnedMesh)) return {tertutup: true as const};
      const c = keCm(pasien, h);
      return c ? {p: c.p, hit: h} : null;
    };
    function arahkan(e: PointerEvent) {
      if (e.pointerType === 'touch' || tween || mode === 'periksa') { if (mode === 'periksa') kanvasEl.style.cursor = 'crosshair'; return; }
      const b = kenaBenda(e);
      if (b && b.hit.distance < 6) { ui.label.textContent = b.nama; ui.label.style.transform = `translate(${e.clientX + 16}px, ${e.clientY + 14}px)`; ui.label.hidden = false; kanvasEl.style.cursor = 'pointer'; }
      else { ui.label.hidden = true; kanvasEl.style.cursor = ''; }
    }

    // ---------------- interaksi dunia ----------------
    function klik(e: PointerEvent) {
      if (fase === 'selesai' || sibuk) return;
      if (mode === 'periksa') { const k = kenaKulit(e); if (k && 'tertutup' in k) rasa('Masih tertutup baju.'); else if (k) periksa(k.p, k.hit); return; }
      const b = kenaBenda(e);
      if (!b) { tutupPilihan(); return; }
      switch (b.aksi) {
        case 'soal': if (fase === 'baca') tampilSoal(); else rasa(kasus.soal, 9000); break;
        case 'pintu': if (fase === 'masuk') masuk(); else if (fase === 'baca') rasa('Tunggu bel dulu.'); break;
        case 'ttd': if (fase === 'ttd') tandaTangan(); break;
        case 'penguji': if (fase === 'ttd') toast('Tanda tangan di daftar hadir di meja penguji.'); break;
        case 'meja-dokter': if (fase === 'station') pergiKe('mejaDokter', bukaPilihanMeja); break;
        case 'pasien':
          if (fase !== 'station') break;
          if (pasienSt.tempat === 'kursi') pergiKe('mejaDokter', bukaPilihanMeja);
          else if (posisi === 'bed') masukPeriksa(); else pergiKe('bed');
          break;
        case 'bed': if (fase === 'station') { if (posisi === 'bed' && pasienSt.tempat === 'bed') masukPeriksa(); else pergiKe('bed'); } break;
        case 'wastafel': if (fase === 'station') pergiKe('wastafel', cuciTangan); break;
        case 'sketsel': if (fase === 'station') { sketselTutup = !sketselTutup; catat('sketsel'); rasa(sketselTutup ? 'Sketsel dibentangkan menutup bed.' : 'Sketsel dilipat.'); } break;
        case 'selimut':
          if (fase !== 'station') break;
          if (pasienSt.tempat !== 'bed') { rasa('Pasien belum berbaring.'); break; }
          selimut = !selimut; if (selimut) rek.selimut = true; terapkanPasien();
          rasa(selimut ? 'Selimut menutupi tubuh bagian bawah pasien.' : 'Selimut dilipat.'); break;
        case 'ambil-stetoskop': case 'ambil-penggaris': case 'ambil-spidol': {
          if (fase !== 'station') break;
          const a = b.aksi.slice(6) as Alat;
          if (posisi !== 'mejaAlat') { pergiKe('mejaAlat', () => ambil(a)); break; }
          ambil(a); break;
        }
      }
    }
    function ambil(a: Alat) {
      alatDipegang.add(a);
      const o = ruang.alat[a as 'stetoskop' | 'penggaris' | 'spidol']; if (o) o.visible = false;
      rasa(`${NAMA_ALAT[a]} diambil.`, 2200); perbaruiUI();
    }

    // ---------------- fase: baca soal, masuk, tanda tangan ----------------
    let bacaSelesaiPada = 0;
    function tampilSoal() {
      ui.layar.innerHTML = `<div class="s3-kertas"><p class="s3-eyebrow">Station 6 · KKD 1</p><h2>${esc(kasus.judul)}</h2><p>${esc(kasus.soal)}</p><p class="s3-kecil">Waktu mengerjakan ${MENIT} menit.</p>
        <div class="s3-hitung"><span data-sisa>0:30</span><i><b data-bar></b></i></div>
        ${latihan ? '<button class="s3-tombol" type="button" data-lewati>Lewati</button>' : ''}</div>`;
      ui.layar.hidden = false;
      ui.layar.querySelector('[data-lewati]')?.addEventListener('click', () => { bacaSelesaiPada = performance.now(); });
    }
    async function bel() {
      fase = 'masuk'; ui.layar.hidden = true; ui.layar.innerHTML = '';
      suara.bel();
      await tunggu(900);
      ruang.pintu.userData.buka = true;
      await kataPenguji('Silakan masuk.', 'p_masuk');
      tujuan('Masuk lewat pintu');
      perbaruiUI();
    }
    function masuk() {
      fase = 'ttd'; tujuan('Tanda tangan di daftar hadir');
      pergiKe('penguji', async () => {
        if (penguji) tolehKepala(penguji, -10, 0);
        await kataPenguji('Selamat pagi. Silakan tanda tangan di daftar hadir dulu.', 'p_ttd');
      });
    }
    let ttdMulai = 0;
    function tandaTangan() {
      if (ttdMulai) return;
      ttdMulai = performance.now(); sibuk = true;
      const lihat = new THREE.Vector3(1.33, 0.76, 1.38);
      Object.assign(fp, arahKe(lihat, fp.pos));
      mulaiTween(fp.pos.clone(), qDariEuler(fp.pitch, fp.yaw), undefined, 500);
      rasa('Menandatangani daftar hadir…', TTD_DETIK * 1000);
    }
    async function selesaiTtd() {
      sibuk = false; ttdMulai = -1; ruang.pintu.userData.buka = false;
      ruang.interaktif.forEach(o => { if (o.userData.aksi === 'ttd') o.userData.aksi = undefined; });
      await kataPenguji('Silakan dimulai.', 'p_mulai');
      fase = 'station'; mulaiStation = performance.now(); totalJeda = 0;
      ui.jam.hidden = false; ui.jeda.hidden = false;
      tujuan('Sapa pasien di meja dokter');
      perbaruiUI();
    }

    // ---------------- dialog di meja dokter ----------------
    type Pilihan = {id: string; teks: string; jalan: () => Promise<void> | void; sudah?: boolean};
    let daftarAktif: 'meja' | 'bed' | null = null;
    function bukaPilihan(judul: string, daftar: Pilihan[]) {
      ui.pilihan.innerHTML = `<p>${esc(judul)}</p>${daftar.map((p, i) => `<button type="button" data-i="${i}" class="${p.sudah ? 'sudah' : ''}">${esc(p.teks)}</button>`).join('')}`;
      ui.pilihan.hidden = false;
      ui.pilihan.querySelectorAll<HTMLButtonElement>('[data-i]').forEach(b => b.addEventListener('click', async () => {
        if (sibuk) return;
        const p = daftar[Number(b.dataset.i)];
        const asal = daftarAktif;
        sibuk = true; ui.pilihan.classList.add('redup');
        try { await p.jalan(); } finally { sibuk = false; ui.pilihan.classList.remove('redup'); }
        if (!hidup || fase !== 'station') return;
        // formulir menutup daftar sementara; buka lagi daftar tempat pilihan tadi diambil
        if (asal === 'meja' && posisi === 'mejaDokter' && pasienSt.tempat === 'kursi') bukaPilihanMeja();
        else if (asal === 'bed' && posisi === 'bed' && pasienSt.tempat === 'bed') bukaPilihanBed();
        else tutupPilihan();
      }));
    }
    function tutupPilihan() { ui.pilihan.hidden = true; ui.pilihan.innerHTML = ''; daftarAktif = null; if (hidup) perbaruiUI(); }
    const sudahTanya = new Set<string>();
    const tanya = (id: string, dokter: string, jawab: Ucapan, setelah?: () => void) => async () => {
      catat(id); sudahTanya.add(id);
      if (['keluhan', 'oldcarts', 'riwayat', 'resume'].includes(id) && !rek.anamnesis.includes(id)) rek.anamnesis.push(id);
      setelah?.();
      await kataDokter(dokter); await kataPasien(jawab);
    };
    function bukaPilihanMeja() {
      if (fase !== 'station') return;
      if (pasienSt.tempat !== 'kursi') { tutupPilihan(); return; }
      if (!rek.temuan && !pernahSentuh) {
        daftarAktif = 'meja';
        bukaPilihan('Bicara dengan pasien', [
          {id: 'salam', teks: 'Salam dan perkenalan', sudah: rek.salam, jalan: tanya('salam', 'Selamat pagi, Pak. Saya dokter muda yang bertugas hari ini.', 'salam', () => { rek.salam = true; })},
          {id: 'identitas', teks: 'Tanyakan nama dan usia', sudah: rek.identitas, jalan: tanya('identitas', 'Boleh saya tahu nama lengkap dan usia Bapak?', 'identitas', () => { rek.identitas = true; })},
          {id: 'keluhan', teks: 'Apa keluhannya?', sudah: sudahTanya.has('keluhan'), jalan: tanya('keluhan', 'Apa yang Bapak rasakan sehingga datang ke sini?', 'keluhan')},
          {id: 'oldcarts', teks: 'Gali keluhan (OLDCARTS)', sudah: sudahTanya.has('oldcarts'), jalan: tanya('oldcarts', 'Sejak kapan, kapan munculnya, berapa lama, apa yang memperberat dan memperingan, seberapa berat?', 'oldcarts')},
          {id: 'riwayat', teks: 'Riwayat penyakit, keluarga, kebiasaan', sudah: sudahTanya.has('riwayat'), jalan: tanya('riwayat', 'Apakah Bapak punya darah tinggi, kencing manis, atau sakit jantung? Di keluarga? Merokok?', 'riwayat')},
          {id: 'resume', teks: 'Resume dan konfirmasi', sudah: sudahTanya.has('resume'), jalan: tanya('resume', 'Jadi yang Bapak alami seperti itu tadi. Apakah sudah benar, ada yang ingin ditambahkan?', 'resume')},
          {id: 'izin', teks: 'Jelaskan pemeriksaan, minta izin', sudah: rek.izin, jalan: tanya('izin', 'Saya akan memeriksa jantung Bapak: melihat, meraba, mengetuk, dan mendengarkan dada, lalu melihat pembuluh di leher. Boleh, Pak?', 'izin', () => { rek.izin = true; })},
          {id: 'berbaring', teks: 'Persilakan berbaring di bed', jalan: keBed},
        ]);
        return;
      }
      daftarAktif = 'meja';
      tujuan(rek.temuan ? '' : 'Sampaikan hasil pemeriksaan');
      bukaPilihan('Penutup', [
        {id: 'hasil', teks: 'Sampaikan hasil pemeriksaan', sudah: !!rek.temuan, jalan: formTemuan},
        {id: 'edukasi', teks: 'Beri edukasi', sudah: !!rek.edukasi, jalan: formEdukasi},
        {id: 'akhiri', teks: 'Akhiri station', jalan: () => { akhiri(false); }},
        ...(pernahSentuh && !rek.temuan ? [{id: 'bed', teks: 'Periksa lagi di bed', jalan: keBed}] : []),
      ]);
    }
    async function keBed() {
      catat('berbaring');
      await kataDokter('Mari, Pak, silakan berbaring di bed.'); await kataPasien('baik');
      await gelap(async () => { pasienSt.tempat = 'bed'; pasienSt.toleh = pasienSt.tolehTarget = 0; terapkanPasien(); });
      tutupPilihan();
      tujuan(tanganBersih ? 'Siapkan alat di meja alat' : 'Cuci tangan, lalu siapkan alat');
      perbaruiUI();
    }
    async function gelap(isi: () => Promise<void> | void) {
      ui.gelap.classList.add('tampil'); await tunggu(geraKurang() ? 10 : 450);
      await isi();
      await tunggu(geraKurang() ? 10 : 250); ui.gelap.classList.remove('tampil');
    }

    // pilihan bicara saat di bed
    function bukaPilihanBed() {
      daftarAktif = 'bed';
      bukaPilihan('Bicara dengan pasien', [
        ...(pasienSt.baju ? [{id: 'baju', teks: 'Mohon buka bajunya', jalan: async () => {
          catat('baju');
          if (!sketselTutup) rek.bukaTanpaTirai = true;
          await kataDokter('Mohon maaf, Pak, bajunya dibuka dulu, ya.'); await kataPasien('baju');
          await gelap(() => { pasienSt.baju = false; rek.bukaBaju = true; rek.berpakaian = false; terapkanPasien(); });
          if (rek.bukaTanpaTirai) toast('Bentangkan sketsel sebelum pasien membuka baju.');
        }}] : []),
        {id: 'toleh', teks: pasienSt.tolehTarget ? 'Kepalanya lurus lagi' : 'Menoleh sedikit ke kiri', jalan: async () => {
          catat('toleh');
          const ke = pasienSt.tolehTarget ? 0 : 1;
          await kataDokter(ke ? 'Pak, kepalanya menoleh sedikit ke kiri, ya.' : 'Kepalanya lurus lagi, Pak.');
          pasienSt.tolehTarget = ke; await kataPasien(ke ? 'toleh' : 'baik');
        }},
        {id: 'kembali', teks: 'Selesai: berpakaian dan duduk kembali', jalan: async () => {
          await kataDokter('Pemeriksaannya sudah selesai, Pak. Silakan berpakaian, lalu kita duduk lagi di meja.');
          await kataPasien('baik');
          await gelap(() => {
            pasienSt.baju = true; pasienSt.tempat = 'kursi'; pasienSt.tolehTarget = pasienSt.toleh = 0; selimut = false;
            rek.berpakaian = true; sketselTutup = false; stet = null; karotis = false; suara.stetoskop(null);
            mode = 'ruang'; orbit = null; terapkanPasien();
            pergiKe('bed');
          });
          await kataPasien('sudah');
          tujuan(tanganBersih ? 'Kembali ke meja dokter' : 'Cuci tangan, lalu kembali ke meja dokter');
        }},
      ]);
    }

    // ---------------- cuci tangan ----------------
    async function cuciTangan() {
      if (sibuk) return;
      catat('cuci'); sibuk = true;
      const langkah = ['Telapak dengan telapak', 'Punggung tangan', 'Sela-sela jari', 'Punggung jari', 'Ibu jari diputar', 'Ujung jari di telapak'];
      suara.gesek(geraKurang() ? 2 : 6.5, true);
      for (let i = 0; i < 6 && hidup; i++) { rasa(`Cuci tangan ${i + 1}/6 · ${langkah[i]}`, 2000); await tunggu(geraKurang() ? 300 : 1050); }
      sibuk = false; if (!hidup) return;
      if (!pernahSentuh) rek.cuciSebelum = true; else rek.cuciSetelah = true;
      tanganBersih = true;
      rasa('Tangan bersih.', 1800);
      if (pasienSt.tempat === 'bed' && !alatDipegang.has('stetoskop')) tujuan('Ambil alat di meja alat');
      else if (pasienSt.tempat === 'kursi' && pernahSentuh) tujuan('Kembali ke meja dokter');
    }

    // ---------------- mode pemeriksaan ----------------
    const urutAlat = (): Alat[] => ['lihat', 'raba', 'ketuk', 'stetoskop', 'spidol', 'penggaris'];
    function masukPeriksa() {
      if (!pasien || pasienSt.tempat !== 'bed') return;
      tutupPilihan(); pandang('dada');
      if (pasienSt.baju) toast('Minta pasien membuka baju dulu (Bicara).');
      tujuan('');
    }
    function berdiri() {
      stet = null; suara.stetoskop(null); karotis = false;
      pergiKe('bed');
    }
    function pilihAlat(a: Alat) {
      alat = a; if (a !== 'stetoskop') { stet = null; suara.stetoskop(null); }
      if (a === 'lihat') pandang(pandangAktif === 'leher' ? 'leher' : 'dada');
      perbaruiUI();
    }
    function sentuh() {
      if (!rek.cuciSebelum && !rek.sentuhTanpaCuci) { rek.sentuhTanpaCuci = true; toast('Tanganmu belum dicuci.'); }
      if (!rek.izin && !rek.sentuhTanpaIzin) {
        rek.sentuhTanpaIzin = true; toast('Belum minta izin sebelum menyentuh pasien.');
        if (!kagetSudah) { kagetSudah = true; void kataPasien('kaget'); }
      }
      pernahSentuh = true; rek.cuciSetelah = false; tanganBersih = false;
    }

    // penanda kecil di kulit: hanya bekas tindakan pemain sendiri (titik spidol, kepala stetoskop)
    const penanda = new THREE.Group(); scene.add(penanda);
    const titikGeo = new THREE.CircleGeometry(0.0035, 16);
    const tandaBatas = new Map<Batas, THREE.Mesh>();
    const tandaVena: THREE.Mesh[] = [];
    const spidolBahan = new THREE.MeshBasicMaterial({color: '#1e3f8a', depthTest: true, polygonOffset: true, polygonOffsetFactor: -2});
    const pasangTitik = (hit: THREE.Intersection) => {
      const m = new THREE.Mesh(titikGeo, spidolBahan);
      const n = hit.normal ? hit.normal.clone().transformDirection(hit.object.matrixWorld) : new THREE.Vector3(0, 1, 0);
      m.position.copy(hit.point).addScaledVector(n, 0.0015); m.lookAt(m.position.clone().add(n));
      penanda.add(m); return m;
    };
    const kepalaStet = new THREE.Group();
    { const d = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.02, 0.012, 28), new THREE.MeshStandardMaterial({color: '#d0d5d8', roughness: 0.2, metalness: 0.9})); d.position.y = 0.006; kepalaStet.add(d);
      const t = new THREE.Mesh(new THREE.TorusGeometry(0.05, 0.005, 8, 24, Math.PI), new THREE.MeshStandardMaterial({color: '#1d1f22', roughness: 0.5})); t.position.set(0, 0.06, 0); t.rotation.x = Math.PI / 2; kepalaStet.add(t); }
    kepalaStet.visible = false; scene.add(kepalaStet);
    const cincin = new THREE.Mesh(new THREE.RingGeometry(0.006, 0.009, 24), new THREE.MeshBasicMaterial({color: '#ffffff', transparent: true, opacity: 0.8, depthTest: false}));
    cincin.visible = false; scene.add(cincin);
    let cincinT = 0;
    const jejak = (hit: THREE.Intersection) => {
      const n = hit.normal ? hit.normal.clone().transformDirection(hit.object.matrixWorld) : new THREE.Vector3(0, 1, 0);
      cincin.position.copy(hit.point).addScaledVector(n, 0.002); cincin.lookAt(cincin.position.clone().add(n));
      cincin.visible = true; cincinT = performance.now();
    };

    function periksa(p: Titik, hit: THREE.Intersection) {
      const diLeher = p.y < -0.5;
      if (alat === 'lihat') {
        rasa(diLeher ? 'Amati leher kanan: cari denyut halus di atas klavikula.' : 'Amati bentuk dada, kesimetrisan, dan gerak napas.');
        return;
      }
      if (alat === 'raba') {
        sentuh(); jejak(hit);
        if (diLeher) { rasa(rabaan(p)); return; }
        tahap('palpasi');
        const h = palpasi(kasus, p);
        if (h.ictus) rek.ictusDitemukan = true;
        if (h.katup && !rek.palpasiKatup.includes(h.katup)) rek.palpasiKatup.push(h.katup);
        rasa(h.ictus || h.teks.startsWith('Ada') ? `${h.teks} ${rabaan(p)}` : `${rabaan(p)} ${h.teks}`);
        return;
      }
      if (alat === 'ketuk') {
        sentuh(); jejak(hit);
        if (diLeher) { rasa('Leher tidak diperkusi.'); return; }
        tahap('perkusi'); rek.ketukan++;
        const b = perkusi(kasus, p);
        suara.ketuk(b);
        rasa({sonor: 'Sonor', redup: 'Redup', timpani: 'Timpani', tulang: 'Ketukan di atas tulang, bunyinya tidak bisa dinilai'}[b], 1800);
        return;
      }
      if (alat === 'spidol') {
        sentuh();
        if (diLeher) {
          const hasil = tunjukVena(p);
          if (pasienSt.sudut >= 30 && pasienSt.sudut <= 60) rek.jvpSudutBenar = true;
          if (pasienSt.tolehTarget) rek.menoleh = true;
          tandaVena.push(pasangTitik(hit)); if (tandaVena.length > 4) penanda.remove(tandaVena.shift()!);
          if (hasil === 'eksterna' || hasil === 'interna') { if (!rek.vena) rek.vena = salahVena ? 'benar-setelah-salah' : 'benar'; }
          else salahVena++;
          rasa('Titik vena ditandai.', 1800);
          return;
        }
        tahap('perkusi');
        const benar = jarak(p, kasus.batas[batasAktif]) <= 2.3;
        if (benar) { if (!rek.batasBenar.includes(batasAktif)) rek.batasBenar.push(batasAktif); rek.batasSalah = rek.batasSalah.filter(b => b !== batasAktif); }
        else { rek.batasBenar = rek.batasBenar.filter(b => b !== batasAktif); if (!rek.batasSalah.includes(batasAktif)) rek.batasSalah.push(batasAktif); }
        const lama = tandaBatas.get(batasAktif); if (lama) penanda.remove(lama);
        tandaBatas.set(batasAktif, pasangTitik(hit));
        rasa(`${NAMA_BATAS[batasAktif]} ditandai.`, 1800);
        return;
      }
      if (alat === 'penggaris') {
        if (!diLeher) { rasa('Penggaris dipakai untuk mengukur JVP di leher.'); return; }
        if (pasienSt.sudut >= 30 && pasienSt.sudut <= 60) rek.jvpSudutBenar = true;
        if (pasienSt.tolehTarget) rek.menoleh = true;
        const h = Math.round(tinggiVertikal(p.y, pasienSt.sudut) * 2) / 2;
        rek.jvpUkur = h;
        rasa(`Penggaris: titik ini ${h.toFixed(1)} cm di atas angulus sterni (tegak lurus).`, 5000);
        return;
      }
      if (alat === 'stetoskop') {
        if (diLeher) { rasa('Letakkan stetoskop di dada.'); return; }
        sentuh(); tahap('auskultasi');
        if (!hangat && !rek.stetoskopDingin) { rek.stetoskopDingin = true; void kataPasien('dingin'); }
        stet = {p, area: areaKatup(p), mulai: suara.sekarang(), dikredit: false};
        const n = hit.normal ? hit.normal.clone().transformDirection(hit.object.matrixWorld) : new THREE.Vector3(0, 1, 0);
        kepalaStet.visible = true; kepalaStet.position.copy(hit.point); kepalaStet.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), n);
        const dekat = (a: Titik, skala: number) => Math.max(0, 1 - jarak(p, a) / skala);
        const umum = Math.min(1, Math.max(0.12, 1.25 - jarak(p, {x: 3, y: 13}) / 18));
        suara.stetoskop({s1: umum * (0.5 + 0.5 * dekat(kasus.ictus, 10)), s2: umum * (0.5 + 0.5 * dekat({x: 0, y: 7}, 9)), napas: 0.4 + Math.abs(p.x) / 16, bell: false});
        rasa('Mendengarkan…', 30000);
      }
    }

    // ---------------- penutup: hasil dan edukasi (di meja dokter) ----------------
    function formulir(html: string, kirim: (f: HTMLFormElement) => Promise<void>) {
      return new Promise<void>(selesai => {
        tutupPilihan();
        ui.layar.innerHTML = `<form class="s3-kartu s3-form">${html}<div class="s3-tombol-baris"><button type="button" class="s3-tombol" data-batal>Batal</button><button class="s3-tombol utama">Sampaikan</button></div></form>`;
        ui.layar.hidden = false;
        const f = ui.layar.querySelector('form')!;
        f.querySelector('[data-batal]')!.addEventListener('click', () => { ui.layar.hidden = true; ui.layar.innerHTML = ''; selesai(); });
        f.addEventListener('submit', async e => { e.preventDefault(); ui.layar.hidden = true; await kirim(f); ui.layar.innerHTML = ''; selesai(); });
      });
    }
    const formTemuan = () => formulir(`<h2>Sampaikan hasil pemeriksaan</h2>
        ${PERTANYAAN_TEMUAN.map(q => `<fieldset><legend>${esc(q.label)}</legend>${q.pilihan.map(p => `<label class="s3-opsi"><input type="radio" name="${q.id}" value="${p.id}" ${rek.temuan?.[q.id] === p.id ? 'checked' : ''} required><span>${esc(p.teks)}</span></label>`).join('')}</fieldset>`).join('')}`,
      async f => {
        const d = new FormData(f); rek.temuan = Object.fromEntries(PERTANYAAN_TEMUAN.map(q => [q.id, String(d.get(q.id) || '')]));
        const besar = rek.temuan.kesimpulan === 'kardiomegali';
        await kataDokter(besar ? 'Dari pemeriksaan, jantung Bapak kesannya membesar. Bapak perlu pemeriksaan lanjutan seperti rontgen dada, rekam jantung, dan USG jantung.' : 'Hasil pemeriksaan jantung Bapak dalam batas normal. Tapi keluhan nyeri dadanya tetap perlu diperiksa lebih lanjut, misalnya dengan rekam jantung.');
        await kataPasien('hasil');
      });
    const formEdukasi = () => formulir(`<h2>Edukasi untuk pasien</h2><p class="s3-kecil">Pilih semua yang sesuai.</p>
        <fieldset>${PILIHAN_EDUKASI.map(p => `<label class="s3-opsi"><input type="checkbox" name="e" value="${p.id}" ${rek.edukasi?.includes(p.id) ? 'checked' : ''}><span>${esc(p.teks)}</span></label>`).join('')}</fieldset>`,
      async f => {
        rek.edukasi = new FormData(f).getAll('e').map(String);
        await kataDokter('Bapak perlu menjaga pola makan, tidak merokok, rutin kontrol tekanan darah, dan kontrol ke dokter untuk pemeriksaan lanjutan.');
        await kataPasien('edukasi');
      });

    // ---------------- jeda, selesai, nilai ----------------
    function jeda() {
      if (fase === 'selesai' || fase === 'baca') return;
      jedaMulai = performance.now();
      ui.layar.innerHTML = `<div class="s3-kartu s3-jedakartu"><h2>Jeda</h2>
        <button type="button" class="s3-tombol utama besar" data-lanjut>Lanjutkan</button>
        ${fase === 'station' ? '<button type="button" class="s3-tombol" data-akhiri>Akhiri station dan lihat nilai</button>' : ''}
        <button type="button" class="s3-tombol" data-menu>Ganti pasien atau mode</button>
        <button type="button" class="s3-tombol" data-keluar>Keluar</button></div>`;
      ui.layar.hidden = false;
      const lanjut = () => { totalJeda += performance.now() - jedaMulai; jedaMulai = 0; ui.layar.hidden = true; ui.layar.innerHTML = ''; };
      ui.layar.querySelector('[data-lanjut]')!.addEventListener('click', lanjut);
      ui.layar.querySelector('[data-akhiri]')?.addEventListener('click', () => { lanjut(); akhiri(false); });
      ui.layar.querySelector('[data-menu]')!.addEventListener('click', menu);
      ui.layar.querySelector('[data-keluar]')!.addEventListener('click', keluar);
    }
    on(ui.jeda, 'click', jeda);

    async function akhiri(waktuHabis: boolean) {
      if (fase === 'selesai') return;
      fase = 'selesai'; stet = null; suara.stetoskop(null); tutupPilihan();
      rek.bajuTerbukaAkhir = !pasienSt.baju;
      ui.hotbar.hidden = ui.aksi.hidden = ui.jeda.hidden = ui.tujuan.hidden = true;
      if (waktuHabis) await kataPenguji('Waktu habis. Terima kasih, silakan keluar.', 'p_habis');
      if (!hidup) return;
      const h = nilai(rek, kasus);
      const titik = (n: number) => `<span class="s3-skor" aria-label="${n} dari 3">${[0, 1, 2].map(i => `<i class="${i < n ? 's3-penuh' : ''}"></i>`).join('')}</span>`;
      ui.layar.innerHTML = `<div class="s3-kartu s3-hasil">
        <p class="s3-eyebrow">${waktuHabis ? 'Waktu habis · ' : ''}${esc(kasus.pasien)} · ${latihan ? 'latihan' : 'ujian'}</p>
        <div class="s3-nilai"><b>${h.total}<small>/${h.maks}</small></b><span class="rating ${h.rating.toLowerCase()}">${h.rating}</span><span>${h.persen}%</span></div>
        <p class="s3-kecil">Global rating di sini perkiraan dari persentase, bukan keputusan penguji.</p>
        <h2>Pembahasan</h2><p>${esc(kasus.catatan)}</p>
        <h2>Nilai per item checklist</h2>
        <ol class="s3-item">${h.items.map(i => `<li><div><span>${i.no}. ${esc(i.teks)}</span>${titik(i.skor)}</div>${i.catatan.length ? `<ul>${i.catatan.map(c => `<li>${esc(c)}</li>`).join('')}</ul>` : ''}</li>`).join('')}</ol>
        <div class="s3-tombol-baris"><button type="button" class="s3-tombol" data-menu>Ganti pasien atau mode</button><button type="button" class="s3-tombol utama" data-ulang>Ulangi</button></div>
      </div>`;
      ui.layar.hidden = false; ui.layar.scrollTop = 0;
      ui.layar.querySelector('[data-ulang]')!.addEventListener('click', () => mainkan(kasus));
      ui.layar.querySelector('[data-menu]')!.addEventListener('click', menu);
    }

    // ---------------- HUD ----------------
    function perbaruiUI() {
      const periksaMode = mode === 'periksa' && fase === 'station';
      ui.hotbar.hidden = !periksaMode;
      if (periksaMode) {
        ui.hotbar.innerHTML = urutAlat().filter(a => alatDipegang.has(a)).map((a, i) => `<button type="button" data-alat="${a}" ${a === alat ? 'aria-pressed="true"' : ''}><kbd>${i + 1}</kbd>${NAMA_ALAT[a]}</button>`).join('');
        ui.hotbar.querySelectorAll<HTMLButtonElement>('[data-alat]').forEach(b => b.addEventListener('click', () => pilihAlat(b.dataset.alat as Alat)));
      }
      let aksi = '';
      const t = (id: string, teks: string, aktif = false) => `<button type="button" data-a="${id}" ${aktif ? 'aria-pressed="true"' : ''}>${teks}</button>`;
      if (periksaMode) {
        if (alat === 'lihat') aksi += t('v-dada', 'Atas dada', pandangAktif === 'dada') + t('v-depan', 'Dari kaki bed', pandangAktif === 'depan') + t('v-tangensial', 'Sejajar dada', pandangAktif === 'tangensial') + t('v-leher', 'Leher', pandangAktif === 'leher');
        if (alat === 'stetoskop') aksi += t('hangat', hangat ? 'Sudah hangat' : 'Hangatkan', hangat) + t('karotis', 'Raba karotis', karotis);
        if (alat === 'spidol') aksi += (['kanan', 'atas', 'bawah'] as Batas[]).map(b => t(`b-${b}`, {kanan: 'Batas kanan', atas: 'Batas atas', bawah: 'Batas kiri-bawah'}[b], batasAktif === b)).join('');
        if (alat === 'penggaris' || alat === 'spidol') aksi += t('v-leher', 'Leher', pandangAktif === 'leher') + t('v-dada', 'Dada', pandangAktif === 'dada');
        aksi += `<span class="s3-seg" aria-label="Sandaran bed">${[0, 30, 45, 60].map(s => t(`s-${s}`, `${s}°`, pasienSt.sudut === s)).join('')}</span>`;
        aksi += t('bicara', 'Bicara') + t('berdiri', 'Berdiri');
      } else if (fase === 'station' && posisi === 'bed' && pasienSt.tempat === 'bed' && mode === 'ruang') {
        aksi += t('periksa', 'Periksa pasien') + t('bicara', 'Bicara');
      } else if (fase === 'station' && duduk && pasienSt.tempat === 'kursi' && ui.pilihan.hidden) {
        aksi += t('bicara-meja', 'Bicara');
      }
      ui.aksi.innerHTML = aksi; ui.aksi.hidden = !aksi;
      ui.aksi.querySelectorAll<HTMLButtonElement>('[data-a]').forEach(b => b.addEventListener('click', () => tombolAksi(b.dataset.a!)));
    }
    function tombolAksi(id: string) {
      if (sibuk && id !== 'berdiri') return;
      if (id.startsWith('v-')) { pandang(id.slice(2) as Pandang); if (id === 'v-depan' || id === 'v-tangensial') { const j = id === 'v-depan' ? 'depan' : 'tangensial'; tahap('inspeksi'); if (!rek.inspeksi.includes(j)) rek.inspeksi.push(j); } return; }
      if (id.startsWith('b-')) { batasAktif = id.slice(2) as Batas; perbaruiUI(); return; }
      if (id.startsWith('s-')) { pasienSt.sudut = Number(id.slice(2)); catat('bed'); perbaruiUI(); setTimeout(() => { if (mode === 'periksa') pandang(pandangAktif); }, geraKurang() ? 0 : 900); return; }
      if (id === 'hangat') { if (!hangat) { hangat = true; rek.hangat = true; suara.gesek(0.9); rasa('Diafragma digosok di telapak tangan sampai hangat.', 2200); } perbaruiUI(); return; }
      if (id === 'karotis') { karotis = !karotis; if (karotis) { sentuh(); rasa('Jari kiri meraba a. carotis kanan. Denyutnya terasa bersamaan dengan S1.', 3500); } perbaruiUI(); return; }
      if (id === 'bicara') { if (ui.pilihan.hidden) bukaPilihanBed(); else tutupPilihan(); return; }
      if (id === 'bicara-meja') { bukaPilihanMeja(); perbaruiUI(); return; }
      if (id === 'berdiri') { berdiri(); return; }
      if (id === 'periksa') masukPeriksa();
    }

    // ---------------- ukuran dan loop ----------------
    const ro = new ResizeObserver(() => {
      const w = ui.kanvas.clientWidth, h = ui.kanvas.clientHeight;
      if (!w || !h) return;
      renderer.setSize(w, h, false); camera.aspect = w / h;
      camera.fov = w < h ? 74 : 62; camera.updateProjectionMatrix();
    });
    ro.observe(ui.kanvas);

    const mulaiBaca = performance.now();
    bacaSelesaiPada = mulaiBaca + BACA_DETIK * 1000;
    tampilSoal();
    let raf = 0, sebelum = performance.now();
    const tmpQ = new THREE.Quaternion();
    const loop = () => {
      raf = requestAnimationFrame(loop);
      const now = performance.now(), dt = Math.min(0.05, (now - sebelum) / 1000); sebelum = now;
      const ease = (a: number, b: number, k: number) => a + (b - a) * Math.min(1, dt * k);
      const cepat = geraKurang() ? 1000 : 3;

      // baca soal
      if (fase === 'baca') {
        const sisa = Math.max(0, (bacaSelesaiPada - now) / 1000);
        const s = ui.layar.querySelector<HTMLElement>('[data-sisa]'), b = ui.layar.querySelector<HTMLElement>('[data-bar]');
        if (s) s.textContent = mmss(Math.ceil(sisa));
        if (b) b.style.width = `${(1 - sisa / BACA_DETIK) * 100}%`;
        if (sisa <= 0) void bel();
      }
      // tanda tangan
      if (ttdMulai > 0) {
        const f = Math.min(1, (now - ttdMulai) / (TTD_DETIK * 1000));
        gambarTtd(ruang.daftarHadir.kanvas, ruang.daftarHadir.yTabel, 3, f); ruang.daftarHadir.tex.needsUpdate = true;
        if (f >= 1) void selesaiTtd();
      }
      // pintu, sketsel
      ruang.pintu.rotation.y = ease(ruang.pintu.rotation.y, ruang.pintu.userData.buka ? -1.45 : 0, cepat);
      sketselF = ease(sketselF, sketselTutup ? 1 : 0, cepat); aturSketsel(ruang.sketsel, sketselF);

      // pasien: sandaran dan toleh
      if (pasien && pasienSt.tempat === 'bed') {
        const s0 = pasienSt.sudutTampil, t0 = pasienSt.toleh;
        pasienSt.sudutTampil = ease(pasienSt.sudutTampil, pasienSt.sudut, cepat);
        pasienSt.toleh = ease(pasienSt.toleh, pasienSt.tolehTarget, cepat);
        if (Math.abs(s0 - pasienSt.sudutTampil) > 0.01 || Math.abs(t0 - pasienSt.toleh) > 0.001) terapkanPasien();
      }
      ruang.sandaran.rotation.z = -(pasienSt.sudutTampil * Math.PI) / 180;
      if (penguji && fase !== 'baca') {
        const arah = camera.position.clone().sub(penguji.tulang('head').getWorldPosition(new THREE.Vector3()));
        const yaw = Math.atan2(arah.x, arah.z) - (KURSI.penguji.yaw + Math.PI);
        const sudutBaca = Math.atan2(Math.sin(yaw), Math.cos(yaw)) * 180 / Math.PI;
        tolehKepala(penguji, fase === 'ttd' || duduk ? Math.max(-60, Math.min(60, sudutBaca)) : 25, fase === 'station' && !duduk ? 18 : 0);
      }

      // berjalan bebas
      if (mode === 'ruang' && !tween && !sibuk && fase !== 'selesai' && fase !== 'baca') {
        const maju = (+tombol.has('w') || +tombol.has('arrowup')) - (+tombol.has('s') || +tombol.has('arrowdown'));
        const samping = (+tombol.has('d') || +tombol.has('arrowright')) - (+tombol.has('a') || +tombol.has('arrowleft'));
        if (maju || samping) {
          const v = new THREE.Vector3(samping, 0, -maju).normalize().applyAxisAngle(new THREE.Vector3(0, 1, 0), fp.yaw).multiplyScalar(1.4 * dt);
          const p = fp.pos.clone().add(v); p.y = 1.6;
          const dalam = fase === 'station' || fase === 'ttd';
          p.x = Math.min(RUANG.xMax - 0.25, Math.max(RUANG.xMin + 0.25, p.x));
          p.z = dalam ? Math.min(RUANG.zMax - 0.3, Math.max(RUANG.zMin + 0.3, p.z)) : Math.max(RUANG.zMax + 0.4, Math.min(RUANG.zMax + 2.5, p.z));
          if (fase === 'masuk' && p.z < RUANG.zMax + 0.5 && Math.abs(p.x - 1.35) < 0.45) { masuk(); return; }
          const di = (q: THREE.Vector3) => ruang.rintangan.some(b => q.x > b.min.x - 0.2 && q.x < b.max.x + 0.2 && q.z > b.min.y - 0.2 && q.z < b.max.y + 0.2);
          if (!di(p)) { fp.pos.copy(p); posisi = 'bebas'; duduk = false; tutupPilihan(); perbaruiUI(); }
        }
      }

      // kamera (dibekukan oleh skrip uji lewat globalThis.__beku)
      if ((globalThis as unknown as {__beku?: boolean}).__beku) { /* kamera diatur dari luar */ } else if (tween) {
        const k = Math.min(1, (now - tween.t0) / tween.lama), s = k * k * (3 - 2 * k);
        camera.position.lerpVectors(tween.dari, tween.ke, s);
        tmpQ.slerpQuaternions(tween.qDari, tween.qKe, s); camera.quaternion.copy(tmpQ);
        if (k >= 1) { const f = tween.selesai; tween = null; if (mode === 'ruang') { const e = new THREE.Euler().setFromQuaternion(camera.quaternion, 'YXZ'); fp.yaw = e.y; fp.pitch = e.x; } f?.(); }
      } else if (orbit && mode === 'periksa') {
        camera.position.setFromSphericalCoords(orbit.jarak, Math.PI / 2 - orbit.elev, orbit.azim).add(orbit.target); camera.lookAt(orbit.target);
      } else {
        camera.position.copy(fp.pos); camera.rotation.set(fp.pitch, fp.yaw, 0, 'YXZ');
      }

      // denyut: ictus, JVP, napas (lewat shader kulit)
      suara.tick();
      const tNow = suara.sekarang(), faseD = tNow - suara.s1Terakhir, per = suara.periode;
      if (pasien) {
        const u = pasien.seragam;
        u.ictusAmp.value = 0.0028 * Math.exp(-(((faseD - 0.07) / 0.05) ** 2));
        u.napas.value = 0.0035 * Math.sin(((now / 1000) % 4) / 4 * Math.PI * 2) * (pasienSt.tempat === 'bed' ? 1 : 0.6);
        const pk = puncakJvp(kasus, pasienSt.sudutTampil);
        const jug = pasien.landmark.jugularis.y;
        const tutupKlavikula = pk.y === null && Math.sin(pasienSt.sudutTampil * Math.PI / 180) >= 0.2 && !pk.teks.includes('telinga');
        const atas = pk.y ?? (tutupKlavikula ? 0.5 : -12.5);
        const fv = ((faseD + 0.12) % per) / per;
        const gel = Math.exp(-(((fv - 0.03) / 0.05) ** 2)) + 0.7 * Math.exp(-(((fv - 0.45) / 0.07) ** 2));
        u.jvp.value.set(-0.029, jug + 0.002, jug - atas / 100, pasienSt.tempat === 'bed' && !tutupKlavikula ? 0.0022 * (0.3 + gel) : 0);
      }
      if (cincin.visible && now - cincinT > 600) cincin.visible = false;

      // stetoskop
      if (stet && !sibuk) {
        const lama = tNow - stet.mulai;
        if (!stet.dikredit && lama >= DENGAR_DETIK) {
          stet.dikredit = true;
          if (stet.area) {
            if (!rek.auskultasi.includes(stet.area)) rek.auskultasi.push(stet.area);
            if (karotis && !rek.denganKarotis.includes(stet.area)) rek.denganKarotis.push(stet.area);
          }
          const dasar = stet.area === 'aorta' || stet.area === 'pulmonal';
          rasa(stet.area ? `S1 dan S2 tunggal, reguler, ${kasus.nadi}×/menit, tidak ada bising. ${dasar ? 'S2 lebih keras.' : 'S1 lebih keras.'}` : 'Bunyi jantung terdengar samar dan jauh.', 6000);
        }
      } else if (kepalaStet.visible && !stet) kepalaStet.visible = false;

      // waktu station
      if (fase === 'station' && !jedaMulai) {
        const sisa = Math.max(0, MENIT * 60 - (now - mulaiStation - totalJeda) / 1000);
        ui.jam.textContent = mmss(sisa);
        ui.jam.classList.toggle('mepet', sisa <= 180);
        if (sisa <= 180 && !peringatan3) { peringatan3 = true; void kataPenguji('Waktu tinggal tiga menit.', 'p_3menit'); }
        if (sisa <= 0) void akhiri(true);
      }

      renderer.render(scene, camera);
    };
    raf = requestAnimationFrame(loop);

    // pegangan uji otomatis (hanya mode pengembangan)
    if ((import.meta as unknown as {env?: {DEV?: boolean}}).env?.DEV) (akar as unknown as {__s3: unknown}).__s3 = {
      rek, siap, st: pasienSt, kamera: camera, orang: () => ({pasien, penguji}), terapkan: () => terapkanPasien(),
      fase: () => fase, lewatiBaca: () => { bacaSelesaiPada = 0; }, masuk, ttd: tandaTangan, pergiKe, cuci: cuciTangan, ambil, masukPeriksa, pilihAlat, pandang,
      sketsel: (v: boolean) => { sketselTutup = v; }, selimut: () => { selimut = true; rek.selimut = true; terapkanPasien(); },
      aksi: tombolAksi, pilihMeja: bukaPilihanMeja, pilihBed: bukaPilihanBed,
      layar: (x: number, y: number) => { const v = keDunia(pasien!, {x, y}).pos.project(camera); const r = kanvasEl.getBoundingClientRect(); return {x: r.left + ((v.x + 1) / 2) * r.width, y: r.top + ((1 - v.y) / 2) * r.height}; },
    };

    camera.position.copy(fp.pos); camera.rotation.set(fp.pitch, fp.yaw, 0, 'YXZ');
    void siap.then(() => perbaruiUI());

    return {
      hentikan() {
        hidup = false; fase = 'selesai';
        cancelAnimationFrame(raf); ro.disconnect(); pembersih.forEach(f => f());
        clearTimeout(tToast); clearTimeout(tRasa);
        audioAktif?.pause(); suara.tutup();
        pasien?.buang(); penguji?.buang(); ruang.buang();
        titikGeo.dispose(); spidolBahan.dispose(); bahanProksi.dispose(); proksiPasien.geometry.dispose(); proksiPenguji.geometry.dispose();
        renderer.dispose(); renderer.domElement.remove();
        for (const e of [ui.label, ui.sub, ui.pilihan, ui.rasa, ui.aksi, ui.hotbar, ui.jam, ui.tujuan, ui.jeda]) e.hidden = true;
        ui.toast.className = 's3-toast'; ui.gelap.classList.remove('tampil');
      },
    };
  }

  menu();
  return () => { sesi?.hentikan(); sesi = null; akar.innerHTML = ''; akar.classList.remove('s3'); };
}
