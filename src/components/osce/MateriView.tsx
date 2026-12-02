import {AlertTriangle, ArrowUpRight, Check} from 'lucide-react';
import type {SkillContent} from '../../data/osce/types';
import {setMateriDone, toggleMateriStep, useProgress} from '../../lib/progress';
import type {SkillResource} from '../../lib/osce';

export function MateriView({skill, materi, checklist, references}: {skill: string; materi: NonNullable<SkillContent['materi']>; checklist?: SkillResource; references?: SkillContent['references']}) {
  const p = useProgress().skills[skill]?.materi;
  const checked = new Set(p?.checked || []);
  const allSteps = materi.topics.flatMap(t => (t.steps || []).map((_, i) => `${t.id}:${i}`));
  const doneSteps = allSteps.filter(id => checked.has(id)).length;
  return <div className="materi">
    <div className="materi-top">
      {allSteps.length > 0 && <span className="mono-label">{doneSteps}/{allSteps.length} langkah dicentang</span>}
      {checklist && <a className="text-link" href={checklist.url} target="_blank" rel="noopener noreferrer">Checklist resmi ({checklist.years.at(-1)}) <ArrowUpRight size={15}/><span className="sr-only"> (buka di tab baru)</span></a>}
    </div>
    {materi.topics.map(t => <section key={t.id} className={`materi-topic ${t.redFlag ? 'red' : ''}`} aria-labelledby={`mt-${t.id}`}>
      <h3 id={`mt-${t.id}`}>{t.redFlag && <AlertTriangle size={18} aria-hidden="true"/>}{t.title}</h3>
      {t.body.split('\n\n').map((para, i) => <p key={i}>{para}</p>)}
      {t.keyPoints && <ul className="key-points">{t.keyPoints.map(k => <li key={k}>{k}</li>)}</ul>}
      {t.steps && <ol className="materi-steps">{t.steps.map((s, i) => {
        const id = `${t.id}:${i}`, on = checked.has(id);
        return <li key={id}><button className={`step-check ${on ? 'on' : ''}`} role="checkbox" aria-checked={on} onClick={() => toggleMateriStep(skill, id)}>
          <span className="box" aria-hidden="true">{on && <Check size={13}/>}</span><span className="n">{String(i + 1).padStart(2, '0')}</span><span>{s}</span>
        </button></li>;
      })}</ol>}
    </section>)}
    {materi.alat && materi.alat.length > 0 && <section className="materi-topic alat"><h3>Alat & bahan</h3><ul className="alat-list">{materi.alat.map(a => <li key={a}>{a}</li>)}</ul></section>}
    {references && references.length > 0 && <section className="materi-refs"><h3 className="mono-label">Sumber penulisan</h3><ul>{references.map(r => <li key={r.title}>
      {r.url ? <a className="text-link" href={r.url} target="_blank" rel="noopener noreferrer">{r.title}<ArrowUpRight size={14}/><span className="sr-only"> (buka di tab baru)</span></a> : r.title}{r.author ? ` — ${r.author}` : ''}{r.year ? ` (${r.year})` : ''}
    </li>)}</ul></section>}
    <div className="materi-foot">
      <button className={`btn ${p?.done ? 'btn-ghost' : 'btn-primary'}`} onClick={() => setMateriDone(skill, !p?.done)}>
        <Check size={15}/>{p?.done ? 'Tandai belum selesai' : 'Tandai materi selesai'}
      </button>
    </div>
  </div>;
}
