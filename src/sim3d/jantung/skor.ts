// Penilaian simulasi 3D jantung, mengikuti 15 item checklist OSCE Pemeriksaan Jantung (skala 0–3, maks 45).
// Murni (tanpa DOM/three) supaya bisa dites.
import {AREA_KATUP, KASUS, NAMA_BATAS, PERTANYAAN_TEMUAN, PILIHAN_EDUKASI, URUTAN_KATUP, type AreaKatup, type Batas, type Kasus} from './kasus';

export type Tahap = 'inspeksi' | 'palpasi' | 'perkusi' | 'auskultasi';

export type Rekaman = {
  aksiPertama: string | null;
  salam: boolean;
  identitas: boolean;
  anamnesis: string[]; // keluhan | oldcarts | riwayat | resume
  cuciSebelum: boolean; // cuci tangan sebelum sentuhan pertama
  cuciSetelah: boolean; // cuci tangan setelah sentuhan terakhir
  sentuhTanpaCuci: boolean;
  izin: boolean;
  sentuhTanpaIzin: boolean;
  bukaBaju: boolean;
  bukaTanpaTirai: boolean;
  selimut: boolean;
  dadaSudutSalah: boolean; // memeriksa dada saat pasien masih duduk tegak
  inspeksi: ('depan' | 'tangensial')[];
  ictusDitemukan: boolean;
  palpasiKatup: AreaKatup[];
  ketukan: number;
  batasBenar: Batas[];
  batasSalah: Batas[];
  hangat: boolean;
  stetoskopDingin: boolean;
  auskultasi: AreaKatup[]; // urutan area yang didengarkan cukup lama
  denganKarotis: AreaKatup[];
  tahap: Tahap[]; // urutan pertama kali tiap tahap dilakukan
  jvpSudutBenar: boolean;
  menoleh: boolean;
  vena: 'benar' | 'benar-setelah-salah' | null;
  jvpUkur: number | null;
  temuan: Record<string, string> | null;
  edukasi: string[] | null;
  berpakaian: boolean;
  bajuTerbukaAkhir: boolean;
};

export const rekamanBaru = (): Rekaman => ({
  aksiPertama: null, salam: false, identitas: false, anamnesis: [], cuciSebelum: false, cuciSetelah: false, sentuhTanpaCuci: false,
  izin: false, sentuhTanpaIzin: false, bukaBaju: false, bukaTanpaTirai: false, selimut: false, dadaSudutSalah: false,
  inspeksi: [], ictusDitemukan: false, palpasiKatup: [], ketukan: 0, batasBenar: [], batasSalah: [], hangat: false, stetoskopDingin: false,
  auskultasi: [], denganKarotis: [], tahap: [], jvpSudutBenar: false, menoleh: false, vena: null, jvpUkur: null,
  temuan: null, edukasi: null, berpakaian: false, bajuTerbukaAkhir: false,
});

export type HasilItem = {no: number; teks: string; bagian: string; skor: number; catatan: string[]};
export type Hasil = {items: HasilItem[]; total: number; maks: number; persen: number; rating: 'FAIL' | 'BORDERLINE' | 'PASS' | 'EXCELLENT'};

const bagi = (n: number, dari: number) => Math.round((3 * n) / dari);
const batasi = (n: number) => Math.max(0, Math.min(3, n));

export function nilai(r: Rekaman, k: Kasus): Hasil {
  const items: HasilItem[] = [];
  const tambah = (teks: string, bagian: string, skor: number, catatan: string[]) => items.push({no: items.length + 1, teks, bagian, skor: batasi(skor), catatan});
  const kom = 'Komunikasi interpersonal', an = 'Anamnesis', pf = 'Pemeriksaan fisik';

  // 1
  {
    const c: string[] = [];
    if (!r.salam) c.push('Belum memberi salam dan memperkenalkan diri.');
    if (!r.identitas) c.push('Belum menanyakan identitas pasien.');
    if (r.salam && r.aksiPertama !== 'salam') c.push('Salam dan perkenalan sebaiknya menjadi hal pertama yang dilakukan.');
    const n = +r.salam + +r.identitas;
    tambah('Memberi salam, memperkenalkan diri, menanyakan identitas', kom, n === 2 ? (r.aksiPertama === 'salam' ? 3 : 2) : n, c);
  }
  // 2
  {
    const label: Record<string, string> = {keluhan: 'keluhan utama dengan pertanyaan terbuka', oldcarts: 'riwayat penyakit sekarang (OLDCARTS)', riwayat: 'riwayat dahulu, keluarga, dan gaya hidup', resume: 'resume'};
    const kurang = Object.keys(label).filter(x => !r.anamnesis.includes(x));
    const n = 4 - kurang.length;
    tambah('Eksplorasi keluhan utama dan riwayat penyakit sekarang dengan pertanyaan terbuka, lalu resume', an, n === 4 ? 3 : n === 3 ? 2 : n > 0 ? 1 : 0,
      kurang.length ? [`Belum: ${kurang.map(x => label[x]).join(', ')}.`] : []);
  }
  // 3
  {
    const c: string[] = [];
    if (!r.cuciSebelum) c.push(r.sentuhTanpaCuci ? 'Menyentuh pasien sebelum mencuci tangan.' : 'Belum mencuci tangan sebelum pemeriksaan.');
    if (!r.cuciSetelah) c.push('Belum mencuci tangan setelah pemeriksaan.');
    tambah('Mencuci tangan sebelum dan setelah pemeriksaan', pf, (r.cuciSebelum ? 2 : 0) + (r.cuciSetelah ? 1 : 0), c);
  }
  // 4
  tambah('Menjelaskan tujuan dan pemeriksaan yang akan dilakukan, lalu meminta izin', pf, !r.izin ? 0 : r.sentuhTanpaIzin ? 1 : 3,
    !r.izin ? ['Belum menjelaskan pemeriksaan dan meminta izin.'] : r.sentuhTanpaIzin ? ['Izin diminta setelah pasien sudah disentuh.'] : []);
  // 5
  {
    const c: string[] = [];
    const tirai = r.bukaBaju && !r.bukaTanpaTirai;
    if (!tirai) c.push(r.bukaTanpaTirai ? 'Baju pasien dibuka sebelum tirai ditutup.' : 'Privasi belum dijaga: tutup tirai lalu minta pasien membuka baju.');
    if (!r.selimut) c.push('Bagian tubuh yang tidak diperiksa belum ditutup selimut.');
    if (r.dadaSudutSalah) c.push('Dada diperiksa saat pasien masih duduk tegak; baringkan pasien terlebih dahulu.');
    tambah('Memposisikan pasien dengan mempertimbangkan kenyamanan', pf, +tirai + +r.selimut + +(!r.dadaSudutSalah && r.tahap.length > 0), c);
  }
  // urutan tahap inspeksi → palpasi → perkusi → auskultasi
  const urutan: Tahap[] = ['inspeksi', 'palpasi', 'perkusi', 'auskultasi'];
  const tahapAcak = r.tahap.some((t, i) => i > 0 && urutan.indexOf(t) < urutan.indexOf(r.tahap[i - 1]));
  const capUrutan = (skor: number, c: string[]) => {
    if (tahapAcak && skor === 3) { c.push('Urutan pemeriksaan tidak sistematis (inspeksi → palpasi → perkusi → auskultasi).'); return 2; }
    return skor;
  };
  // 6
  {
    const c: string[] = [];
    if (!r.inspeksi.includes('depan')) c.push('Belum mengamati bentuk dan kesimetrisan dada.');
    if (!r.inspeksi.includes('tangensial')) c.push('Belum melihat sejajar permukaan dada untuk mencari pulsasi ictus cordis.');
    tambah('Inspeksi: bentuk, kesimetrisan dada, dan pulsasi ictus cordis', pf, capUrutan(bagi(r.inspeksi.length, 2), c), c);
  }
  // 7
  {
    const c: string[] = [];
    if (!r.ictusDitemukan) c.push(`Ictus cordis belum ditemukan. Pada kasus ini letaknya di ${k.ictusTeks}.`);
    const kurang = URUTAN_KATUP.filter(a => !r.palpasiKatup.includes(a));
    if (kurang.length) c.push(`Area katup yang belum diraba: ${kurang.map(a => `${AREA_KATUP[a].nama.toLowerCase()} (${AREA_KATUP[a].lokasi})`).join(', ')}.`);
    tambah('Palpasi: ictus cordis, thrill, dan heaving di area 4 katup', pf, capUrutan(bagi(+r.ictusDitemukan + r.palpasiKatup.length, 5), c), c);
  }
  // 8
  {
    const c: string[] = [];
    const semua: Batas[] = ['kanan', 'atas', 'bawah'];
    for (const b of semua) if (!r.batasBenar.includes(b)) c.push(`${NAMA_BATAS[b]} ${r.batasSalah.includes(b) ? 'ditandai di tempat yang salah' : 'belum ditentukan'}; pada kasus ini di ${k.batasTeks[b]}.`);
    let skor = r.batasBenar.length;
    if (skor > 0 && r.ketukan < 6) { skor -= 1; c.push('Terlalu sedikit ketukan: cari batas dengan mengetuk berurutan sampai bunyi sonor berubah menjadi redup.'); }
    tambah('Perkusi: batas jantung kanan, atas, dan bawah', pf, capUrutan(skor, c), c);
  }
  // 9
  {
    const c: string[] = [];
    if (!r.hangat) c.push('Stetoskop belum dihangatkan.');
    const kurang = URUTAN_KATUP.filter(a => !r.auskultasi.includes(a));
    if (kurang.length) c.push(`Area yang belum didengarkan: ${kurang.map(a => `${AREA_KATUP[a].nama.toLowerCase()} (${AREA_KATUP[a].lokasi})`).join(', ')}.`);
    const karotis = Math.min(r.denganKarotis.length, 4) >= 3;
    if (!karotis) c.push('Auskultasi belum dilakukan sambil meraba a. carotis untuk membedakan S1 dan S2.');
    let skor = bagi(+r.hangat + (4 - kurang.length) + +karotis, 6);
    const maju = r.auskultasi.join() === URUTAN_KATUP.join(), mundur = r.auskultasi.join() === [...URUTAN_KATUP].reverse().join();
    if (skor === 3 && !maju && !mundur) { skor = 2; c.push('Dengarkan keempat area secara berurutan (aorta → pulmonal → trikuspid → mitral).'); }
    tambah('Auskultasi: S1, S2, ada/tidaknya bising, sambil meraba karotis', pf, capUrutan(skor, c), c);
  }
  // 10
  {
    const c: string[] = [];
    if (!r.jvpSudutBenar) c.push('Sandaran bed belum diatur sekitar 45° saat menilai JVP.');
    if (!r.menoleh) c.push('Pasien belum diminta menoleh ke kiri (berlawanan dari pemeriksa).');
    tambah('Memposisikan pasien semierect 45° dan menoleh ke arah berlawanan dari pemeriksa', pf, bagi(+r.jvpSudutBenar + +r.menoleh, 2), c);
  }
  // 11
  tambah('Menunjukkan lokasi vena jugularis interna/eksterna dextra', pf, r.vena === 'benar' ? 3 : r.vena ? 2 : 0,
    r.vena === 'benar' ? [] : r.vena ? ['Sempat menunjuk lokasi yang salah sebelum menemukan vena jugularis dextra.'] : ['Belum menunjukkan vena jugularis dextra.']);
  // 12
  {
    const selisih = r.jvpUkur == null ? null : Math.abs(r.jvpUkur - k.jvpCm);
    tambah('Mengukur ketinggian vertikal pulsasi vena jugularis terhadap angulus sterni', pf,
      selisih == null ? 0 : selisih <= 1 ? 3 : selisih <= 2 ? 2 : 1,
      selisih == null ? ['JVP belum diukur.'] : selisih > 1 ? [`Hasil ukur ${r.jvpUkur!.toFixed(1)} cm, seharusnya sekitar ${k.jvpCm} cm. Ukur dari puncak pulsasi tertinggi.`] : []);
  }
  // 13
  {
    const c: string[] = [];
    let benar = 0;
    for (const q of PERTANYAAN_TEMUAN) {
      const jawab = r.temuan?.[q.id], kunci = k.jawaban[q.id];
      if (jawab === kunci) benar++;
      else if (r.temuan) c.push(`${q.label}: seharusnya “${q.pilihan.find(p => p.id === kunci)?.teks}”.`);
    }
    if (!r.temuan) c.push('Hasil pemeriksaan belum disampaikan kepada pasien.');
    tambah('Menyimpulkan hasil pemeriksaan fisik dan menyampaikan kepada pasien', pf, r.temuan ? bagi(benar, PERTANYAAN_TEMUAN.length) : 0, c);
  }
  // 14
  {
    const pilih = r.edukasi || [];
    const benar = pilih.filter(id => PILIHAN_EDUKASI.find(p => p.id === id)?.benar).length;
    const salah = pilih.filter(id => !PILIHAN_EDUKASI.find(p => p.id === id)?.benar);
    const c: string[] = [];
    if (!r.edukasi) c.push('Edukasi belum diberikan.');
    for (const id of salah) c.push(`Kurang tepat: “${PILIHAN_EDUKASI.find(p => p.id === id)?.teks}”.`);
    tambah('Menyampaikan edukasi sederhana kepada pasien', 'Edukasi', r.edukasi ? Math.round((3 * Math.max(0, benar - 2 * salah.length)) / 5) : 0, c);
  }
  // 15
  {
    const c: string[] = [];
    if (r.sentuhTanpaCuci) c.push('Menyentuh pasien dengan tangan yang belum dicuci.');
    if (r.sentuhTanpaIzin) c.push('Menyentuh pasien sebelum meminta izin.');
    if (r.bukaTanpaTirai) c.push('Membuka baju pasien tanpa menjaga privasi.');
    if (r.stetoskopDingin) c.push('Menempelkan stetoskop dingin ke dada pasien.');
    if (r.bajuTerbukaAkhir) c.push('Pasien tidak dipersilakan berpakaian kembali.');
    const diperiksa = r.tahap.length > 0;
    if (!diperiksa) c.push('Belum ada pemeriksaan yang bisa dinilai.');
    tambah('Menunjukkan profesionalisme (hati-hati, kenyamanan, prioritas, hormat)', 'Perilaku profesional', diperiksa ? 3 - c.length : 0, c);
  }

  const total = items.reduce((s, x) => s + x.skor, 0), maks = items.length * 3;
  const persen = Math.round((100 * total) / maks);
  const rating = persen >= 85 ? 'EXCELLENT' : persen >= 65 ? 'PASS' : persen >= 50 ? 'BORDERLINE' : 'FAIL';
  return {items, total, maks, persen, rating};
}

/** Rekaman pemeriksaan yang sempurna untuk kasus tertentu (dipakai tes). */
export function rekamanSempurna(k: Kasus = KASUS[0]): Rekaman {
  return {
    ...rekamanBaru(), aksiPertama: 'salam', salam: true, identitas: true, anamnesis: ['keluhan', 'oldcarts', 'riwayat', 'resume'],
    cuciSebelum: true, cuciSetelah: true, izin: true, bukaBaju: true, selimut: true,
    inspeksi: ['depan', 'tangensial'], ictusDitemukan: true, palpasiKatup: [...URUTAN_KATUP], ketukan: 12, batasBenar: ['kanan', 'atas', 'bawah'],
    hangat: true, auskultasi: [...URUTAN_KATUP], denganKarotis: [...URUTAN_KATUP], tahap: ['inspeksi', 'palpasi', 'perkusi', 'auskultasi'],
    jvpSudutBenar: true, menoleh: true, vena: 'benar', jvpUkur: k.jvpCm, temuan: {...k.jawaban},
    edukasi: PILIHAN_EDUKASI.filter(p => p.benar).map(p => p.id), berpakaian: true,
  };
}
