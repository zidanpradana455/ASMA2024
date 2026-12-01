import type {ContentStatus} from '../data/osce/types';

// Modul konten yang sudah tersedia per skill. Kosong sampai Tahap C/E mengisi konten.
// Dicek oleh tests/content.test.ts terhadap file di src/content/skills/.
export type ManifestEntry = {status: ContentStatus; pretest?: number; materi?: number; simulasi?: number; rubrics?: number};
export const manifest: Record<string, ManifestEntry> = {};

export const hasContent = (skill: string) => !!manifest[skill];
