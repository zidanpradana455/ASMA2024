import {useSyncExternalStore} from 'react';
import type {Grade} from './scoring';

// Progres belajar disimpan di browser perangkat ini. Kalau masuk dengan akun JStudyC, progres skill
// ikut disimpan ke akun (lihat sinkron.ts); riwayat peer tetap hanya di perangkat ini.
// Pretest, materi, dan simulasi dicatat per skill (skill yang sama berbagi progres lintas kurikulum);
// hasil peer simulation dicatat per stase.

export type SkillProgress = {
  pretest?: {correct: number; total: number; best: number; at: string};
  materi?: {checked: string[]; done: boolean; at: string};
  simulasi?: {best: number; grade: Grade; attempts: number; at: string};
};
export type PeerRecord = {
  id: string; at: string; stationPath: string; stationTitle: string; rubric: string; caseTitle?: string;
  examiner: string; candidate: string; got: number; max: number; pct: number; global?: string; criticalFails: string[]; elapsed: string; notes: string;
  /** Feedback penguji per item (hanya yang diisi). */
  feedback?: {name: string; text: string}[];
};
export type Progress = {v: 1; skills: Record<string, SkillProgress>; peer: PeerRecord[]};

const KEY = 'jsosce_progress_v1';
const MAX_PEER = 60;
const empty = (): Progress => ({v: 1, skills: {}, peer: []});

export function parseProgress(raw: string | null): Progress {
  if (!raw) return empty();
  try {
    const p = JSON.parse(raw);
    if (!p || p.v !== 1 || typeof p.skills !== 'object' || !Array.isArray(p.peer)) return empty();
    return {v: 1, skills: p.skills, peer: p.peer.slice(0, MAX_PEER)};
  } catch {
    return empty();
  }
}

let state: Progress = (() => { try { return parseProgress(localStorage.getItem(KEY)); } catch { return empty(); } })();
const listeners = new Set<() => void>();
const emit = () => listeners.forEach(l => l());

function save(next: Progress) {
  state = next;
  try { localStorage.setItem(KEY, JSON.stringify(next)); } catch { /* penyimpanan tidak tersedia: progres tetap berlaku selama halaman terbuka */ }
  emit();
}

if (typeof window !== 'undefined') {
  window.addEventListener('storage', e => { if (e.key === KEY) { state = parseProgress(e.newValue); emit(); } });
}

export function useProgress() {
  return useSyncExternalStore(cb => { listeners.add(cb); return () => listeners.delete(cb); }, () => state, () => state);
}

const now = () => new Date().toISOString();
const patchSkill = (id: string, patch: (p: SkillProgress) => SkillProgress) =>
  save({...state, skills: {...state.skills, [id]: patch(state.skills[id] || {})}});

export function recordPretest(skill: string, correct: number, total: number) {
  patchSkill(skill, p => ({...p, pretest: {correct, total, best: Math.max(p.pretest?.best ?? 0, total ? Math.round((correct / total) * 100) : 0), at: now()}}));
}
export function toggleMateriStep(skill: string, stepId: string) {
  patchSkill(skill, p => {
    const set = new Set(p.materi?.checked || []);
    if (set.has(stepId)) set.delete(stepId); else set.add(stepId);
    return {...p, materi: {checked: [...set], done: p.materi?.done ?? false, at: now()}};
  });
}
export function setMateriDone(skill: string, done: boolean) {
  patchSkill(skill, p => ({...p, materi: {checked: p.materi?.checked || [], done, at: now()}}));
}
export function recordSimulation(skill: string, pct: number, grade: Grade) {
  patchSkill(skill, p => ({...p, simulasi: {best: Math.max(p.simulasi?.best ?? 0, pct), grade: pct >= (p.simulasi?.best ?? -1) ? grade : p.simulasi!.grade, attempts: (p.simulasi?.attempts ?? 0) + 1, at: now()}}));
}
export function addPeerRecord(r: Omit<PeerRecord, 'id' | 'at'>) {
  const rec: PeerRecord = {...r, id: Math.random().toString(36).slice(2, 10), at: now()};
  save({...state, peer: [rec, ...state.peer].slice(0, MAX_PEER)});
  return rec;
}
export function removePeerRecord(id: string) { save({...state, peer: state.peer.filter(p => p.id !== id)}); }
export function resetProgress() { save(empty()); }

/* Sinkron akun (src/lib/sinkron.ts): hanya progres skill yang ikut ke akun; riwayat peer tetap di perangkat ini. */
export const getProgress = () => state;
export function subscribeProgress(cb: () => void) { listeners.add(cb); return () => { listeners.delete(cb); }; }
/** Ganti seluruh progres skill tanpa menyentuh riwayat peer. */
export function replaceSkills(skills: Record<string, SkillProgress>) { save({...state, skills}); }

/** Gabungkan dua catatan progres skill: per modul, yang paling baru (`at`) yang dipakai. */
export function mergeSkills(a: Record<string, SkillProgress>, b: Record<string, SkillProgress>): Record<string, SkillProgress> {
  const out: Record<string, SkillProgress> = {};
  const baru = <T extends {at: string}>(x?: T, y?: T) => (!x ? y : !y ? x : y.at > x.at ? y : x);
  for (const id of new Set([...Object.keys(a || {}), ...Object.keys(b || {})])) {
    const x = a?.[id] || {}, y = b?.[id] || {};
    const m: SkillProgress = {};
    const pretest = baru(x.pretest, y.pretest), materi = baru(x.materi, y.materi), simulasi = baru(x.simulasi, y.simulasi);
    // skor terbaik tetap yang tertinggi dari kedua catatan
    if (pretest) m.pretest = {...pretest, best: Math.max(x.pretest?.best ?? 0, y.pretest?.best ?? 0)};
    if (materi) m.materi = materi;
    if (simulasi) m.simulasi = {...simulasi, best: Math.max(x.simulasi?.best ?? 0, y.simulasi?.best ?? 0), attempts: Math.max(x.simulasi?.attempts ?? 0, y.simulasi?.attempts ?? 0)};
    if (m.pretest || m.materi || m.simulasi) out[id] = m;
  }
  return out;
}

/** Persentase kemajuan satu skill (0–100) dari modul yang tersedia. */
export function skillCompletion(p: SkillProgress | undefined, available: {pretest: boolean; materi: boolean; simulasi: boolean}) {
  const parts = [available.pretest && !!p?.pretest, available.materi && !!p?.materi?.done, available.simulasi && !!p?.simulasi];
  const total = [available.pretest, available.materi, available.simulasi].filter(Boolean).length;
  return total ? Math.round((parts.filter(Boolean).length / total) * 100) : 0;
}

/* Latihan yang terakhir dibuka, untuk tombol "Lanjutkan" di dashboard. */
const LAST = 'jsosce_terakhir';
export type LastVisit = {path: string; label: string};
export function saveLastVisit(v: LastVisit) { try { localStorage.setItem(LAST, JSON.stringify(v)); } catch { /* penyimpanan tidak tersedia */ } }
export function readLastVisit(): LastVisit | null {
  try {
    const v = JSON.parse(localStorage.getItem(LAST) || 'null');
    return typeof v?.path === 'string' && v.path.startsWith('/kurikulum/') && typeof v.label === 'string' ? v : null;
  } catch { return null; }
}
