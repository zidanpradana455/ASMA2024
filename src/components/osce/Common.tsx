import type {ReactNode} from 'react';
import {ArrowUpRight, Clock3, FileText, Play, BookOpen} from 'lucide-react';
import type {SkillResource} from '../../lib/osce';
import {resourceProvider, resourceTypes} from '../../lib/materials';

export function EmptyModule({title, children}: {title: string; children?: ReactNode}) {
  return <div className="empty-module">
    <Clock3 size={22} aria-hidden="true"/>
    <div><h3>{title}</h3>{children && <div className="empty-module-body">{children}</div>}</div>
  </div>;
}

export function DraftBanner({status}: {status: 'draft' | 'reviewed'}) {
  if (status === 'reviewed') return null;
  return <p className="draft-banner"><span>Draft</span>Konten ini belum direview asisten. Selalu cocokkan dengan checklist resmi.</p>;
}

export function ResourceRows({resources, compact}: {resources: SkillResource[]; compact?: boolean}) {
  if (!resources.length) return <p className="note">Belum ada tautan bahan belajar untuk topik ini.</p>;
  return <ul className={`res-rows ${compact ? 'compact' : ''}`}>
    {resources.map(r => <li key={`${r.type}-${r.url || r.title}`} className={r.url ? '' : 'missing'}>
      <span className="res-ico" aria-hidden="true">{r.type === 'video' ? <Play size={15}/> : r.type === 'book' ? <BookOpen size={15}/> : <FileText size={15}/>}</span>
      <span className="res-type">{r.type === 'slides' ? 'PPT' : resourceTypes[r.type]}</span>
      {r.url
        ? <a href={r.url} target="_blank" rel="noopener noreferrer">{r.title}<ArrowUpRight size={13} aria-hidden="true"/><span className="sr-only"> (buka di tab baru)</span></a>
        : <span className="res-title">{r.title} <em>· belum ada tautan</em></span>}
      <span className="res-meta">{r.url ? resourceProvider(r.url) : ''}{r.years.length ? ` · ${r.years.join(', ')}` : ''}</span>
    </li>)}
  </ul>;
}
