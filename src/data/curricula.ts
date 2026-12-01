// Ringkasan kurikulum untuk beranda dan scene sirkuit.
// Tahap B akan memperluas ini menjadi model kurikulum → OSCE → stase → skill.

export type CircuitStation = {no: string; title: string; rest?: boolean};
export type Curriculum = {
  id: 'k2021' | 'k2026';
  year: string;
  cohort: string;
  osce: {name: string; meta: string}[];
  circuitName: string;
  status: string;
  note: string;
  stations: CircuitStation[];
};

export const curricula: Curriculum[] = [
  {
    id: 'k2021',
    year: '2021',
    cohort: 'Angkatan 2021–2025',
    osce: [
      {name: 'OSCE Fase I', meta: '14 stase'},
      {name: 'Mini OSCE Semester 4', meta: '4 station · 13 rubrik'},
    ],
    circuitName: 'OSCE Fase I',
    status: 'Checklist tersedia',
    note: 'Materi angkatan 2021–2025 sama, jadi semuanya dikumpulkan dalam satu kurikulum.',
    stations: [
      'Antropometri & pemeriksaan umum', 'Paru, jantung & abdomen', 'Telinga, hidung & tenggorok',
      'Pemeriksaan mata', 'Pemeriksaan neurologi', 'Pemeriksaan dermatologi', 'Pemeriksaan anak',
      'Laktasi & vaksinasi', 'Pemeriksaan EKG', 'Obstetri & ginekologi', 'Bantuan hidup dasar',
      'Penjahitan kulit', 'Akses intravena', 'Lokomotor & pembalutan',
    ].map((title, i) => ({no: String(i + 1).padStart(2, '0'), title})),
  },
  {
    id: 'k2026',
    year: '2026',
    cohort: 'Angkatan 2026',
    osce: [{name: 'OSCE KKD 1', meta: '8 stase + 2 istirahat'}],
    circuitName: 'OSCE KKD 1',
    status: 'Checklist menyusul',
    note: 'Stase yang materinya sama memakai checklist Kurikulum 2021 sampai checklist resmi tersedia.',
    // Urutan stase istirahat di sirkuit belum diketahui; posisinya di sini hanya untuk tampilan.
    stations: [
      {no: '01', title: 'Komunikasi + jantung/paru'},
      {no: '02', title: 'Data gathering + abdomen'},
      {no: '03', title: 'Tanda vital + antropometri'},
      {no: '04', title: 'Komunikasi + pemeriksaan feses'},
      {no: 'R1', title: 'Stase istirahat', rest: true},
      {no: '05', title: 'Komunikasi + radiologi dasar'},
      {no: '06', title: 'Komunikasi + lokomotor'},
      {no: '07', title: 'EKG 12 sadapan'},
      {no: '08', title: 'BLS + AED'},
      {no: 'R2', title: 'Stase istirahat', rest: true},
    ],
  },
];

export const getCurriculum = (id: Curriculum['id']) => curricula.find(c => c.id === id)!;
