import {useRef, useState} from 'react';
import {ArrowLeft, ArrowRight, ArrowUpRight, Check} from 'lucide-react';
import type {SkillContent} from '../../data/osce/types';
import {setMateriDone, toggleMateriStep, useProgress} from '../../lib/progress';
import type {SkillResource} from '../../lib/osce';

export function MateriView({skill, materi, scope, checklist, references}: {skill: string; materi: NonNullable<SkillContent['materi']>; scope?: string; checklist?: SkillResource; references?: SkillContent['references']}) {
  const p = useProgress().skills[skill]?.materi;
  const checked = new Set(p?.checked || []);
  const {topics, alat} = materi;
  const [i, setI] = useState(0);
  const article = useRef<HTMLElement>(null);
  const t = topics[i], last = i === topics.length - 1;
  const open = (n: number) => {
    setI(n);
    const top = article.current?.getBoundingClientRect().top ?? 0;
    if (top < 0) window.scrollBy({top: top - 16, behavior: 'instant'});
    article.current?.focus({preventScroll: true});
  };
  return <div className="materi">
    <nav className="pane materi-daftar" aria-label="Daftar isi">
      <ol>{topics.map((x, n) => <li key={x.id}><button aria-current={n === i ? 'true' : undefined} onClick={() => open(n)}>{x.title}</button></li>)}</ol>
      {checklist && <a className="text-link" href={checklist.url} target="_blank" rel="noopener noreferrer">Checklist resmi {checklist.years.at(-1)}<ArrowUpRight size={18} aria-hidden="true"/><span className="sr-only"> (buka di tab baru)</span></a>}
    </nav>
    <article className="pane isi" ref={article} tabIndex={-1}>
      <p className="soft">Bagian {i + 1} dari {topics.length}</p>
      <h2>{t.title}</h2>
      {scope && i === 0 && <p className="soft">{scope}</p>}
      {i === 0 && alat && alat.length > 0 && <><h3>Alat dan bahan</h3><ul className="poin">{alat.map(a => <li key={a}>{a}</li>)}</ul></>}
      {!!t.steps?.length && <><h3>Langkah</h3><div className="centang">{t.steps.map((s, n) => {
        const id = `${t.id}:${n}`;
        return <label key={id}><input type="checkbox" checked={checked.has(id)} onChange={() => toggleMateriStep(skill, id)}/><span>{s}</span></label>;
      })}</div></>}
      {!!t.keyPoints?.length && <><h3>{t.redFlag ? 'Yang sering terlewat' : 'Poin penting'}</h3><ul className="poin">{t.keyPoints.map(k => <li key={k}>{k}</li>)}</ul></>}
      {!!t.images?.length && <><h3>Gambar</h3><div className="materi-gambar">{t.images.map(g => <figure key={g.src}>
        <a href={g.src} target="_blank" rel="noopener noreferrer" title="Buka gambar ukuran penuh"><img src={g.src} alt={g.alt} width={g.width} height={g.height} loading="lazy" decoding="async"/><span className="sr-only"> (buka gambar ukuran penuh di tab baru)</span></a>
        {(g.caption || g.credit) && <figcaption>{g.caption}{g.credit && <small>{g.credit}</small>}</figcaption>}
      </figure>)}</div></>}
      <h3>Penjelasan</h3>
      {t.body.split('\n\n').map((para, n) => <p key={n}>{para}</p>)}
      {last && references && references.length > 0 && <><h3>Sumber penulisan</h3><ul className="poin">{references.map(r => <li key={r.title}>
        {r.url ? <a href={r.url} target="_blank" rel="noopener noreferrer">{r.title}<span className="sr-only"> (buka di tab baru)</span></a> : r.title}{r.author ? `, ${r.author}` : ''}{r.year ? ` (${r.year})` : ''}
      </li>)}</ul></>}
      <div className="materi-nav">
        {i > 0 ? <button className="btn" onClick={() => open(i - 1)}><ArrowLeft size={20} aria-hidden="true"/>Sebelumnya</button> : <span/>}
        {!last ? <button className="btn btn-primary" onClick={() => open(i + 1)}>Berikutnya<ArrowRight size={20} aria-hidden="true"/></button>
          : <button className={`btn ${p?.done ? '' : 'btn-primary'}`} onClick={() => setMateriDone(skill, !p?.done)}><Check size={20} aria-hidden="true"/>{p?.done ? 'Tandai belum selesai' : 'Tandai selesai'}</button>}
      </div>
    </article>
  </div>;
}
