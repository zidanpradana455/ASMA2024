import type {QuizQuestion, Rubric, RubricItem, ScoringFormat, SimAspect, SimChoice, Simulation} from '../data/osce/types';
import {simAspects} from '../data/osce/types';

/* ── Pretest ── */
export function quizScore(questions: QuizQuestion[], answers: (number | null)[]) {
  const correct = questions.reduce((n, q, i) => n + (answers[i] === q.answer ? 1 : 0), 0);
  const total = questions.length;
  return {correct, total, pct: total ? Math.round((correct / total) * 100) : 0};
}

/* ── Simulasi bercabang ── */
export type Grade = 'A' | 'B' | 'C' | 'D';
export const gradeFor = (pct: number): Grade => (pct >= 85 ? 'A' : pct >= 70 ? 'B' : pct >= 55 ? 'C' : 'D');

/** Skor per aspek = jumlah skor pilihan ÷ skor maksimum pilihan di langkah-langkah yang dilalui. */
export function simulationResult(sim: Simulation, path: {step: string; choice: string}[]) {
  const got: Record<SimAspect, number> = {komunikasi: 0, urutan: 0, teknik: 0, interpretasi: 0};
  const max: Record<SimAspect, number> = {komunikasi: 0, urutan: 0, teknik: 0, interpretasi: 0};
  for (const {step, choice} of path) {
    const s = sim.steps.find(x => x.id === step);
    const c = s?.choices.find(x => x.id === choice);
    if (!s || !c) continue;
    for (const a of simAspects) {
      got[a] += c.scores[a] || 0;
      max[a] += Math.max(0, ...s.choices.map((x: SimChoice) => x.scores[a] || 0));
    }
  }
  const aspects = simAspects.map(a => ({aspect: a, got: got[a], max: max[a], pct: max[a] ? Math.round((got[a] / max[a]) * 100) : null}));
  const sumGot = aspects.reduce((n, a) => n + a.got, 0), sumMax = aspects.reduce((n, a) => n + a.max, 0);
  const pct = sumMax ? Math.round((sumGot / sumMax) * 100) : 0;
  return {aspects, pct, grade: gradeFor(pct)};
}

/** Validasi struktur simulasi: semua `next` menunjuk ke langkah yang ada dan semua langkah bisa dicapai. */
export function simulationProblems(sim: Simulation) {
  const ids = new Set(sim.steps.map(s => s.id));
  const problems: string[] = [];
  if (!ids.has(sim.start)) problems.push(`start "${sim.start}" tidak ada`);
  for (const s of sim.steps) for (const c of s.choices) if (c.next && !ids.has(c.next)) problems.push(`${s.id}/${c.id} → "${c.next}" tidak ada`);
  const seen = new Set<string>(), queue = [sim.start];
  while (queue.length) { const id = queue.shift()!; if (seen.has(id)) continue; seen.add(id); sim.steps.find(s => s.id === id)?.choices.forEach(c => c.next && queue.push(c.next)); }
  for (const id of ids) if (!seen.has(id)) problems.push(`langkah "${id}" tidak bisa dicapai`);
  return problems;
}

/* ── Rubrik peer ── */
/** Level skor yang bisa dipilih untuk satu item. */
export function itemLevels(item: RubricItem, format: ScoringFormat) {
  if (item.levels?.length) {
    const merged = (item.mergedLevels || []).flat();
    return [...new Set([...item.levels, ...merged])].sort((a, b) => a - b);
  }
  return Array.from({length: format.max - format.min + 1}, (_, i) => format.min + i);
}
/** Deskriptor untuk level tertentu, termasuk bila selnya digabung dengan level lain. */
export function descriptorFor(item: RubricItem, level: number) {
  if (item.descriptors?.[level]) return item.descriptors[level];
  const group = item.mergedLevels?.find(g => g.includes(level));
  return group ? item.descriptors?.[Math.min(...group)] : undefined;
}

export function rubricScore(rubric: Rubric, format: ScoringFormat, scores: Record<string, number | undefined>) {
  let got = 0, max = 0, answered = 0;
  const criticalFails: string[] = [];
  for (const item of rubric.items) {
    const w = item.weight ?? 1;
    max += w * Math.max(...itemLevels(item, format));
    const v = scores[item.id];
    if (v === undefined) continue;
    answered++;
    got += w * v;
    if (item.critical && v <= format.min) criticalFails.push(item.name);
  }
  return {got, max, answered, total: rubric.items.length, pct: max ? Math.round((got / max) * 100) : 0, criticalFails, complete: answered === rubric.items.length};
}

/* ── Timer stase: tiga bel ── */
export type BellState = 0 | 1 | 2 | 3;
/** 1 = bel mulai (waktu berjalan), 2 = sisa waktu ≤ ambang peringatan, 3 = waktu habis. */
export function bellAt(totalSec: number, leftSec: number, warnAt: number, started: boolean): BellState {
  if (!started) return 0;
  if (leftSec <= 0) return 3;
  if (leftSec <= warnAt) return 2;
  return 1;
}
/** Rekaman suara pengumuman untuk tiap bel (di public/audio/bel). Bel 2 hanya bila ambangnya tepat 3 menit. */
export function bellClip(bell: BellState, warnAt: number): string | null {
  if (bell === 1) return '/audio/bel/mulai.mp3';
  if (bell === 2) return warnAt === 180 ? '/audio/bel/sisa-3-menit.mp3' : null;
  if (bell === 3) return '/audio/bel/habis.mp3';
  return null;
}
export const BELL_CLIPS = ['/audio/bel/mulai.mp3', '/audio/bel/sisa-3-menit.mp3', '/audio/bel/habis.mp3'];
export const mmss = (s: number) => {
  const v = Math.max(0, Math.ceil(s));
  return `${String(Math.floor(v / 60)).padStart(2, '0')}:${String(v % 60).padStart(2, '0')}`;
};

/* ── Ringkasan teks untuk dibagikan ── */
export function peerSummaryText(o: {
  station: string; rubric: string; caseTitle?: string; examiner: string; candidate: string; date: string;
  score: ReturnType<typeof rubricScore>; global?: string; elapsed: string; notes: string;
  items: {no?: string; name: string; score?: number; feedback?: string}[]; max: number;
}) {
  const lines = [
    `JoSCe — Hasil peer simulation`,
    `${o.station} · ${o.rubric}${o.caseTitle ? ` · ${o.caseTitle}` : ''}`,
    `Penguji: ${o.examiner || '-'} | Peserta: ${o.candidate || '-'} | ${o.date}`,
    `Skor: ${o.score.got}/${o.score.max} (${o.score.pct}%)${o.global ? ` | Global rating: ${o.global}` : ''} | Waktu: ${o.elapsed}`,
    ...(o.score.criticalFails.length ? [`Critical item belum terpenuhi: ${o.score.criticalFails.join('; ')}`] : []),
    '',
    ...o.items.flatMap((it, i) => [`${it.no ?? i + 1}. ${it.name}: ${it.score ?? '-'}/${o.max}`, ...(it.feedback?.trim() ? [`   Feedback: ${it.feedback.trim()}`] : [])]),
    ...(o.notes.trim() ? ['', `Catatan: ${o.notes.trim()}`] : []),
  ];
  return lines.join('\n');
}
