import type {Osce, Station} from '../data/osce/types';
import {stationRubrics, type ChecklistSource, type StationRubric} from '../lib/station-checklist';

// Checklist per stase dibaca langsung dari salinannya di content-src/<osce>/<stase>.json (dimuat saat dibutuhkan).
const sources = import.meta.glob<{default: ChecklistSource}>('../../content-src/*/stase-*.json');

export async function loadStationRubrics(osce: Osce, station: Station): Promise<StationRubric[] | null> {
  const load = station.checklist && sources[`../../content-src/${osce.id}/${station.id}.json`];
  if (!load) return null;
  const [{default: src}, {peerScenarios}] = await Promise.all([load(), import('../data/osce/peer-scenarios')]);
  return stationRubrics(src, {osce: osce.id, stationId: station.id, skills: station.skills.map(x => x.skill), pdfUrl: station.checklist!.pdf, scenarios: peerScenarios});
}
