// Ringkasan kurikulum untuk beranda dan scene sirkuit, diturunkan dari model OSCE.
import {curricula as model} from './osce/curricula';

export type CircuitStation = {no: string; title: string; rest?: boolean; id: string};
export type Curriculum = {
  id: 'k2021' | 'k2026';
  year: string;
  slug: string;
  cohort: string;
  osce: {name: string; meta: string; id: string}[];
  circuitName: string;
  circuitId: string;
  status: string;
  note: string;
  stations: CircuitStation[];
};

const meta = (o: (typeof model)[number]['osces'][number]) => {
  const n = o.stations.filter(s => !s.rest).length, rest = o.stations.length - n;
  return rest ? `${n} stase + ${rest} istirahat` : o.id === 'mini-osce-4' ? `${n} station` : `${n} stase`;
};

export const curricula: Curriculum[] = model.map(c => {
  const main = c.osces[0];
  return {
    id: c.id, year: c.year, slug: c.slug, cohort: c.cohorts,
    osce: c.osces.map(o => ({name: o.title, meta: meta(o), id: o.id})),
    circuitName: main.title, circuitId: main.id, status: c.status, note: c.note,
    stations: main.stations.map(s => ({no: s.no, title: s.title, rest: s.rest, id: s.id})),
  };
});

export const getCurriculum = (id: Curriculum['id']) => curricula.find(c => c.id === id)!;
