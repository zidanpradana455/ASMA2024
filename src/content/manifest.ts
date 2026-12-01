import type {ContentStatus} from '../data/osce/types';
import data from './manifest.json';

// Modul konten yang tersedia per skill (diperbarui manual atau oleh skrip impor).
// Dicek oleh tests/scoring.test.ts terhadap file di src/content/skills/.
export type ManifestEntry = {status: ContentStatus; pretest?: number; materi?: number; simulasi?: number; rubrics?: number};
export const manifest = data as Record<string, ManifestEntry>;

export const hasContent = (skill: string) => !!manifest[skill];
