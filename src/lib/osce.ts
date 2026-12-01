import {curricula} from '../data/osce/curricula';
import {skillById} from '../data/osce/skills';
import type {Curriculum, Mode, Osce, Skill, Station} from '../data/osce/types';
import {modes} from '../data/osce/types';
import stationIndex from '../data/material-stations.json';
import {materialPages, type Resource, type ResourceType} from './materials';

export {curricula};
export const ARCHIVE_COHORTS = ['2021', '2022', '2023', '2024'];

/* ── Pencarian ── */
export const findCurriculum = (slug?: string) => curricula.find(c => c.slug === slug);
export const findOsce = (c: Curriculum | undefined, id?: string) => c?.osces.find(o => o.id === id);
export const findStation = (o: Osce | undefined, id?: string) => o?.stations.find(s => s.id === id);
export const isMode = (m?: string): m is Mode => !!m && (modes as string[]).includes(m);
export function getSkill(id: string): Skill {
  const s = skillById.get(id);
  if (!s) throw new Error(`Skill tidak dikenal: ${id}`);
  return s;
}

/* ── URL ── */
export const curriculumPath = (c: Curriculum) => `/kurikulum/${c.slug}`;
export const sourcesPath = (c: Curriculum) => `/kurikulum/${c.slug}/sumber`;
export const oscePath = (c: Curriculum, o: Osce) => `/kurikulum/${c.slug}/${o.id}`;
export const stationPath = (c: Curriculum, o: Osce, s: Station, mode?: Mode) => `${oscePath(c, o)}/${s.id}${mode ? `/${mode}` : ''}`;

export function resolvePath(pathname: string) {
  const [, root, cur, osce, station, mode] = pathname.replace(/\/$/, '').split('/');
  if (root !== 'kurikulum') return null;
  const c = findCurriculum(cur);
  if (!c) return null;
  if (osce === 'sumber' && !station) return {c, sources: true as const};
  const o = osce ? findOsce(c, osce) : undefined;
  if (osce && !o) return null;
  const s = station ? findStation(o, station) : undefined;
  if (station && !s) return null;
  if (mode && !isMode(mode)) return null;
  return {c, o, s, mode: mode as Mode | undefined};
}

/** Nama OSCE + kurikulum, mis. "OSCE Fase I (Kurikulum 2021)". */
export function osceLabel(osceId: string) {
  for (const c of curricula) for (const o of c.osces) if (o.id === osceId) return `${o.title} (Kurikulum ${c.year})`;
  return undefined;
}
export const numberedCount = (o: Osce) => o.stations.filter(s => !s.rest).length;
export function neighbours(o: Osce, s: Station) {
  const list = o.stations.filter(x => !x.rest);
  const i = list.findIndex(x => x.id === s.id);
  return {prev: i > 0 ? list[i - 1] : undefined, next: i >= 0 && i < list.length - 1 ? list[i + 1] : undefined};
}

/* ── Sumber belajar: gabungan arsip 2021–2024 per skill ── */
export type SkillResource = Resource & {years: string[]};

const norm = (s: string) => s.normalize('NFKD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/\s+/g, ' ').trim();
const aliasToSkill = new Map<string, string>();
for (const s of skillById.values()) for (const a of s.aliases || [s.title]) aliasToSkill.set(norm(a), s.id);
export const skillForTopic = (title: string) => aliasToSkill.get(norm(title));

type Bucket = Map<string, SkillResource>;
let cache: Map<string, Bucket> | null = null;
let generalCache: SkillResource[] | null = null;

function build() {
  const bySkill = new Map<string, Bucket>();
  const general: Map<string, SkillResource> = new Map();
  const add = (bucket: Map<string, SkillResource>, r: Resource, year: string) => {
    // tautan yang sama antar angkatan digabung; bahan tanpa tautan dikelompokkan per judul + jenis
    const key = r.url ? `${r.type}|${r.url}` : `${r.type}|${norm(r.title)}|missing`;
    const hit = bucket.get(key);
    if (hit) { if (!hit.years.includes(year)) hit.years.push(year); }
    else bucket.set(key, {...r, years: [year]});
  };
  for (const year of ARCHIVE_COHORTS) {
    const page = materialPages.find(p => p.cohort === year && p.phase === 'fase-1');
    const entry = stationIndex.find(e => e.cohort === year && e.phase === 'fase-1');
    if (!page || !entry) continue;
    const res = new Map(page.resources.map(r => [r.id, r]));
    for (const station of entry.stations) for (const topic of station.topics) {
      const skill = skillForTopic(topic.title);
      if (!skill) continue;
      if (!bySkill.has(skill)) bySkill.set(skill, new Map());
      for (const id of topic.resourceIds) { const r = res.get(id); if (r) add(bySkill.get(skill)!, r, year); }
    }
    for (const id of entry.generalResourceIds) { const r = res.get(id); if (r) add(general, r, year); }
  }
  // Jika satu angkatan punya tautan, versi "belum tersedia" dari angkatan lain tidak ditampilkan.
  for (const bucket of bySkill.values()) {
    const withUrl = new Set([...bucket.values()].filter(r => r.url).map(r => r.type));
    for (const [k, r] of bucket) if (!r.url && withUrl.has(r.type)) bucket.delete(k);
  }
  cache = bySkill;
  generalCache = [...general.values()].filter(r => r.url);
}

const typeOrder: ResourceType[] = ['checklist', 'slides', 'video', 'case', 'book'];
const sortRes = (a: SkillResource, b: SkillResource) =>
  typeOrder.indexOf(a.type) - typeOrder.indexOf(b.type) || b.years.at(-1)!.localeCompare(a.years.at(-1)!);

export function skillResources(skillId: string): SkillResource[] {
  if (!cache) build();
  return [...(cache!.get(skillId)?.values() || [])].sort(sortRes);
}
export function generalResources(): SkillResource[] {
  if (!generalCache) build();
  return [...generalCache!].sort(sortRes);
}
export function stationResources(s: Station) {
  return s.skills.map(({skill, scope}) => ({skill: getSkill(skill), scope, resources: skillResources(skill)}));
}
/** Tautan checklist terbaru (angkatan paling akhir) untuk sebuah skill. */
export function latestChecklist(skillId: string) {
  return skillResources(skillId).filter(r => r.type === 'checklist' && r.url).sort((a, b) => b.years.at(-1)!.localeCompare(a.years.at(-1)!))[0];
}
