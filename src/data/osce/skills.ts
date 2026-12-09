import type {Skill} from './types';

// Satu skill = satu keterampilan yang punya checklist/materi sendiri.
// `aliases` memetakan judul topik dari arsip materi (material-stations.json).
export const skills: Skill[] = [
  // Stase 1 — Antropometri & pemeriksaan umum
  {id: 'antropometri', title: 'Antropometri'},
  {id: 'tanda-vital', title: 'Pemeriksaan tanda vital', aliases: ['Pemeriksaan Tanda Vital']},
  {id: 'tiroid', title: 'Pemeriksaan kelenjar tiroid', aliases: ['Pemeriksaan Kelenjar Tiroid', 'Pemeriksaan Tiroid & Kelenjar Limfe']},
  {id: 'anemia-limfe', title: 'Pemeriksaan anemia & kelenjar limfe', aliases: ['Pemeriksaan Anemia & Kelenjar Limfe']},
  // Stase 2 — Paru, jantung & abdomen
  {id: 'paru', title: 'Pemeriksaan paru', aliases: ['Pemeriksaan Paru']},
  {id: 'jantung', title: 'Pemeriksaan jantung', aliases: ['Pemeriksaan Jantung']},
  {id: 'abdomen', title: 'Pemeriksaan abdomen', aliases: ['Pemeriksaan Abdomen']},
  // Stase 3 — THT
  {id: 'telinga', title: 'Pemeriksaan telinga', aliases: ['Pemeriksaan Telinga']},
  {id: 'hidung', title: 'Pemeriksaan hidung', aliases: ['Pemeriksaan Hidung']},
  {id: 'tenggorok', title: 'Pemeriksaan tenggorok', aliases: ['Pemeriksaan Tenggorok']},
  {id: 'tht', title: 'Pemeriksaan THT (gabungan)', umbrella: true, aliases: ['Pemeriksaan THT', 'Pemeriksaan Hidung , Telinga, Tenggorokan']},
  // Stase 4 — Mata
  {id: 'visus-amsler', title: 'Visus & Amsler grid', aliases: ['Visus & Amsler Grid']},
  {id: 'visus-buta-warna', title: 'Visus & buta warna', aliases: ['Visus & Buta Warna']},
  {id: 'visus-gerak-bola-mata', title: 'Visus & gerak bola mata', aliases: ['Visus & Gerak Bola Mata']},
  {id: 'visus-lapang-pandang', title: 'Visus & lapang pandang', aliases: ['Visus & Lapang Pandang']},
  {id: 'mata', title: 'Pemeriksaan mata (gabungan)', umbrella: true, aliases: ['Pemeriksaan Mata']},
  // Stase 5 — Neurologi
  {id: 'saraf-kranial', title: 'Pemeriksaan saraf kranial', aliases: ['Saraf Kranial']},
  {id: 'tanda-meningeal', title: 'Tanda rangsang meningeal', aliases: ['Tanda Meningeal']},
  {id: 'gcs-batang-otak', title: 'GCS & refleks batang otak', aliases: ['GCS & Refleks Batang Otak']},
  {id: 'mmse', title: 'Pemeriksaan MMSE', aliases: ['Pemeriksaan MMSE']},
  {id: 'motorik-refleks', title: 'Kekuatan otot & refleks fisiologis', aliases: ['Kekuatan Otot & Refleks Fisiologis']},
  {id: 'neurologi', title: 'Pemeriksaan neurologi (gabungan)', umbrella: true, aliases: ['Pemeriksaan Neurologi']},
  // Stase 6–9
  {id: 'dermatologi', title: 'Pemeriksaan dermatologi', aliases: ['Pemeriksaan Dermatologi']},
  {id: 'fisik-anak', title: 'Pemeriksaan fisik anak', aliases: ['Pemeriksaan Fisik Anak']},
  {id: 'antropometri-pediatri', title: 'Antropometri pediatri', aliases: ['Antropometri Pediatri']},
  {id: 'konseling-laktasi', title: 'Konseling laktasi', aliases: ['Konseling Laktasi']},
  {id: 'vaksinasi-dewasa', title: 'Vaksinasi dewasa', aliases: ['Vaksinasi Dewasa']},
  {id: 'vaksinasi-anak', title: 'Vaksinasi anak', aliases: ['Vaksinasi Anak']},
  {id: 'teknik-injeksi', title: 'Teknik injeksi', umbrella: true, aliases: ['Teknik Injeksi']},
  {id: 'ekg', title: 'Perekaman & interpretasi EKG', aliases: ['Pemeriksaan EKG']},
  // Stase 10–14
  {id: 'baby-delivery', title: 'Pertolongan persalinan (baby delivery)', aliases: ['Baby Delivery']},
  {id: 'pap-smear', title: 'Pap smear', aliases: ['Pap Smear']},
  {id: 'antenatal-care', title: 'Antenatal care', aliases: ['Antenatal Care']},
  {id: 'bls', title: 'Bantuan hidup dasar (BLS)', aliases: ['Basic Life Support']},
  {id: 'penjahitan-kulit', title: 'Penjahitan kulit sederhana', aliases: ['Simple Skin Suturing']},
  {id: 'akses-intravena', title: 'Pemasangan jalur intravena', aliases: ['Pemasangan Jalur Intravena']},
  {id: 'lokomotor-pembalutan', title: 'Pemeriksaan lokomotor dasar, dressing & bandaging', aliases: ['Basic Locomotor Examination, Dressing, and Bandaging']},

  // Bagian baru Kurikulum 2026: dinilai di contoh checklist 2026 per stase; pretest, materi, dan simulasi menyusul
  {id: 'komunikasi-dasar', title: 'Komunikasi dasar & menjelaskan temuan', note: 'Dinilai di contoh checklist 2026 stase ini. Pretest, materi, dan simulasi menyusul.'},
  {id: 'data-gathering', title: 'Data gathering (anamnesis terarah)', note: 'Dinilai di contoh checklist 2026 stase ini. Pretest, materi, dan simulasi menyusul.'},
  {id: 'pemeriksaan-feses', title: 'Pemeriksaan feses', note: 'Dinilai di contoh checklist 2026 stase ini. Pretest, materi, dan simulasi menyusul.'},
  {id: 'radiologi-dasar', title: 'Interpretasi radiologi dasar', note: 'Dinilai di contoh checklist 2026 stase ini. Pretest, materi, dan simulasi menyusul.'},

  // Mini OSCE Semester 4 (Kurikulum 2021) — konten dipindah dari JStudyC pada Tahap C
  {id: 'abo-blood-grouping', title: 'Pemeriksaan golongan darah ABO'},
  {id: 'apusan-darah', title: 'Apusan darah tebal & tipis'},
  {id: 'ipm-abdomen-anak', title: 'IPM abdomen anak'},
  {id: 'ipm-abdomen-dewasa', title: 'IPM abdomen dewasa'},
  {id: 'ipm-kardiologi', title: 'IPM kardiologi'},
  {id: 'ipm-dermatovenerologi', title: 'IPM dermatovenerologi'},
  {id: 'ipm-paru', title: 'IPM paru'},
  {id: 'ipm-mata', title: 'IPM mata'},
  {id: 'ipm-muskuloskeletal', title: 'IPM muskuloskeletal'},
  {id: 'ipm-neurologi', title: 'IPM neurologi'},
  {id: 'ipm-tht', title: 'IPM THT'},
  {id: 'radiologi-intermediate', title: 'Interpretasi radiologi intermediate'},
  {id: 'airway-ett', title: 'Advanced airway management (ET tube)'},
];

export const skillById = new Map(skills.map(s => [s.id, s]));
