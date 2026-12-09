import type {Curriculum, ScoringFormat, Station, StationChecklistRef} from './types';

const st = (n: number, title: string, icon: string, skills: (string | {skill: string; scope?: string})[], extra: Partial<Station> = {}): Station => ({
  id: `stase-${String(n).padStart(2, '0')}`,
  no: String(n).padStart(2, '0'),
  title, icon,
  skills: skills.map(s => (typeof s === 'string' ? {skill: s} : s)),
  ...extra,
});

// Contoh checklist OSCE Semester 1 2026: PDF asli di public/checklist/osce-kkd-1, salinannya di content-src/osce-kkd-1.
const kkd = (n: number, title: string): StationChecklistRef => ({pdf: `/checklist/osce-kkd-1/stase-${String(n).padStart(2, '0')}.pdf`, title: `Contoh checklist OSCE Semester 1 2026 · Station ${n}: ${title}`});

const checklistFormat: ScoringFormat = {
  id: 'checklist', min: 0, max: 3,
  labels: {0: 'Tidak dilakukan', 1: 'Dilakukan, tapi banyak yang kurang atau salah', 2: 'Dilakukan, tapi belum sempurna', 3: 'Sempurna: lengkap, urut, dan tekniknya benar'},
  globalRating: {label: 'Global rating', options: [
    {value: 'fail', label: 'Fail'}, {value: 'borderline', label: 'Borderline'},
    {value: 'pass', label: 'Pass'}, {value: 'excellent', label: 'Excellent'},
  ]},
  description: 'Tiap item 0–3 (keterangan skor tercetak di tiap checklist); nilai = skor total ÷ skor maksimal × 100%. Penguji memberi global rating; peserta dapat dinyatakan fail bila melakukan kesalahan fatal. Sumber: checklist OSCE Fase I angkatan 2024.',
};
const ktsFormat: ScoringFormat = {
  id: 'kts', min: 0, max: 3,
  labels: {0: 'Tidak dilakukan, salah, atau membahayakan', 1: 'Kelengkapan (K) atau teknik (T) belum terpenuhi', 2: 'K dan T terpenuhi, sistematika (S) kurang', 3: 'K, T, dan S terpenuhi'},
  globalRating: {label: 'Global rating', options: [
    {value: '1', label: '1 · Gagal'}, {value: '2', label: '2 · Borderline'},
    {value: '3', label: '3 · Lulus'}, {value: '4', label: '4 · Superior'},
  ]},
  description: 'Tiap butir 0–3 berdasarkan kelengkapan (K), teknik (T), dan sistematika (S); nilai = total skor ÷ skor maksimum × 100%. Skor 0 pada langkah kritis (▲) dilaporkan kepada koordinator ujian. Penguji memberi global rating 1–4 yang terpisah dari total skor. Sumber: contoh checklist OSCE Semester 1 2026.',
};
const miniOsceFormat: ScoringFormat = {
  id: 'mini-osce', min: 0, max: 3,
  globalRating: {label: 'Global rating', options: [
    {value: 'tidak-lulus', label: 'Tidak lulus'}, {value: 'borderline', label: 'Borderline'},
    {value: 'lulus', label: 'Lulus'}, {value: 'superior', label: 'Superior'},
  ]},
  description: 'Tiap item 0–3 dengan deskriptor per skor dan bobot; penguji memberi global rating kategori.',
};

export const curricula: Curriculum[] = [
  {
    id: 'k2021', year: '2021', slug: '2021', cohorts: 'Angkatan 2021–2025',
    status: 'Checklist tersedia',
    note: 'Materi angkatan 2021–2025 sama, jadi semuanya dikumpulkan dalam satu kurikulum.',
    osces: [
      {
        id: 'osce-fase-1', title: 'OSCE Fase I', semester: 'Akhir semester 3', archivePhase: 'fase-1', checklistYear: '2024',
        minutesPerStation: 10, warnAtSecondsLeft: 180, format: checklistFormat,
        summary: '14 stase keterampilan klinis dari tiga semester pertama.',
        stations: [
          st(1, 'Antropometri & pemeriksaan umum', 'anthropometry', ['antropometri', 'tiroid', 'anemia-limfe', {skill: 'tanda-vital', scope: 'Materi pendukung: tanda vital tidak punya checklist sendiri di stase ini.'}], {sourceStation: 1}),
          st(2, 'Paru, jantung & abdomen', 'thorax', ['paru', 'jantung', 'abdomen'], {sourceStation: 2}),
          st(3, 'Telinga, hidung & tenggorok', 'ent', ['telinga', 'hidung', 'tenggorok', 'tht'], {sourceStation: 3}),
          st(4, 'Pemeriksaan mata', 'eyes', ['visus-amsler', 'visus-buta-warna', 'visus-gerak-bola-mata', 'visus-lapang-pandang', 'mata'], {sourceStation: 4}),
          // Saraf kranial dan MMSE sudah dihapus dari OSCE; checklist lama saraf kranial tetap disimpan di content-src/osce-fase-1.
          st(5, 'Pemeriksaan neurologi', 'neurology', ['tanda-meningeal', 'gcs-batang-otak', 'motorik-refleks', 'neurologi'], {sourceStation: 5}),
          st(6, 'Pemeriksaan dermatologi', 'dermatology', ['dermatologi'], {sourceStation: 6}),
          st(7, 'Pemeriksaan anak', 'pediatrics', ['fisik-anak', 'antropometri-pediatri'], {sourceStation: 7}),
          st(8, 'Laktasi & vaksinasi', 'immunization', ['konseling-laktasi', 'vaksinasi-dewasa', 'vaksinasi-anak', 'teknik-injeksi'], {sourceStation: 8}),
          st(9, 'Pemeriksaan EKG', 'ecg', ['ekg'], {sourceStation: 9}),
          st(10, 'Obstetri & ginekologi', 'obstetrics', ['baby-delivery', 'pap-smear', 'antenatal-care'], {sourceStation: 10}),
          st(11, 'Bantuan hidup dasar', 'bls', ['bls'], {sourceStation: 11}),
          st(12, 'Penjahitan kulit', 'suturing', ['penjahitan-kulit'], {sourceStation: 12}),
          st(13, 'Akses intravena', 'iv', ['akses-intravena'], {sourceStation: 13}),
          st(14, 'Lokomotor & pembalutan', 'locomotor', ['lokomotor-pembalutan'], {sourceStation: 14}),
        ],
      },
      {
        id: 'mini-osce-4', title: 'Mini OSCE Semester 4', semester: 'Semester 4',
        minutesPerStation: 12, warnAtSecondsLeft: 180, format: miniOsceFormat,
        summary: '4 station; tiap station punya beberapa rubrik yang dirotasi per sesi.',
        stations: [
          st(1, 'Apusan darah & golongan darah ABO', 'genitourinary', ['abo-blood-grouping', 'apusan-darah']),
          st(2, 'Integrated patient management', 'thorax', ['ipm-abdomen-anak', 'ipm-abdomen-dewasa', 'ipm-kardiologi', 'ipm-dermatovenerologi', 'ipm-paru', 'ipm-mata', 'ipm-muskuloskeletal', 'ipm-neurologi', 'ipm-tht']),
          st(3, 'Interpretasi radiologi intermediate', 'thorax', ['radiologi-intermediate']),
          st(4, 'Advanced life support', 'bls', ['airway-ett']),
        ],
      },
    ],
  },
  {
    id: 'k2026', year: '2026', slug: '2026', cohorts: 'Angkatan 2026',
    status: 'Contoh checklist 2026 tersedia',
    note: 'Peer memakai contoh checklist OSCE Semester 1 2026 per stase. Pretest, materi, dan simulasi memakai konten skill yang sama dengan Kurikulum 2021.',
    osces: [
      {
        id: 'osce-kkd-1', title: 'OSCE KKD 1', semester: 'Akhir semester 1 (Blok I.1–I.3)', checklistYear: '2026',
        minutesPerStation: 10, warnAtSecondsLeft: 180, readingSeconds: 30, format: ktsFormat,
        summary: '8 stase × 10 menit + 2 stase istirahat, perpindahan 30 detik, total 105 menit. 15 skill dari Blok I.1–I.3.',
        // Urutan stase istirahat di sirkuit belum diketahui; posisinya hanya untuk tampilan.
        stations: [
          st(1, 'Komunikasi + jantung/paru', 'thorax', ['jantung', 'paru', 'komunikasi-dasar'], {newParts: ['Rapport & menjelaskan temuan'], sourceStation: 2, checklist: kkd(1, 'Komunikasi dan pemeriksaan jantung atau paru normal')}),
          st(2, 'Data gathering + abdomen', 'thorax', ['abdomen', 'data-gathering'], {newParts: ['Anamnesis terarah dan gaya hidup'], sourceStation: 2, checklist: kkd(2, 'Komunikasi (penggalian data) dan pemeriksaan abdomen normal')}),
          st(3, 'Tanda vital + antropometri', 'anthropometry', ['tanda-vital', 'antropometri'], {newParts: ['Lingkar pinggang dan blanko antropometri'], sourceStation: 1, checklist: kkd(3, 'Tanda vital dan antropometri status gizi')}),
          st(4, 'Komunikasi + pemeriksaan feses', 'genitourinary', ['pemeriksaan-feses', 'komunikasi-dasar'], {newParts: ['Seluruh stase baru'], checklist: kkd(4, 'Komunikasi sederhana dan pemeriksaan feses rutin')}),
          {id: 'istirahat-1', no: 'R1', title: 'Stase istirahat', icon: 'rest', skills: [], rest: true},
          st(5, 'Komunikasi + radiologi dasar', 'thorax', ['radiologi-dasar', 'komunikasi-dasar'], {newParts: ['Seluruh stase baru'], checklist: kkd(5, 'Komunikasi sederhana dan interpretasi radiologi dasar')}),
          st(6, 'Komunikasi + lokomotor', 'locomotor', [{skill: 'lokomotor-pembalutan', scope: 'Bagian pemeriksaan lokomotor saja, tanpa dressing & bandaging'}, 'komunikasi-dasar'], {newParts: ['Saran ke pasien'], sourceStation: 14, checklist: kkd(6, 'Komunikasi sederhana dan pemeriksaan muskuloskeletal (lokomotor dasar)')}),
          st(7, 'EKG 12 sadapan + EKG normal', 'ecg', ['ekg'], {sourceStation: 9, checklist: kkd(7, 'Perekaman EKG 12 sadapan dan interpretasi EKG normal')}),
          st(8, 'BLS + AED', 'bls', ['bls'], {newParts: ['AED'], sourceStation: 11, checklist: kkd(8, 'Bantuan hidup dasar (BHD) dengan AED')}),
          {id: 'istirahat-2', no: 'R2', title: 'Stase istirahat', icon: 'rest', skills: [], rest: true},
        ],
      },
    ],
  },
];
