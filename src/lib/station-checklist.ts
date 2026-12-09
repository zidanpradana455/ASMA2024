import type {Rubric, RubricCase, RubricItem} from '../data/osce/types';

// Salinan terstruktur checklist per stase (content-src/<osce>/<stase>.json), lihat README folder itu.
export type ChecklistSource = {
  station: number;
  pdf: string;
  year: string;
  title: string;
  time: string;
  tasks: string[];
  notes: string[];
  maxScore: number;
  variants?: {id: string; skill: string; label: string; heading: string}[];
  components: {no: number; title: string; note: string}[];
  items: {no: string; component: number; text: string; critical?: boolean; variant?: string; descriptors: string[]}[];
  scoreNotes?: string[];
  globalRating: Record<string, string>;
  criticalNote?: string;
  critical: {no: string; area: string; standard: string; why: string}[];
  safety: {principle: string; application: string}[];
  practice?: {label: string; options: string[]};
};

/** Satu pilihan checklist di halaman peer; `skill` menentukan pilihan mana yang dibuka dari ?skill=. */
export type StationRubric = {skill: string; label: string; rubric: Rubric};

/**
 * Mengubah checklist satu stase menjadi rubrik peer. Stase dengan pilihan pemeriksaan (mis. jantung ATAU paru)
 * menjadi satu rubrik per pilihan, masing-masing dengan butir bersama + butir pilihannya.
 * `scenarios` = skenario latihan per skill (dipinjam dari topik yang sama), dipasang sebagai `cases`.
 */
export function stationRubrics(src: ChecklistSource, opts: {osce: string; stationId: string; skills: string[]; pdfUrl: string; scenarios?: Record<string, RubricCase[] | undefined>}): StationRubric[] {
  const variants = src.variants?.length ? src.variants : [undefined];
  return variants.map(v => {
    const items = src.items.filter(it => !it.variant || it.variant === v?.id).map((it): RubricItem => {
      const comp = src.components.find(c => c.no === it.component);
      const crit = it.critical ? src.critical.find(c => c.no === it.no) : undefined;
      const heading = it.variant ? v?.heading : undefined;
      return {
        id: `i${it.no}`,
        ...(it.no !== undefined && {no: it.no}),
        name: it.text,
        ...(comp && {competency: `Komponen ${comp.no}: ${comp.title}${heading ? ` · ${heading}` : ''}`}),
        ...(it.critical && {critical: true}),
        descriptors: Object.fromEntries(it.descriptors.map((d, i) => [i, d])),
        ...(crit && {guide: `Langkah kritis, area ${crit.area}. Standar wajib: ${crit.standard} Mengapa penting: ${crit.why}`}),
      };
    });
    const skill = v?.skill || opts.skills.find(s => opts.scenarios?.[s]?.length) || opts.skills[0] || '';
    const cases = (opts.scenarios?.[skill] || []).filter(c => !/pembalut/i.test(c.id)).map(({itemNotes: _drop, ...c}) => c);
    const rubric: Rubric = {
      id: `${opts.osce}-${opts.stationId}${v ? `-${v.id.toLowerCase()}` : ''}`,
      title: `Station ${src.station}: ${src.title}${v ? ` (${v.label.toLowerCase()})` : ''}`,
      tasks: src.tasks,
      items,
      source: `Contoh checklist OSCE Semester 1 ${src.year}, station ${src.station} (dokumen belajar, bukan lembar penilaian resmi; pada ujian rincian butir disesuaikan dengan kasus, tetapi urutan dan pembagian langkahnya sama)`,
      official: true,
      osce: opts.osce,
      notes: [
        `Alokasi waktu ${src.time}.`,
        ...src.notes,
        ...(src.scoreNotes || []),
        `Skor maksimum = 3 × ${items.length} butir = ${items.length * 3}. Nilai = total skor ÷ ${items.length * 3} × 100%. Skor 0 pada langkah kritis dilaporkan kepada koordinator ujian.`,
        ...(src.criticalNote ? [src.criticalNote] : []),
      ],
      globalGuide: src.globalRating,
      safety: src.safety,
      ...(src.practice && !src.variants?.length && {practice: src.practice}),
      pdf: opts.pdfUrl,
      ...(cases.length && {cases, casesNote: `Skenario latihan dipinjam dari topik yang sama di OSCE Fase I. Tugas peserta tetap mengikuti station ini.`}),
    };
    return {skill, label: v ? `Pilihan ${v.id}: ${v.label}` : src.title, rubric};
  });
}
