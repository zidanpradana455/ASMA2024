// Data kasus dan anatomi untuk simulasi 3D pemeriksaan jantung.
// Semua koordinat permukaan tubuh memakai sentimeter:
//   x = jarak dari garis tengah sternum (positif = sisi KIRI pasien)
//   y = jarak ke bawah dari incisura jugularis (negatif = ke arah leher/kepala)
// Angka anatomi adalah perkiraan dewasa rata-rata, cukup untuk latihan menentukan lokasi.

export type Titik = {x: number; y: number};
export type AreaKatup = 'aorta' | 'pulmonal' | 'trikuspid' | 'mitral';
export type Batas = 'kanan' | 'atas' | 'bawah';

export const BIDANG = {xMin: -18, xMax: 18, yMin: -14, yMax: 30};

/** Tinggi sela iga (SIC) pada garis parasternal, diukur dari incisura jugularis. */
export const SIC: Record<number, number> = {1: 3.5, 2: 7, 3: 10.5, 4: 14, 5: 17.5, 6: 21, 7: 24.5};
export const GARIS = {parasternal: 3.5, midklavikula: 10, aksilarisAnterior: 15};
export const ANGULUS_STERNI: Titik = {x: 0, y: 5};

export const AREA_KATUP: Record<AreaKatup, {nama: string; lokasi: string; titik: Titik}> = {
  aorta: {nama: 'Aorta', lokasi: 'SIC 2 linea parasternal dextra', titik: {x: -GARIS.parasternal, y: SIC[2]}},
  pulmonal: {nama: 'Pulmonal', lokasi: 'SIC 2 linea parasternal sinistra', titik: {x: GARIS.parasternal, y: SIC[2]}},
  trikuspid: {nama: 'Trikuspid', lokasi: 'SIC 4 linea parasternal sinistra', titik: {x: GARIS.parasternal, y: SIC[4]}},
  mitral: {nama: 'Mitral', lokasi: 'SIC 5 linea midclavicularis sinistra', titik: {x: 9, y: SIC[5]}},
};
export const URUTAN_KATUP: AreaKatup[] = ['aorta', 'pulmonal', 'trikuspid', 'mitral'];

export const NAMA_BATAS: Record<Batas, string> = {kanan: 'Batas kanan', atas: 'Batas atas', bawah: 'Batas bawah (kiri-bawah)'};

// Vena di leher kanan (x negatif = kanan pasien)
export const VJE = {atas: {x: -4.7, y: -12}, bawah: {x: -4.1, y: -0.8}}; // v. jugularis externa
export const VJI = {x: -2.9, yBawah: -0.5}; // pulsasi v. jugularis interna, di antara dua kepala m. sternocleidomastoideus
/** Selisih kedalaman (cm) antara permukaan angulus sterni dan vena di dasar leher. Penyederhanaan untuk prototipe. */
const KOREKSI_KEDALAMAN = 4.5;

/** Ucapan pasien yang punya rekaman suara. */
export type Ucapan = 'salam' | 'identitas' | 'keluhan' | 'oldcarts' | 'riwayat' | 'resume' | 'izin' | 'baik' | 'baju' | 'toleh' | 'dingin' | 'hasil' | 'edukasi' | 'kaget' | 'sudah';

export type Kasus = {
  id: string;
  judul: string;
  pasien: string;
  usia: number;
  soal: string;
  nadi: number; // denyut per menit
  ictus: Titik;
  ictusTeks: string;
  ictusKuatAngkat: boolean;
  batas: Record<Batas, Titik>;
  batasTeks: Record<Batas, string>;
  jvpCm: number; // tinggi vertikal kolom vena terhadap angulus sterni
  /** Awalan berkas suara pasien di public/sim3d/jantung/suara (mis. 'j' → j_salam.mp3). */
  suara: string;
  dialog: Record<Ucapan, string>;
  jawaban: Record<string, string>; // id pertanyaan temuan -> id pilihan yang benar
  catatan: string; // pembahasan singkat di layar hasil
};

export const KASUS: Kasus[] = [
  {
    id: 'normal',
    judul: 'Nyeri dada saat bekerja',
    pasien: 'Bapak Joko',
    usia: 42,
    soal: 'Bapak Joko, 42 tahun, buruh bangunan, mengeluh nyeri dada yang menjalar ke bahu dan lengan kiri, terutama saat bekerja. Lakukan anamnesis singkat, pemeriksaan jantung termasuk JVP, lalu sampaikan hasil dan edukasi.',
    nadi: 76,
    ictus: {x: 9, y: SIC[5]},
    ictusTeks: 'SIC 5, sedikit medial linea midclavicularis sinistra',
    ictusKuatAngkat: false,
    batas: {kanan: {x: -GARIS.parasternal, y: SIC[4]}, atas: {x: GARIS.parasternal, y: SIC[2]}, bawah: {x: 9.5, y: SIC[5]}},
    batasTeks: {kanan: 'SIC 4 linea parasternal dextra', atas: 'SIC 2 linea parasternal sinistra', bawah: 'SIC 5 linea midclavicularis sinistra'},
    jvpCm: 2,
    suara: 'j',
    dialog: {
      salam: 'Selamat pagi juga, Dok.',
      identitas: 'Nama saya Joko Santoso, Dok. Umur 42 tahun.',
      keluhan: 'Dada saya sering nyeri, Dok, seperti ketindihan. Sampai ke bahu dan lengan kiri.',
      oldcarts: 'Sudah dua minggu, Dok. Munculnya waktu angkat material, lima menitan, hilang kalau istirahat. Nyerinya kira-kira 6 dari 10.',
      riwayat: 'Tensi saya katanya agak tinggi tapi jarang kontrol. Bapak saya meninggal karena serangan jantung. Saya merokok sebungkus sehari.',
      resume: 'Iya Dok, sudah benar semua.',
      izin: 'Iya, Dok, silakan.',
      baik: 'Baik, Dok.',
      baju: 'Baik, Dok… sebentar, saya buka dulu.',
      toleh: 'Begini, Dok?',
      dingin: 'Aduh, dingin, Dok!',
      hasil: 'Oh, begitu ya, Dok. Jadi saya masih perlu diperiksa lagi?',
      edukasi: 'Baik, Dok, saya ikuti. Terima kasih, Dok.',
      kaget: 'Lho… mau diperiksa apa, Dok?',
      sudah: 'Sudah, Dok.',
    },
    jawaban: {bentuk: 'normal', ictus: 'sic5', batas: 'normal', bunyi: 'normal', jvp: 'normal', kesimpulan: 'normal-lanjut'},
    catatan: 'Pemeriksaan fisik jantung dan JVP dalam batas normal. Keluhan nyeri dada saat aktivitas tetap perlu pemeriksaan lanjutan (mis. EKG) walaupun pemeriksaan fisik normal.',
  },
  {
    id: 'ictus-bergeser',
    judul: 'Sesak saat naik tangga',
    pasien: 'Bapak Slamet',
    usia: 58,
    soal: 'Bapak Slamet, 58 tahun, mudah sesak saat naik tangga sejak beberapa bulan terakhir. Lakukan anamnesis singkat, pemeriksaan jantung termasuk JVP, lalu sampaikan hasil dan edukasi.',
    nadi: 88,
    ictus: {x: 13.5, y: SIC[6]},
    ictusTeks: 'SIC 6, dua jari lateral linea midclavicularis sinistra',
    ictusKuatAngkat: false,
    batas: {kanan: {x: -GARIS.parasternal, y: SIC[4]}, atas: {x: GARIS.parasternal, y: SIC[2]}, bawah: {x: 13.5, y: SIC[6]}},
    batasTeks: {kanan: 'SIC 4 linea parasternal dextra', atas: 'SIC 2 linea parasternal sinistra', bawah: 'SIC 6, dua jari lateral linea midclavicularis sinistra'},
    jvpCm: 2.5,
    suara: 's',
    dialog: {
      salam: 'Pagi, Dok.',
      identitas: 'Slamet Riyadi, Dok. Umur saya 58.',
      keluhan: 'Saya gampang ngos-ngosan, Dok, apalagi kalau naik tangga.',
      oldcarts: 'Sudah tiga bulanan, makin lama makin berat. Sekarang naik satu lantai saja harus berhenti. Tidur masih bisa pakai satu bantal.',
      riwayat: 'Saya darah tinggi sudah sepuluh tahun, Dok, obatnya sering lupa diminum. Di keluarga tidak ada sakit jantung. Sudah berhenti merokok.',
      resume: 'Betul, Dok.',
      izin: 'Iya, Dok, silakan.',
      baik: 'Baik, Dok.',
      baju: 'Baik, Dok… sebentar, saya buka dulu.',
      toleh: 'Begini, Dok?',
      dingin: 'Wah, dingin, Dok.',
      hasil: 'Jantung saya membesar, Dok? Terus saya harus bagaimana?',
      edukasi: 'Iya, Dok, saya akan rajin minum obat. Terima kasih, Dok.',
      kaget: 'Lho… mau diperiksa apa, Dok?',
      sudah: 'Sudah, Dok.',
    },
    jawaban: {bentuk: 'normal', ictus: 'sic6', batas: 'lateral', bunyi: 'normal', jvp: 'normal', kesimpulan: 'kardiomegali'},
    catatan: 'Ictus cordis bergeser ke SIC 6, dua jari lateral linea midclavicularis sinistra, dan batas kiri-bawah jantung ikut melebar: kesan pembesaran jantung. S1–S2 reguler tanpa bising, JVP normal. Perlu pemeriksaan lanjutan (foto toraks, EKG, ekokardiografi) dan rujukan.',
  },
];

export const PERTANYAAN_TEMUAN: {id: string; label: string; pilihan: {id: string; teks: string}[]}[] = [
  {id: 'bentuk', label: 'Inspeksi dada', pilihan: [
    {id: 'normal', teks: 'Bentuk normal dan simetris'},
    {id: 'barrel', teks: 'Barrel chest'},
    {id: 'asimetris', teks: 'Asimetris'},
  ]},
  {id: 'ictus', label: 'Ictus cordis', pilihan: [
    {id: 'sic5', teks: 'SIC 5, sedikit medial linea midclavicularis sinistra'},
    {id: 'sic6', teks: 'SIC 6, dua jari lateral linea midclavicularis sinistra'},
    {id: 'tidak', teks: 'Tidak teraba'},
  ]},
  {id: 'batas', label: 'Batas jantung', pilihan: [
    {id: 'normal', teks: 'Dalam batas normal'},
    {id: 'lateral', teks: 'Batas kiri-bawah melebar ke lateral'},
    {id: 'kanan', teks: 'Batas kanan melebar'},
  ]},
  {id: 'bunyi', label: 'Auskultasi', pilihan: [
    {id: 'normal', teks: 'S1–S2 reguler, tidak ada bising'},
    {id: 'sistolik', teks: 'S1–S2 reguler, ada bising sistolik'},
    {id: 'ireguler', teks: 'Irama ireguler'},
  ]},
  {id: 'jvp', label: 'JVP', pilihan: [
    {id: 'normal', teks: '≤ 3 cm di atas angulus sterni (normal)'},
    {id: 'naik', teks: '> 3 cm di atas angulus sterni (meningkat)'},
  ]},
  {id: 'kesimpulan', label: 'Kesimpulan', pilihan: [
    {id: 'normal-lanjut', teks: 'Pemeriksaan jantung normal; keluhan tetap perlu pemeriksaan lanjutan'},
    {id: 'kardiomegali', teks: 'Kesan pembesaran jantung; perlu pemeriksaan lanjutan dan rujukan'},
    {id: 'normal-pulang', teks: 'Normal, tidak perlu tindak lanjut'},
  ]},
];

export const PILIHAN_EDUKASI: {id: string; teks: string; benar: boolean}[] = [
  {id: 'gizi', teks: 'Seimbangkan gizi, kurangi garam dan lemak', benar: true},
  {id: 'rokok', teks: 'Hindari atau hentikan rokok', benar: true},
  {id: 'tensi', teks: 'Kontrol tekanan darah secara teratur', benar: true},
  {id: 'olahraga', teks: 'Olahraga teratur, jenisnya sesuai anjuran dokter', benar: true},
  {id: 'lanjut', teks: 'Pemeriksaan lanjutan dan kontrol ke dokter', benar: true},
  {id: 'igd', teks: 'Segera ke IGD bila nyeri dada lama atau sesak berat saat istirahat', benar: true},
  {id: 'tidak-kontrol', teks: 'Tidak perlu kontrol lagi', benar: false},
  {id: 'antinyeri', teks: 'Cukup minum obat pereda nyeri bila keluhan muncul', benar: false},
];

export const jarak = (a: Titik, b: Titik) => Math.hypot(a.x - b.x, a.y - b.y);

/** Titik di dalam poligon (ray casting). */
function dalam(p: Titik, poli: Titik[]) {
  let hasil = false;
  for (let i = 0, j = poli.length - 1; i < poli.length; j = i++) {
    const a = poli[i], b = poli[j];
    if ((a.y > p.y) !== (b.y > p.y) && p.x < ((b.x - a.x) * (p.y - a.y)) / (b.y - a.y) + a.x) hasil = !hasil;
  }
  return hasil;
}

/** Garis luar area redup jantung untuk kasus tertentu. */
export function bayanganJantung(k: Kasus): Titik[] {
  const kiri = k.batas.bawah.x, bawah = k.batas.bawah.y;
  return [
    {x: -1.5, y: 5.6}, {x: 3.8, y: 5.9}, {x: 4.6, y: 8.6},
    {x: kiri * 0.6, y: 11}, {x: kiri - 0.6, y: bawah - 3.5}, {x: kiri + 0.6, y: bawah}, {x: kiri - 1, y: bawah + 1.6},
    {x: 2, y: bawah + 1.8}, {x: -2.5, y: Math.max(18.5, bawah - 0.5)}, {x: -3.9, y: 16.5}, {x: -3.9, y: 9.5}, {x: -2.6, y: 6.6},
  ];
}

export type BunyiPerkusi = 'sonor' | 'redup' | 'timpani' | 'tulang';

/** Bunyi perkusi di suatu titik permukaan dada. */
export function perkusi(k: Kasus, p: Titik): BunyiPerkusi {
  if (p.y < 0) return 'tulang';
  if (dalam(p, bayanganJantung(k))) return 'redup';
  if (p.x < 0 && p.y > 18.5) return 'redup'; // hati
  if (p.x > 3 && p.y > 25) return 'timpani'; // lambung (ruang Traube)
  return 'sonor';
}

/** Teks hasil palpasi di suatu titik. */
export function palpasi(k: Kasus, p: Titik): {teks: string; ictus: boolean; katup?: AreaKatup} {
  const katup = URUTAN_KATUP.find(a => jarak(p, AREA_KATUP[a].titik) <= 2.2);
  const dIctus = jarak(p, k.ictus);
  if (dIctus <= 2) return {ictus: true, katup, teks: `Teraba pulsasi ictus cordis di bawah ujung jari, diameter ±2 cm, ${k.ictusKuatAngkat ? 'kuat angkat' : 'tidak kuat angkat'}.`};
  if (dIctus <= 4.5) return {ictus: false, katup, teks: 'Ada denyut samar di tepi jari.'};
  return {ictus: false, katup, teks: 'Tidak teraba thrill maupun heaving.'};
}

/** Area katup terdekat dalam radius toleransi. */
export function areaKatup(p: Titik, toleransi = 2.2): AreaKatup | undefined {
  return URUTAN_KATUP.find(a => jarak(p, AREA_KATUP[a].titik) <= toleransi);
}

/** Apa yang teraba ujung jari di suatu titik: dipakai untuk menghitung sela iga sendiri.
 *  Sengaja tidak menyebut nomor iga atau sela iga. */
export function rabaan(p: Titik): string {
  const ax = Math.abs(p.x);
  if (p.y < -0.6) return ax < 1.5 ? 'Teraba trakea di garis tengah leher.' : 'Teraba otot leher yang lunak.';
  if (p.y < 1.2) return ax < 2.2 ? 'Teraba lekukan di atas tulang dada (incisura jugularis).' : ax < 14 ? 'Teraba tulang selangka (klavikula).' : 'Teraba bahu.';
  if (ax < 2) {
    if (Math.abs(p.y - ANGULUS_STERNI.y) < 1.1) return 'Teraba tonjolan melintang pada tulang dada.';
    if (p.y > 25) return 'Teraba dinding perut yang lunak.';
    if (p.y > 22.5) return 'Teraba ujung bawah tulang dada yang lancip.';
    return 'Teraba tulang dada (sternum).';
  }
  // iga ke-k (k ≥ 1) melintang di y ≈ 3,5k − 1,75; sela iga di antaranya
  const batasBawah = 25 + Math.min(4, ax * 0.12);
  if (p.y > batasBawah) return ax < 10 ? 'Teraba tepi lengkung iga, di bawahnya perut yang lunak.' : 'Teraba dinding perut samping.';
  if (ax > 17) return 'Teraba iga di sisi dada, dekat ketiak.';
  const posisiIga = (p.y + 1.75) / 3.5;
  const dekat = Math.abs(posisiIga - Math.round(posisiIga)) * 3.5;
  return dekat < 0.75 ? 'Teraba tulang iga yang keras.' : 'Teraba sela iga: cekungan lunak di antara dua iga.';
}

/** Posisi (y) puncak pulsasi vena jugularis di permukaan leher untuk sudut sandaran tertentu.
 *  null = tidak ada puncak yang terlihat (vena terisi penuh, atau puncak tersembunyi di belakang klavikula). */
export function puncakJvp(k: Kasus, sudutDerajat: number): {y: number | null; teks: string} {
  const s = Math.sin((sudutDerajat * Math.PI) / 180);
  if (s < 0.2) return {y: null, teks: 'Vena leher terisi penuh sampai angulus mandibula, puncak pulsasi tidak terlihat. Naikkan sandaran bed.'};
  const y = ANGULUS_STERNI.y - (k.jvpCm + KOREKSI_KEDALAMAN) / s;
  if (y < -12.5) return {y: null, teks: 'Pulsasi terlihat sampai bawah telinga, puncaknya tidak tampak. Naikkan sandaran bed.'};
  if (y > -0.4) return {y: null, teks: 'Puncak pulsasi tersembunyi di belakang klavikula. Turunkan sandaran bed.'};
  return {y, teks: 'Pulsasi vena jugularis interna tampak di dasar leher kanan.'};
}

/** Tinggi vertikal (cm) sebuah titik di leher terhadap angulus sterni pada sudut tertentu. */
export function tinggiVertikal(yLeher: number, sudutDerajat: number) {
  return (ANGULUS_STERNI.y - yLeher) * Math.sin((sudutDerajat * Math.PI) / 180) - KOREKSI_KEDALAMAN;
}

/** Apakah titik menunjuk vena jugularis kanan (eksterna atau interna). */
export function tunjukVena(p: Titik): 'eksterna' | 'interna' | 'kiri' | null {
  if (p.y > 0.5 || p.y < -13) return null;
  if (p.x > 1) return Math.abs(p.x - 2.9) < 2 || Math.abs(p.x - 4.4) < 1.2 ? 'kiri' : null;
  const {atas, bawah} = VJE;
  const t = Math.min(1, Math.max(0, (p.y - atas.y) / (bawah.y - atas.y)));
  const xGaris = atas.x + (bawah.x - atas.x) * t;
  if (Math.abs(p.x - VJI.x) <= 1.0 && p.y >= -7 && p.y <= 0.3) return 'interna';
  if (Math.abs(p.x - xGaris) <= 0.9 && p.y >= atas.y - 0.5) return 'eksterna';
  if (Math.abs(p.x - VJI.x) <= 1.2 && p.y >= -7 && p.y <= 0.3) return 'interna';
  return null;
}
