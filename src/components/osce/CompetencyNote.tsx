import type {ReactNode} from 'react';

// Menampilkan catatan kompetensi (teks bebas hasil ekstraksi PDF) sebagai judul, daftar, dan paragraf.
// Logika pengenalan baris sama dengan formatCompetencyDetail di JStudyC, tanpa menyuntik HTML.
const KNOWN = /^(anamnesis|keluhan|rps|rpd|rpk|riwayat penyakit|pemeriksaan fisik|pemeriksaan penunjang|diagnosis|diagnosis banding|tatalaksana|terapi|edukasi|persiapan|persiapan alat|persiapan pasien|prosedur|interpretasi|komunikasi|perilaku profesional|alat|diri|pasien|akhiran|checklist)$/i;

export function isHeading(line: string) {
  const p = line.replace(/[:.]+$/, '').trim();
  if (!p || p.length > 72 || /^(\d+[\s.)]|-)/.test(p)) return false;
  if (KNOWN.test(p)) return true;
  const letters = p.replace(/[^A-Za-zÀ-ÿ]/g, '');
  return letters.length >= 3 && p === p.toUpperCase();
}

type Block =
  | {kind: 'h'; text: string}
  | {kind: 'p'; text: string}
  | {kind: 'kv'; key: string; text: string}
  | {kind: 'ol' | 'ul'; start: number; items: string[]};

export function parseNote(text: string): Block[] {
  const blocks: Block[] = [];
  for (const raw of text.split('\n')) {
    const line = raw.trim();
    if (!line) continue;
    const ordered = line.match(/^(?:\()?(\d+)[.)]\s*(.+)$/);
    const bullet = line.match(/^-\s+(.+)$/);
    if (ordered || bullet) {
      const kind = ordered ? 'ol' : 'ul';
      const last = blocks.at(-1);
      if (last && last.kind === kind) last.items.push(ordered ? ordered[2] : bullet![1]);
      else blocks.push({kind, start: ordered ? Number(ordered[1]) : 1, items: [ordered ? ordered[2] : bullet![1]]});
      continue;
    }
    if (isHeading(line)) blocks.push({kind: 'h', text: line.replace(/[:.]+$/, '')});
    else if (/^[A-Za-zÀ-ÿ][^:]{1,38}:\s+\S/.test(line)) { const i = line.indexOf(':'); blocks.push({kind: 'kv', key: line.slice(0, i + 1), text: line.slice(i + 1)}); }
    else blocks.push({kind: 'p', text: line});
  }
  return blocks;
}

export function CompetencyNote({text}: {text: string}) {
  const out: ReactNode[] = parseNote(text).map((b, i) => {
    if (b.kind === 'h') return <h5 key={i}>{b.text}</h5>;
    if (b.kind === 'kv') return <p key={i}><strong>{b.key}</strong>{b.text}</p>;
    if (b.kind === 'p') return <p key={i}>{b.text}</p>;
    const items = b.items.map((t: string, j: number) => <li key={j}>{t}</li>);
    return b.kind === 'ol' ? <ol key={i} start={b.start}>{items}</ol> : <ul key={i}>{items}</ul>;
  });
  return <div className="cnote">{out}</div>;
}
