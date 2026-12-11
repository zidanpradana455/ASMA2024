// Model data JoSCe: kurikulum → OSCE → stase → skill.
// Konten (pretest, materi, simulasi, rubrik) disimpan per skill agar skill yang sama
// cukup ditulis sekali dan dipakai di semua kurikulum yang memakainya.

export type CurriculumId = 'k2021' | 'k2026';
export type Mode = 'pretest' | 'materi' | 'simulasi' | 'peer' | 'sumber';
export const modes: Mode[] = ['pretest', 'materi', 'simulasi', 'peer', 'sumber'];
export const modeLabels: Record<Mode, string> = {pretest: 'Pretest', materi: 'Materi', simulasi: 'Simulasi', peer: 'Peer', sumber: 'Sumber'};

export type Skill = {
  id: string;
  title: string;
  /** Judul topik di material-stations.json yang dipetakan ke skill ini. */
  aliases?: string[];
  /** Topik gabungan (mis. video "Pemeriksaan THT") yang hanya berisi bahan pendukung. */
  umbrella?: boolean;
  note?: string;
};

export type StationSkill = {
  skill: string;
  /** Penjelasan bila hanya sebagian skill dipakai (mis. lokomotor tanpa dressing). */
  scope?: string;
};

export type Station = {
  id: string;            // slug di URL, mis. "stase-02"
  no: string;            // label tampilan, mis. "02" atau "R1"
  title: string;
  icon: string;          // kunci ikon di StationDirectory
  skills: StationSkill[];
  rest?: boolean;
  /** Bagian baru tanpa padanan di kurikulum lama. */
  newParts?: string[];
  /** Nomor stase sumber materi di arsip OSCE Fase I (Kurikulum 2021). */
  sourceStation?: number;
  /** Checklist milik stase ini (satu PDF per stase), bila sudah terbit. */
  checklist?: StationChecklistRef;
};

/** Checklist per stase: PDF asli di public/ + salinan terstruktur di content-src/<osce>/<stase>.json. */
export type StationChecklistRef = {
  /** URL PDF asli, mis. "/checklist/osce-kkd-1/stase-01.pdf". */
  pdf: string;
  /** Judul di kepala PDF. */
  title: string;
};

/** Skala penilaian rubrik. */
export type ScoringFormat = {
  id: 'checklist' | 'kts' | 'mini-osce';
  min: number;
  max: number;
  labels?: Record<number, string>;
  globalRating?: {label: string; options: {value: string; label: string}[]};
  description: string;
  /** true bila skala belum dipastikan dari checklist resmi. */
  pending?: boolean;
};

export type Osce = {
  id: string;            // slug, mis. "osce-fase-1"
  title: string;
  semester?: string;
  minutesPerStation: number;
  warnAtSecondsLeft: number;
  readingSeconds?: number;
  format: ScoringFormat;
  stations: Station[];
  summary: string;
  /** Kode stase sumber di arsip materi per angkatan, bila ada. */
  archivePhase?: string;
  /** Tahun checklist yang dipakai, ditampilkan di halaman OSCE dan peer. */
  checklistYear?: string;
};

export type Curriculum = {
  id: CurriculumId;
  year: string;
  slug: string;          // segmen URL, mis. "2021"
  cohorts: string;
  status: string;
  note: string;
  osces: Osce[];
};

/* ── Konten per skill ── */
export type ContentStatus = 'draft' | 'reviewed';

export type QuizQuestion = {id: string; question: string; options: string[]; answer: number; explanation: string};

export type MateriImage = {
  /** Path di public/, mis. /materi/<skill>/<nama>.webp */
  src: string;
  alt: string;
  caption?: string;
  /** Asal gambar, ditampilkan kecil di bawah keterangan. */
  credit?: string;
  width: number;
  height: number;
};

export type MateriTopic = {
  id: string;
  title: string;
  body: string;
  keyPoints?: string[];
  steps?: string[];
  redFlag?: boolean;
  images?: MateriImage[];
};

export type SimAspect = 'komunikasi' | 'urutan' | 'teknik' | 'interpretasi';
export const simAspects: SimAspect[] = ['komunikasi', 'urutan', 'teknik', 'interpretasi'];
export type SimChoice = {id: string; text: string; feedback: string; scores: Partial<Record<SimAspect, number>>; next: string | null; best?: boolean};
export type SimStep = {id: string; title: string; narration: string; patient?: string; choices: SimChoice[]};
export type Simulation = {id: string; title: string; intro: string; start: string; steps: SimStep[]};

export type RubricItem = {
  id: string;
  /** Nomor tercetak di checklist (mis. "7A"), bila berbeda dari urutan tampil. */
  no?: string;
  name: string;
  /** Kolom KOMPETENSI pada rubrik resmi (mis. "Pemeriksaan Lanjutan"). */
  competency?: string;
  step?: string;
  weight?: number;
  critical?: boolean;
  /** Deskriptor tiap skor, mis. {0: '...', 1: '...', 2: '...', 3: '...'} */
  descriptors?: Record<number, string>;
  /** Level skor yang dipakai baris ini bila tidak semua 0–3 (mis. [0, 3]). */
  levels?: number[];
  /** Sel deskriptor yang mencakup beberapa level sekaligus, mis. [[1, 2]]. */
  mergedLevels?: number[][];
  /** Sub-butir yang tercetak di bawah item (mis. poin edukasi). */
  points?: string[];
  /** Penjelasan prosedur dari glosarium checklist. */
  guide?: string;
};

export type RubricCase = {
  id: string;
  title: string;
  prompt: string;
  /** Diagnosis target; hanya ditampilkan untuk penguji. */
  diagnosis?: string;
  /** Hasil pemeriksaan yang dibacakan penguji; hanya ditampilkan untuk penguji. */
  findings?: string[];
  /** Panduan pasien simulasi, per bagian. */
  patient?: Record<string, string | string[]>;
  /** Catatan kompetensi untuk penguji, per id item rubrik. */
  itemNotes?: Record<string, string>;
};

export type Rubric = {
  id: string;
  title: string;
  scenario?: string;
  tasks?: string[];
  items: RubricItem[];
  cases?: RubricCase[];
  /** Asal item: checklist resmi, atau tambahan (mis. komunikasi dari slide sosialisasi). */
  source: string;
  official: boolean;
  /** Keterangan asal kasus & catatan penguji bila bukan bagian rubrik resmi. */
  casesNote?: string;
  /** OSCE yang memiliki rubrik ini (id Osce). Dipakai OSCE lain → ditandai sebagai pinjaman. */
  osce?: string;
  /** Keterangan skor tercetak di rubrik asli. Situs menampilkan versi ringkas dari ScoringFormat.labels. */
  labels?: Record<number, string>;
  /** Catatan kaki rubrik (mis. syarat fail). */
  notes?: string[];
  /** Gambaran penampilan per global rating (kunci = value opsi global rating). */
  globalGuide?: Record<string, string>;
  /** Prinsip keselamatan pasien yang tercetak di checklist. */
  safety?: {principle: string; application: string}[];
  /** Pilihan yang dicatat di lembar rekap latihan (mis. regio dilatih). */
  practice?: {label: string; options: string[]};
  /** URL PDF checklist asli. */
  pdf?: string;
};

export type SkillContent = {
  status: ContentStatus;
  reviewedBy?: string;
  pretest?: QuizQuestion[];
  materi?: {topics: MateriTopic[]; alat?: string[]};
  simulasi?: Simulation[];
  rubrics?: Rubric[];
  references?: {title: string; author?: string; year?: number; url?: string}[];
};
